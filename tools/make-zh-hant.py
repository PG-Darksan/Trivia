#!/usr/bin/env python3
"""Generate Traditional Chinese (Taiwan) files from the Simplified Chinese ones.

    pip install opencc-python-reimplemented
    python3 tools/make-zh-hant.py && node prepare.cjs

Converts materials/i18n/ui/zh-Hans.json and materials/i18n/questions/zh-Hans.json
into the matching zh-Hant.json files with OpenCC (s2twp: Taiwan standard + phrases).
Choices that would collide after conversion (e.g. variant kanji such as 曽/曾 kept
on purpose) fall back to the Simplified text for that question.
"""
import json
import os
import re
import sys

try:
    from opencc import OpenCC
except ImportError:  # pragma: no cover
    sys.exit('opencc is required: pip install opencc-python-reimplemented')

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CC = OpenCC('s2twp')
KANA = re.compile(r'[぀-ヿ]')
# OpenCC sometimes renders 并 ("and") as 併. Taiwan usage writes 並 there; 併 stays only in
# 合併/吞併/兼併 and 併入/併購/併發. "并合并" ("and merge") comes out swapped as 併合並.
BING = re.compile(r'(?<![合吞兼])併(?![入購發])')


def fix_bing(text):
    return BING.sub('並', text.replace('併合並', '並合併')).replace('裡約', '里約')


def convert(text):
    if not isinstance(text, str):
        return text
    # Leave Japanese terms that contain kana untouched (they are quoted on purpose)
    parts = re.split(r'([^\s，。、“”「」（）()]*[぀-ヿ][^\s，。、“”「」（）()]*)', text)
    converted = ''.join(p if KANA.search(p) else fix_bing(CC.convert(p)) for p in parts)
    # Taiwan convention: corner brackets instead of curly quotes
    return converted.replace('“', '「').replace('”', '」').replace('‘', '『').replace('’', '』')


def convert_value(value):
    if isinstance(value, str):
        return convert(value)
    if isinstance(value, list):
        return [convert_value(v) for v in value]
    if isinstance(value, dict):
        return {k: convert_value(v) for k, v in value.items()}
    return value


def main():
    ui_src = os.path.join(ROOT, 'materials', 'i18n', 'ui', 'zh-Hans.json')
    ui_dst = os.path.join(ROOT, 'materials', 'i18n', 'ui', 'zh-Hant.json')
    ui = json.load(open(ui_src, encoding='utf-8'))
    out = {}
    for key, value in ui.items():
        if key == 'help.langText':
            # keep the language names list exactly as written
            out[key] = convert(value).replace('簡體中文', '简体中文')
        else:
            out[key] = convert_value(value)
    out['app.name'] = '冷知識實驗室'
    json.dump(out, open(ui_dst, 'w', encoding='utf-8'), ensure_ascii=False, indent=2)
    print('wrote', os.path.relpath(ui_dst, ROOT))

    q_src = os.path.join(ROOT, 'materials', 'i18n', 'questions', 'zh-Hans.json')
    q_dst = os.path.join(ROOT, 'materials', 'i18n', 'questions', 'zh-Hant.json')
    pack = json.load(open(q_src, encoding='utf-8'))
    result = {}
    fallbacks = 0
    for qid, item in pack.items():
        conv = {k: convert_value(v) for k, v in item.items()}
        if len(set(conv['c'])) != len(conv['c']):
            conv['c'] = item['c']
            fallbacks += 1
        result[qid] = conv
    json.dump(result, open(q_dst, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    print('wrote', os.path.relpath(q_dst, ROOT), '(%d questions, %d choice fallbacks)' % (len(result), fallbacks))


if __name__ == '__main__':
    main()
