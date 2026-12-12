#!/usr/bin/env python3
"""Update Datum's weekly figures in websites.html.

    python3 scripts/update-datum.py --readers 80 --hours 275 --date 2026-12-19

--readers  registered accounts
--hours    total hours studied
--passed   optional: exam divisions passed, as reported by readers. Left out,
           that figure is not shown.
--date     the day the figures were read (YYYY-MM-DD)

Nothing is written unless every check passes: figures may not shrink, the date
may not go back or lie in the future, and every place must be found once.
Standard library only.
"""
import argparse
import datetime
import os
import re
import sys
import tempfile

PAGE = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'websites.html')
PASSED_LABEL = 'Exam divisions passed, reported by readers'


class UpdateError(Exception):
    pass


def count(text):
    if not re.fullmatch(r'[0-9]+', text) or int(text) == 0:
        raise argparse.ArgumentTypeError(f'{text!r} is not a whole number above 0')
    return int(text)


def day(text):
    try:
        if not re.fullmatch(r'[0-9]{4}-[0-9]{2}-[0-9]{2}', text):
            raise ValueError
        return datetime.date.fromisoformat(text)
    except ValueError:
        raise argparse.ArgumentTypeError(f'{text!r} is not a date like 2026-12-19')


def find_once(pattern, html, name):
    found = list(re.finditer(pattern, html, re.S))
    if len(found) != 1:
        raise UpdateError(f'{name}: expected 1 place in websites.html, found {len(found)}')
    return found[0]


def replace(html, match, text):
    return html[:match.start()] + text + html[match.end():]


def not_smaller(name, old_text, new):
    old = int(old_text.replace(',', ''))
    if new < old:
        raise UpdateError(f'{name}: {new:,} is smaller than the published {old:,}')


def update(html, readers, hours, passed, date, today):
    if date > today:
        raise UpdateError(f'date: {date} is in the future')

    number = r'([0-9][0-9,]*)'
    m = find_once(rf'(<dd data-datum="readers">){number}(</dd>)', html, 'readers')
    not_smaller('readers', m[2], readers)
    html = replace(html, m, f'{m[1]}{readers:,}{m[3]}')

    m = find_once(rf'<dd data-datum="hours" style="--chars: [0-9]+">{number}</dd>', html, 'hours')
    not_smaller('hours', m[1], hours)
    text = f'{hours:,}'
    html = replace(html, m, f'<dd data-datum="hours" style="--chars: {len(text)}">{text}</dd>')

    m = find_once(r'<!-- datum:passed -->(.*?)<!-- /datum:passed -->', html, 'passed')
    cell = ''
    if passed is not None:
        if m[1].strip():
            old = find_once(rf'<dd data-datum="passed">{number}</dd>', m[1], 'passed')
            not_smaller('passed', old[1], passed)
        cell = f'<div><dt>{PASSED_LABEL}</dt><dd data-datum="passed">{passed:,}</dd></div>'
    html = replace(html, m, f'<!-- datum:passed -->{cell}<!-- /datum:passed -->')

    m = find_once(r'<time data-datum="date" datetime="([0-9-]{10})">\1</time>', html, 'date')
    if date < datetime.date.fromisoformat(m[1]):
        raise UpdateError(f'date: {date} is before the published {m[1]}')
    return replace(html, m, f'<time data-datum="date" datetime="{date}">{date}</time>')


def write(path, html):
    """Write beside the page, then swap it in, so a failure leaves the old page."""
    path = os.path.realpath(path)
    handle, temp = tempfile.mkstemp(dir=os.path.dirname(path), prefix='.websites-')
    try:
        with os.fdopen(handle, 'w', encoding='utf-8', newline='') as f:
            f.write(html)
        os.chmod(temp, os.stat(path).st_mode & 0o777)
        os.replace(temp, path)
    except BaseException:
        os.unlink(temp)
        raise


def main():
    p = argparse.ArgumentParser(prog='update-datum', description="Update Datum's weekly figures in websites.html.")
    p.add_argument('--readers', type=count, required=True, help='registered accounts')
    p.add_argument('--hours', type=count, required=True, help='total hours studied')
    p.add_argument('--passed', type=count, help='exam divisions passed, reported by readers; left out, not shown')
    p.add_argument('--date', type=day, required=True, help='YYYY-MM-DD')
    p.add_argument('--page', default=PAGE, help=argparse.SUPPRESS)
    a = p.parse_args()
    try:
        with open(a.page, encoding='utf-8', newline='') as f:
            before = f.read()
        after = update(before, a.readers, a.hours, a.passed, a.date, datetime.date.today())
        write(a.page, after)
    except (UpdateError, OSError) as e:
        print(f'update-datum: {e}. Nothing was written.', file=sys.stderr)
        return 1
    print(f'websites.html: {a.readers:,} accounts, {a.hours:,} hours'
          + (f', {a.passed:,} passed' if a.passed is not None else '') + f', as of {a.date}')
    return 0


if __name__ == '__main__':
    sys.exit(main())
