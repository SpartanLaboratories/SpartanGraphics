#!/usr/bin/env bash
# Assembles the project site into build/site, from this repository's files and the rendered API reference:
#
#   website/, without its README.md   ->  the site's root
#   docs/brand/                       ->  assets/brand/
#   build/dokka/html/                 ->  api/
#   an empty .nojekyll                ->  the root, so GitHub Pages serves every file as it is
#
# Render the reference first (./gradlew :dokkaGeneratePublicationHtml), then run this from any directory:
#
#   bash .github/scripts/assemble-site.sh
#
# Two workflows run it: ci.yml on Windows, where a failure stops the merge, and pages.yml on Linux, which publishes the
# result. So it uses only bash and the tools that Git for Windows and the Linux runner both bring, and nothing of the
# runner: no path, variable or setting.
#
# It first removes an earlier build/site. It fails, naming the missing page and leaving no build/site, when the
# reference has no index page, or no page for a module whose API dumps record a declaration. A module whose dumps are
# blank has no public API, and Dokka renders no page for it.
set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")/../.." # the repository's root, which every path below starts from

reference=build/dokka/html
site=build/site

rm -rf "$site"

if [ ! -f "$reference/index.html" ]; then
  echo "::error::No API reference: $reference/index.html is missing."
  exit 1
fi

# The members of the root's Dokka aggregate: its dokka(project(":<module>")) lines.
for module in $(sed -nE 's/^[[:space:]]*dokka\(project\(":([^"]+)"\)\).*/\1/p' build.gradle.kts); do
  # A dump that is not blank records a declaration; a missing dump counts as blank.
  if grep -qs '[^[:space:]]' "$module"/api/*.api && [ ! -f "$reference/$module/index.html" ]; then
    echo "::error::No API reference for $module: $reference/$module/index.html is missing."
    exit 1
  fi
done

mkdir -p "$site/assets/brand"
cp -R website/. "$site/"
rm -f "$site/README.md"
cp -R docs/brand/. "$site/assets/brand/"
mkdir "$site/api" # without -p: fails when website/ holds an api folder, so the reference never mixes with it
cp -R "$reference/." "$site/api/"
touch "$site/.nojekyll"
echo "Assembled the site in $site"
