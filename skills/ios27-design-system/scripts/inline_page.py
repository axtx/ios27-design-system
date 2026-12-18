#!/usr/bin/env python3
"""Inline the iOS 27 design-system assets into one self-contained HTML file.

    python3 inline_page.py page.html out.html [--assets DIR]

Every <link rel="stylesheet" href="..."> and <script src="..."></script> whose
file exists (relative to the page, or to --assets) is replaced by a <style> or
<script> holding the file's text. Anything else (CDN URLs, images) is left as
it is. Sequences that would end the inline element early are escaped.
Standard library only.
"""
import argparse
import os
import re
import sys


def find(ref, roots):
    ref = ref.split('?')[0].split('#')[0]
    if re.match(r'^[a-z]+:', ref) or ref.startswith('//'):
        return None
    for root in roots:
        p = os.path.normpath(os.path.join(root, ref))
        if os.path.isfile(p):
            return p
        # previews link "../tokens.css": also try the bare file name under the assets root
        p = os.path.normpath(os.path.join(root, ref.lstrip('./').replace('../', '')))
        if os.path.isfile(p):
            return p
    return None


def main():
    ap = argparse.ArgumentParser(description=__doc__.split('\n\n')[0])
    ap.add_argument('page')
    ap.add_argument('out')
    ap.add_argument('--assets', help="the skill's assets folder, for links the page's own folder can't resolve")
    a = ap.parse_args()
    html = open(a.page, encoding='utf-8').read()
    roots = [os.path.dirname(os.path.abspath(a.page))] + ([a.assets] if a.assets else [])
    done = []

    def css(m):
        p = find(m.group(1), roots)
        if not p:
            return m.group(0)
        done.append(p)
        text = open(p, encoding='utf-8').read().replace('</style', '<\\/style')
        return '<style>\n' + text + '\n</style>'

    def js(m):
        p = find(m.group(1), roots)
        if not p:
            return m.group(0)
        done.append(p)
        text = open(p, encoding='utf-8').read().replace('</script', '<\\/script').replace('<!--', '\\x3C!--')
        return '<script>\n' + text + '\n</script>'

    html = re.sub(r'<link\s+[^>]*?rel=["\']stylesheet["\'][^>]*?href=["\']([^"\']+)["\'][^>]*>', css, html)
    html = re.sub(r'<link\s+[^>]*?href=["\']([^"\']+)["\'][^>]*?rel=["\']stylesheet["\'][^>]*>', css, html)
    html = re.sub(r'<script\s+[^>]*?src=["\']([^"\']+)["\'][^>]*>\s*</script>', js, html)
    open(a.out, 'w', encoding='utf-8').write(html)
    print(f'inlined {len(done)} files into {a.out} ({len(html) // 1024} KB)', file=sys.stderr)


if __name__ == '__main__':
    main()
