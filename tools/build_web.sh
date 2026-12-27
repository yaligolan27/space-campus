#!/usr/bin/env bash
# Assemble the public web root (dist/) for hosting (Vercel builds from this).
#   maslul/          the site in its one design, "המסלול": the campus and the in-person system -> /maslul/ (/ opens it)
#   hub/             the PREVIOUS version of the campus (original campus UI), at its own entrance -> /old/ (index.html) + /hub/
#   courses/<id>/    every digital course as campus packs (tools/build_hub_apollo.py) -> /hub/packs/<id>/, /hub/<id>-sims/
#   site/apollo/     the Apollo course materials of the in-person system (our own chapter engine) -> /apollo/
#   site/apollo-system/  Apollo in-person course system home                     -> /apollo-system/
#   admin/           developer/admin dashboard                                -> /admin/
#   courses/*.json   course structure the dashboard reads                     -> /courses/
#   campus fonts     the dashboard links ../campus/assets/fonts/fonts.css     -> /campus/assets/fonts/
#   demos/review/    stage-4 daily review + streak demo                       -> /demos/review/
# Only built files are published: no sources, plans, migrations or docs.
set -euo pipefail
cd "$(dirname "$0")/.."

# The hidden courses come from a private repository and join the others here (it does nothing without its settings, and nothing in a copy of your own)
python3 tools/private_courses.py --add

# Rebuild the learner site from source so every newly finished chapter appears.
if command -v python3 >/dev/null 2>&1; then
  python3 tools/build.py || { echo "build.py failed, using the committed site/" >&2; git checkout -- site 2>/dev/null || true; }
else
  echo "python3 not found, using the committed site/" >&2
fi

rm -rf dist
mkdir -p dist
cp -R site/. dist/
# The previous version of the campus: its app, packs and media under /hub/, its page at its own entrance /old/
# (hub/index.html says <base href="hub/">, so the copy at /old/ points one level up). The site's address (/) opens the
# new screens (hosting/site-root.html). The two versions never send into each other.
cp -R hub dist/hub
mkdir -p dist/old
sed 's#<base href="hub/">#<base href="../hub/">#' dist/hub/index.html > dist/old/index.html
rm dist/hub/index.html
# Only the courses of the campus list (courses/courses.json) are published: a course kept in the previous version but not
# in the campus (e.g. "הכשרת חלל", hidden since 2026-12-14) stays in the repository and is not on the site at all.
for d in dist/hub/packs/*/; do
  id="$(basename "$d")"
  python3 -c 'import json,sys; sys.exit(0 if any(c.get("id")==sys.argv[1] for c in json.load(open("courses/courses.json"))["courses"]) else 1)' "$id" || rm -rf "$d"
done
grep -q '<base href="../hub/">' dist/old/index.html || { echo "dist/old/index.html: the base address was not set" >&2; exit 1; }
cp hosting/site-root.html dist/index.html
mkdir -p dist/classic && cp hosting/classic.html dist/classic/index.html   # the user's entrance to the previous Apollo chapter pages
cp engine/maslul-tokens.css dist/hub/   # the tokens hub/maslul.css reads (a layer of the previous version that is never on now)
# Every digital course of the campus (courses/courses.json, kind "digital", status live or draft) as campus packs in the
# campus template, written from the course sources (docs/adding-a-course.md). Apollo is the first of them.
for cid in $(python3 tools/build_maslul.py --list-courses); do
  python3 tools/build_hub_apollo.py --course "$cid" --out dist/hub --quiet
done
# The site in its one design, "המסלול": the campus of the digital courses and the in-person system (#/sys). It reads the
# same progress records as the previous version. Its course data is a short summary of the packs above (tools/build_maslul.py).
cp -R maslul dist/maslul
# The build's id in the app's page: an open tab compares it with the site's and loads the new version on the next change
# of screen (maslul/app.js, FRESH). Vercel gives the commit; elsewhere git, or the time.
build_id="${VERCEL_GIT_COMMIT_SHA:-$(git rev-parse HEAD 2>/dev/null || date -u +%Y%m%d%H%M%S)}"
sed -i "s#<meta name=\"campus-build\" content=\"dev\">#<meta name=\"campus-build\" content=\"${build_id:0:12}\">#" dist/maslul/index.html
! grep -q '<meta name="campus-build" content="dev">' dist/maslul/index.html || { echo "dist/maslul/index.html: the build id was not set" >&2; exit 1; }
cp engine/ui.js engine/maslul-tokens.css dist/maslul/
python3 tools/flat_css.py maslul/reading.css dist/maslul/reading.css   # its nested rules written out, for browsers of before 2024
python3 tools/build_maslul.py --packs dist/hub/packs --site dist --out dist/maslul
# The lessons themselves, cut into parts of about three minutes and into moments (maslul/lesson.js reads them).
python3 tools/build_lessons.py --packs dist/hub/packs --out dist/maslul
# A script that the app asks for later may be newer than the page of a tab that was open before the deploy: it checks that first (tools/same_build.js).
for f in lesson:lesson sky:. streak:. manage:. commanders:. dashboard:.; do
  { sed -n -e "s/'BUILD'/'${build_id:0:12}'/" -e "s/SCREEN/${f#*:}/" -e '/^(function/,$p' tools/same_build.js; cat "dist/maslul/${f%%:*}.js"; } > dist/maslul/.new
  mv dist/maslul/.new "dist/maslul/${f%%:*}.js"
done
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
# A course marked "secret" is in no list that every account can read (tools/build_maslul.py puts its row with its own outline)
python3 -c 'import json; r = json.load(open("courses/courses.json")); r["courses"] = [c for c in r["courses"] if not c.get("secret")]; json.dump(r, open("dist/courses/courses.json", "w"), ensure_ascii=False, indent=1)'
for f in courses/*/course.json; do
  d="dist/courses/$(basename "$(dirname "$f")")"; mkdir -p "$d"; cp "$f" "$d/"
done
# What the admin's upload screen for chapter media (/admin/media.html) needs: chapters, topics and the production sheet.
python3 tools/build_media_sheets.py --out dist --quiet
mkdir -p dist/campus/assets
cp -R campus/assets/fonts dist/campus/assets/fonts
mkdir -p dist/demos/review
cp demos/review/index.html dist/demos/review/index.html
# Keep search engines out (works on any static host, including GitHub Pages). The ones that only draw the preview of a link
# somebody sent (WhatsApp, Telegram, Slack…) may read the entry page and its picture.
# The entry page and the two documents are open to a reader too: Google reads them before it approves the sign-in (docs/legal.md).
# They stay out of the search results: every answer carries noindex (vercel.json).
printf "User-agent: *\nAllow: /welcome/\nAllow: /privacy/\nAllow: /terms/\nDisallow: /\n" > dist/robots.txt
for bot in WhatsApp facebookexternalhit TelegramBot Slackbot-LinkExpanding Twitterbot LinkedInBot; do
  printf "\nUser-agent: %s\nAllow: /\n" "$bot" >> dist/robots.txt
done
touch dist/.nojekyll
python3 tools/private_courses.py --check dist      # a secret course is named nowhere outside its own files
echo "dist/ ready: $(find dist -type f | wc -l) files"
