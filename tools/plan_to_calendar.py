#!/usr/bin/env python3
"""The course plan (the commander's xlsx) -> calendar events.

The plan file is NOT in this repository and its content never goes into it: run this tool on a copy outside the repo and
keep its output outside the repo too. Run it with -I, with the plan in its own folder:

    python3 -I tools/plan_to_calendar.py PLAN.xlsx --out OUT_DIR [--start 2027-01-03] [--prev OLD_DIR/plan.json]

Reads the sheet 'רשימת שיבוץ' (one row per slot: week, day, start, end, minutes, topic, category, type, mandatory) and writes

    OUT_DIR/plan.json      every slot as an event: a stable id, week, day, times, title, description
    OUT_DIR/trainees.ics   the same events as an iCal file (only with --start, the Sunday of week 1): for a one-step import
                           into Google Calendar, or to feed the schedule page locally (APOLLO_CALENDAR_ICS=file via a local server)
    OUT_DIR/changes.json   with --prev: what changed since the previous plan (added / removed / moved / renamed / edited),
                           so only the differences are applied to the calendar

How a slot becomes an event
  title        the topic as written in the plan. The schedule page decides the kind of session from words in the title
               (מבחן, ע"ע, התנסות, תחקור, מסדר, הפסקה, ארוחת צהריים, זמן פנוי, פעילות חיצונית; anything else is a lecture).
  description  "קטגוריה: ...", then the type, the length and "נוכחות חובה", then the chapters of the digital course the topic
               belongs to. A single chapter is written "פרק N" (the page turns that into a link); several are written
               "פרקים 1, 2" (text only). Chapters are suggested only for the two book categories (BOOK_CATEGORIES).
  id           stable across versions of the plan, so a moved lecture is "moved" and not "deleted + new": a title that appears
               once in the plan is identified by the title alone; a repeating one (הפסקה, ארוחת צהריים...) by its day and its
               place among the same titles of that day.
"""
import argparse
import datetime as dt
import hashlib
import json
import os
import re
import sys

SHEET = 'רשימת שיבוץ'
DAYS = {"א'": 0, "ב'": 1, "ג'": 2, "ד'": 3, "ה'": 4, "ו'": 5, "ש'": 6}
DAY_NAMES = ['ראשון', 'שני', 'שלישי', 'רביעי', 'חמישי', 'שישי', 'שבת']
HEADERS = {'שבוע': 'week', 'יום': 'day', 'התחלה': 'start', 'סיום': 'end', 'נושא': 'topic', 'קטגוריה': 'category', 'סוג': 'type', 'חובה?': 'must'}
QUIET_TYPES = {'הפסקה', 'צהריים', 'פנוי'}                    # no description: the title says it all
BOOK_CATEGORIES = {'לוויינות בסיסית', 'לוויינות מתקדמת'}      # the unclassified book material = the digital course
TZ = 'Asia/Jerusalem'

# Topic words -> chapter of the digital course (TOPICS in campus/schedule.js, plus the short "זמנים"; order matters).
TOPICS = [
    (r'קפלר|מאפייני מסלול|אלמנטים מסלוליים|האלמנטים המסלוליים', 2),
    (r'עקבת קרקע|עקבה|חליפות|כיסוי', 3),
    (r'סוגי מסלולים|מסלול גאו|מולניה', 4),
    (r'הפרעות מסלול|תמרונ|מסלול קפוא|סינכרוני לשמש', 5),
    (r'מערכות זמנים|זמנים|מערכות צירים|זוויות שמש|הכוונת|גישה וזווית', 6),
    (r'מכניקה|כבידה|כוחות', 1),
    (r'סביבת (ה)?חלל|גרר|פעילות (ה)?שמש|קרינה', 7),
    (r'עיבוד תמונה|דחיסה|הדמא', 12),
    (r'אופטיקה|חישה מרחוק|מצלמ|אלקטרו.?אופט', 8),
    (r'מכ"ם|מכ״ם|מכ"מ|SAR|סאר', 10),
    (r'GNSS|GPS|ניווט לווייני|איכון|אלינט', 11),
    (r'תחנת (ה)?קרקע|תחנות קרקע|עקיבת אנטנות|עקיבה של אנטנות', 13),
    (r'שידור וקליטה|אנטנה|RF|דופלר|אותות', 9),
]
# The kind the schedule page gives a title (RULES in campus/schedule.js), to warn when a title reads as another kind than its type.
RULES = [
    ('breaks', r'^\s*(הפסקה|הפסקת|ארוחת|ארוחה|צהריים|זמן פנוי|פנוי\s*$)'),
    ('self', r'ע"ע|ע״ע|עבודה עצמית|למידה עצמית|תרגול עצמי'),
    ('exam', r'מבחן|בוחן|בחינה'),
    ('practice', r'התנסות|סדנ|תרגיל'),
    ('debrief', r'תחקור|משוב'),
    ('ceremony', r'מסדר|טקס'),
    ('trip', r'סיור|פעילות חוץ|פעילות חיצונית|יציאה'),
    ('internal', r'מפגש פנימי|פנימי|מסווג'),
]
KIND_OF_TYPE = {'הרצאה': 'lecture', 'עבודה עצמית': 'self', 'מבחן': 'exam', 'התנסות חניך': 'practice', 'תחקור שבוע': 'debrief',
                'פנוי': 'breaks', 'הפסקה': 'breaks', 'צהריים': 'breaks', 'מסדר': 'ceremony', 'פעילות חיצונית': 'trip'}


def page_kind(title):
    for kind, rx in RULES:
        if re.search(rx, title):
            return kind
    return 'lecture'


def chapters_of(title, single_only=False):
    """Chapters a title touches, in the order of TOPICS. A lecture is about its first match; a self-study block lists them all."""
    found = []
    for rx, n in TOPICS:
        if re.search(rx, title, re.I) and n not in found:
            found.append(n)
    return found[:1] if single_only else found


def hhmm(v):
    if isinstance(v, dt.datetime):
        v = v.time()
    if isinstance(v, dt.time):
        return '%02d:%02d' % (v.hour, v.minute)
    m = re.match(r'^\s*(\d{1,2}):(\d{2})', str(v))
    if not m:
        raise ValueError('not a time: %r' % (v,))
    return '%02d:%02d' % (int(m.group(1)), int(m.group(2)))


def minutes(t):
    return int(t[:2]) * 60 + int(t[3:])


def length_words(n):
    if n < 60:
        return '%d דקות' % n
    h, m = divmod(n, 60)
    head = 'שעה' if h == 1 else 'שעתיים' if h == 2 else '%d שעות' % h
    if not m:
        return head
    return head + (' ורבע' if m == 15 else ' וחצי' if m == 30 else ' ו-%d דקות' % m)


def read_plan(path, sheet=SHEET):
    import openpyxl
    ws = openpyxl.load_workbook(path, data_only=True, read_only=True)[sheet]
    rows = ws.iter_rows(values_only=True)
    head = [str(c).strip() if c is not None else '' for c in next(rows)]
    col = {HEADERS[h]: i for i, h in enumerate(head) if h in HEADERS}
    missing = [k for k in ('week', 'day', 'start', 'end', 'topic', 'type') if k not in col]
    if missing:
        raise SystemExit('the sheet %r lacks the columns: %s' % (sheet, ', '.join(missing)))
    slots = []
    for r in rows:
        if r is None or r[col['week']] is None:
            continue
        get = lambda k: (r[col[k]] if k in col and col[k] < len(r) else None)
        day = str(get('day')).strip()
        if day not in DAYS:
            raise SystemExit('unknown day %r' % day)
        slots.append({
            'week': int(get('week')), 'day': DAYS[day], 'start': hhmm(get('start')), 'end': hhmm(get('end')),
            'topic': re.sub(r'\s+', ' ', str(get('topic') or '')).strip(), 'category': (str(get('category')).strip() if get('category') else ''),
            'type': str(get('type') or '').strip(), 'must': str(get('must') or '').strip() == 'כן',
        })
    slots.sort(key=lambda s: (s['week'], s['day'], s['start']))
    return slots


def build_events(slots):
    warnings = []
    count = {}
    for s in slots:
        count[s['topic']] = count.get(s['topic'], 0) + 1
    seen_in_day = {}
    events = []
    for s in slots:
        title = s['topic'] or s['type']
        h = hashlib.sha1(title.encode('utf-8')).hexdigest()
        if count[s['topic']] == 1:
            eid = 't-' + h[:12]
        else:
            k = (s['week'], s['day'], title)
            seen_in_day[k] = seen_in_day.get(k, 0) + 1
            eid = 'w%dd%d-%s-%d' % (s['week'], s['day'], h[:8], seen_in_day[k])
        mins = minutes(s['end']) - minutes(s['start'])
        if mins <= 0:
            warnings.append('week %d day %d %s: ends before it starts' % (s['week'], s['day'] + 1, s['start']))
        lines, chapters = [], []
        if s['type'] not in QUIET_TYPES:
            if s['category'] and s['category'] != s['type'] and s['category'] != 'חיצוני':
                lines.append('קטגוריה: ' + s['category'])
            if s['type'] != title:
                lines.append(' · '.join([s['type'], length_words(mins)] + (['נוכחות חובה'] if s['must'] else [])))
            elif s['must']:
                lines.append('נוכחות חובה')
            if s['category'] in BOOK_CATEGORIES and s['type'] in ('הרצאה', 'עבודה עצמית') and 'מבחן' not in title:
                chapters = chapters_of(title, single_only=(s['type'] == 'הרצאה'))
                if len(chapters) == 1:
                    lines.append('בחומרי הקורס: פרק %d' % chapters[0])
                elif chapters:
                    lines.append('בחומרי הקורס: פרקים ' + ', '.join(str(n) for n in sorted(chapters)))
        want, got = KIND_OF_TYPE.get(s['type']), page_kind(title)
        if want and want != got:
            warnings.append('"%s" is a %s in the plan; the page will show it as %s' % (title, s['type'], got))
        events.append({'id': eid, 'week': s['week'], 'day': s['day'], 'start': s['start'], 'end': s['end'], 'title': title,
                       'desc': '\n'.join(lines), 'type': s['type'], 'category': s['category'], 'must': s['must'], 'chapters': chapters})
    ids = [e['id'] for e in events]
    if len(set(ids)) != len(ids):
        raise SystemExit('two slots got the same id')
    # overlaps inside a day
    for a, b in zip(events, events[1:]):
        if (a['week'], a['day']) == (b['week'], b['day']) and minutes(b['start']) < minutes(a['end']):
            warnings.append('week %d, יום %s: "%s" (%s-%s) overlaps "%s" (%s)' % (a['week'], DAY_NAMES[a['day']], a['title'], a['start'], a['end'], b['title'], b['start']))
    return events, warnings


def date_of(start, e):
    return start + dt.timedelta(days=(e['week'] - 1) * 7 + e['day'])


def ics_escape(s):
    return s.replace('\\', '\\\\').replace('\n', '\\n').replace(',', '\\,').replace(';', '\\;')


def fold(line):
    """iCal lines are at most 75 bytes; longer ones continue on the next line after a space."""
    out, cur = [], ''
    for ch in line:
        if len((cur + ch).encode('utf-8')) > 73:
            out.append(cur)
            cur = ' ' + ch
        else:
            cur += ch
    out.append(cur)
    return out


VTIMEZONE = [
    'BEGIN:VTIMEZONE', 'TZID:' + TZ,
    'BEGIN:STANDARD', 'TZOFFSETFROM:+0300', 'TZOFFSETTO:+0200', 'TZNAME:IST', 'DTSTART:19701025T020000', 'RRULE:FREQ=YEARLY;BYMONTH=10;BYDAY=-1SU', 'END:STANDARD',
    'BEGIN:DAYLIGHT', 'TZOFFSETFROM:+0200', 'TZOFFSETTO:+0300', 'TZNAME:IDT', 'DTSTART:19700327T020000', 'RRULE:FREQ=YEARLY;BYMONTH=3;BYMONTHDAY=23,24,25,26,27,28,29;BYDAY=FR', 'END:DAYLIGHT',
    'END:VTIMEZONE',
]


def to_ics(events, start, name):
    stamp = dt.datetime.now(dt.timezone.utc).strftime('%Y%m%dT%H%M%SZ')
    L = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//apollo-course//plan_to_calendar//HE', 'CALSCALE:GREGORIAN', 'X-WR-CALNAME:' + ics_escape(name), 'X-WR-TIMEZONE:' + TZ] + VTIMEZONE
    for e in events:
        d = date_of(start, e).strftime('%Y%m%d')
        L += ['BEGIN:VEVENT', 'UID:apollo-%s@apollo-course' % e['id'], 'DTSTAMP:' + stamp,
              'DTSTART;TZID=%s:%sT%s00' % (TZ, d, e['start'].replace(':', '')), 'DTEND;TZID=%s:%sT%s00' % (TZ, d, e['end'].replace(':', '')),
              'SUMMARY:' + ics_escape(e['title'])]
        if e['desc']:
            L.append('DESCRIPTION:' + ics_escape(e['desc']))
        L.append('END:VEVENT')
    L.append('END:VCALENDAR')
    return '\r\n'.join(x for line in L for x in fold(line)) + '\r\n'


def diff(prev, cur):
    """What to do in the calendar to get from the previous plan to this one."""
    P, C = {e['id']: e for e in prev}, {e['id']: e for e in cur}
    slot = lambda e: (e['week'], e['day'], e['start'], e['end'])
    removed = [P[i] for i in P if i not in C]
    added = [C[i] for i in C if i not in P]
    renamed = []
    for r in list(removed):                       # same slot, another title: the same calendar event, renamed
        for a in list(added):
            if slot(r) == slot(a):
                renamed.append({'from': r, 'to': a})
                removed.remove(r)
                added.remove(a)
                break
    moved, edited = [], []
    for i in C:
        if i in P:
            if slot(P[i]) != slot(C[i]):
                moved.append({'from': P[i], 'to': C[i]})
            elif P[i]['desc'] != C[i]['desc']:
                edited.append({'from': P[i], 'to': C[i]})
    return {'added': added, 'removed': removed, 'moved': moved, 'renamed': renamed, 'edited': edited}


def say(e):
    return 'שבוע %d, יום %s, %s-%s: %s' % (e['week'], DAY_NAMES[e['day']], e['start'], e['end'], e['title'])


def main():
    ap = argparse.ArgumentParser(description='course plan xlsx -> calendar events (output stays outside the repository)')
    ap.add_argument('plan')
    ap.add_argument('--out', required=True)
    ap.add_argument('--start', help='the Sunday of week 1, YYYY-MM-DD')
    ap.add_argument('--prev', help='plan.json of the previous version, to list only the differences')
    ap.add_argument('--sheet', default=SHEET)
    ap.add_argument('--name', default='קורס אפולו')
    a = ap.parse_args()
    repo = os.path.realpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
    out = os.path.realpath(a.out)
    if out == repo or out.startswith(repo + os.sep):
        raise SystemExit('the output must stay outside the repository (the plan is not published)')
    events, warnings = build_events(read_plan(a.plan, a.sheet))
    os.makedirs(out, exist_ok=True)
    start = None
    if a.start:
        start = dt.date.fromisoformat(a.start)
        if start.weekday() != 6:
            raise SystemExit('--start must be a Sunday; %s is not' % a.start)
        for e in events:
            e['date'] = date_of(start, e).isoformat()
        with open(os.path.join(out, 'trainees.ics'), 'w', encoding='utf-8', newline='') as f:
            f.write(to_ics(events, start, a.name))
    with open(os.path.join(out, 'plan.json'), 'w', encoding='utf-8') as f:
        json.dump({'start': a.start, 'weeks': max(e['week'] for e in events), 'events': events}, f, ensure_ascii=False, indent=1)
    by_type = {}
    for e in events:
        by_type[e['type']] = by_type.get(e['type'], 0) + 1
    print('%d events, %d weeks%s' % (len(events), max(e['week'] for e in events), ', from %s' % a.start if a.start else ''))
    print('  ' + ', '.join('%s %d' % kv for kv in sorted(by_type.items(), key=lambda kv: -kv[1])))
    print('  with a chapter link: %d, with several chapters listed: %d' % (sum(len(e['chapters']) == 1 for e in events), sum(len(e['chapters']) > 1 for e in events)))
    for w in warnings:
        print('  note: ' + w)
    if a.prev:
        with open(a.prev, encoding='utf-8') as f:
            ch = diff(json.load(f)['events'], events)
        with open(os.path.join(out, 'changes.json'), 'w', encoding='utf-8') as f:
            json.dump(ch, f, ensure_ascii=False, indent=1)
        total = sum(len(v) for v in ch.values())
        print('changes since the previous plan: %d' % total)
        for e in ch['added']:
            print('  + ' + say(e))
        for e in ch['removed']:
            print('  - ' + say(e))
        for m in ch['moved']:
            print('  > %s  (היה: שבוע %d, יום %s, %s-%s)' % (say(m['to']), m['from']['week'], DAY_NAMES[m['from']['day']], m['from']['start'], m['from']['end']))
        for m in ch['renamed']:
            print('  ~ %s  (היה: %s)' % (say(m['to']), m['from']['title']))
        for m in ch['edited']:
            print('  * ' + say(m['to']))


if __name__ == '__main__':
    main()
