#!/usr/bin/env python3
"""Bring the later-stage workflow templates in line with the revised format:
English sentences only in rule boxes (content/ENGLISH2.md, check with --en2), run-in heads __…__, condensed text not to be re-expanded.
   python3 en2patch.py        (keeps <name>.v1.js backups; safe to run twice)"""
import os, re, shutil
D = os.path.dirname(os.path.abspath(__file__)) + '/'
NOTE = ('这本书按读者的要求改过两件事，修改和提意见时都要守住。第一，英文句只写在规则框里（每个规则框一句，以 > 开头）；正文、例题、易错点、加州框、注里都没有单独成段的英文，'
        '术语的英文写在中文后面的括号里；不要在规则框以外添加以 > 开头的行，也不要把“正文里没有英文句”当作缺点。第二，全书刚做过一轮精简，删掉了重复和次要的内容；'
        '不要把内容加回来，不要扩写：更正用替换，确实缺了规则才补，一两句写完。另外，列表项或段落开头的小标题写成 __车主__。任何人经车主许可……（双下划线只包住小标题，句号或冒号在外面），'
        '同一个列表要么每项都有，要么都没有；改到这类句子时保持这种写法。')
def patch(name, subs):
    p = D + name
    s = open(p, encoding='utf8').read()
    bak = p.replace('.js', '.v1.js')
    if not os.path.exists(bak): shutil.copy(p, bak)
    n0 = s
    for a, b in subs:
        if a in s: s = s.replace(a, b)
        else: assert b in s, (name, a[:50])
    out = []
    for line in s.split('\n'):
        out.append(line)
        if line.startswith('先读 content/AUTHORING.md') and NOTE[:20] not in s:
            out += ['', NOTE]
    s = '\n'.join(out)
    open(p, 'w', encoding='utf8').write(s)
    print(name, 'changed' if s != n0 else 'unchanged', '| --en2:', s.count('--en2'), '| --english:', s.count('--english'), '| ENGLISH2:', s.count('ENGLISH2.md'), '| notes:', s.count(NOTE[:20]), '| 英文规则句:', s.count('英文规则句'))
EN = ('content/ENGLISH.md', 'content/ENGLISH2.md')
CHK = ("' --english'", "' --en2'")
patch('unify-units.js', [CHK, EN, ('规则框中英文、正文、英文规则句、例题', '规则框中英文、正文、例题')])
patch('record-units.js', [CHK, EN, ('规则框的中英文、正文、英文规则句、例题', '规则框的中英文、正文、例题')])
patch('accept-chapters.js', [CHK, EN,
    ('规则框的中英文、正文、英文规则句、例题', '规则框的中英文、正文、例题'),
    ('图、表、例题、易错点、英文规则句里说法不一样', '图、表、例题、易错点里说法不一样'),
    ('“英文”：英文规则句与它上面的中文不是一个意思', '“英文”：规则框里的英文规则句与它上面的中文不是一个意思'),
    ('“英文”：英文规则句有语法错误', '“英文”：规则框里的英文规则句有语法错误')])
patch('appendix-subject.js', [('node tools/check.mjs ${FILE} --english', 'node tools/check.mjs ${FILE} --en2'), EN])
