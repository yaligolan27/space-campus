#!/usr/bin/env bash
# Assemble the public web root (dist/) for hosting (Vercel builds from this).
#   hub/             Space Campus: the hub of all courses (original campus UI)  -> /  (index.html) + /hub/
#   courses/apollo/  the Apollo digital course as campus packs (tools/build_hub_apollo.py) -> /hub/packs/apollo/, /hub/apollo-sims/
#   site/apollo/     the Apollo course materials of the in-person system (our own chapter engine) -> /apollo/
#   site/apollo-system/  Apollo in-person course system home                     -> /apollo-system/
#   admin/           developer/admin dashboard                                -> /admin/
#   courses/*.json   course structure the dashboard reads                     -> /courses/
#   campus fonts     the dashboard links ../campus/assets/fonts/fonts.css     -> /campus/assets/fonts/
#   demos/review/    stage-4 daily review + streak demo                       -> /demos/review/
#   maslul/          TEMPORARY: the new learning experience "המסלול" (behind the old / new switch) -> /maslul/
# Only built files are published: no sources, plans, migrations or docs.
set -euo pipefail
cd "$(dirname "$0")/.."

# Rebuild the learner site from source so every newly finished chapter appears.
if command -v python3 >/dev/null 2>&1; then
  python3 tools/build.py || { echo "build.py failed, using the committed site/" >&2; git checkout -- site 2>/dev/null || true; }
else
  echo "python3 not found, using the committed site/" >&2
fi

rm -rf dist
mkdir -p dist
cp -R site/. dist/
# Space Campus at the root: index.html at /, its app, packs and media under /hub/ (index.html has <base href="hub/">).
cp -R hub dist/hub
mv dist/hub/index.html dist/index.html
cp engine/ui.js engine/maslul-tokens.css dist/hub/   # TEMPORARY old / new design switch + the tokens of the new one (hub/maslul.css)
# The Apollo digital course as a regular campus course: packs in the campus template, written from the course sources.
python3 tools/build_hub_apollo.py --out dist/hub --quiet
# The new learning experience "המסלול": its own small app, opened instead of the campus when the switch says new.
# It reads the same progress record as the campus, so changing the switch loses nothing. Its course data is a short
# summary of the packs above (tools/build_maslul.py).
cp -R maslul dist/maslul
cp engine/ui.js engine/maslul-tokens.css dist/maslul/
python3 tools/build_maslul.py --packs dist/hub/packs --site dist --out dist/maslul
cp -R admin dist/admin
cp engine/theme.js dist/admin/theme.js   # light / dark switch, shared with the learner site
# What this build holds, for the dashboard's backend screen: the structure updates (migration file names) and the
# commit it was built from, so the dashboard does not depend on GitHub answering (rate limits, or a private repo later).
python3 - <<'PY'
import datetime, json, os, re, subprocess
names = sorted(f[:-4] for f in os.listdir('supabase/migrations') if re.match(r'^\d{14}_.*\.sql$', f))
commit = os.environ.get('VERCEL_GIT_COMMIT_SHA', '')
if not commit:
    try: commit = subprocess.run(['git', 'rev-parse', 'HEAD'], capture_output=True, text=True, timeout=10).stdout.strip()
    except Exception: commit = ''
built = {'at': datetime.datetime.now(datetime.timezone.utc).strftime('%Y-%m-%dT%H:%M:%SZ'), 'commit': commit, 'migrations': names}
with open('dist/admin/repo.json', 'w', encoding='utf-8') as f: json.dump(built, f, ensure_ascii=False)
PY
mkdir -p dist/courses
cp courses/courses.json dist/courses/
for f in courses/*/course.json; do
  d="dist/courses/$(basename "$(dirname "$f")")"; mkdir -p "$d"; cp "$f" "$d/"
done
# What the admin's upload screen for chapter media (/admin/media.html) needs: chapters, topics and the production sheet.
python3 tools/build_media_sheets.py --out dist --quiet
mkdir -p dist/campus/assets
cp -R campus/assets/fonts dist/campus/assets/fonts
mkdir -p dist/demos/review
cp demos/review/index.html dist/demos/review/index.html
# Keep search engines out (works on any static host, including GitHub Pages).
printf "User-agent: *\nDisallow: /\n" > dist/robots.txt
touch dist/.nojekyll
echo "dist/ ready: $(find dist -type f | wc -l) files"
