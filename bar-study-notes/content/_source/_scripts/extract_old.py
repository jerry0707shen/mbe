#!/usr/bin/env python3
"""Convert the old subject HTML into plain structured text, one file per chapter.
Read-only helper for the rewrite: nothing here is shipped."""
import json, re, sys, os
from bs4 import BeautifulSoup, NavigableString, Tag, Comment

BASE = "/home/user/mbe/bar-study-notes/subjects/"
OUT = "/tmp/claude-0/s/947319725202/scratchpad/old/"
SUBJECTS = ["civpro","conlaw","contracts","criminal","evidence","property","torts"]

BLOCK = {"p","div","section","figure","figcaption","ul","ol","li","table","thead","tbody","tr","h1","h2","h3","h4","h5","details","summary","dl","dt","dd","article","aside","header","footer","nav","blockquote","caption"}

def cls(el): return el.get("class") or []
def has(el, *names): return any(n in cls(el) for n in names)

def inline(el):
    """Inline text with light markup."""
    out = []
    for n in el.children:
        if isinstance(n, Comment): continue
        if isinstance(n, NavigableString):
            out.append(str(n)); continue
        if n.name in ("script","style","defs"): continue
        if n.name == "br": out.append(" "); continue
        if n.name == "svg": continue
        t = inline(n)
        if not t.strip(): continue
        if n.name in ("strong","b") or has(n,"point-title","key-emphasis"):
            t = t.strip()
            if has(n,"point-title"): out.append("**"+t+"**：")
            else: out.append("**"+t+"**")
        elif has(n,"badge-ok"): out.append("✓")
        elif has(n,"badge-no"): out.append("✕")
        elif has(n,"heading-en","ol-hen"): out.append(" ("+t.strip()+")")
        elif has(n,"ol-freq","nav-freq"): out.append("[频率"+t.strip()+"] ")
        elif has(n,"ol-cnum","reading-index","g-num"): out.append(t.strip()+" ")
        else: out.append(t)
    s = "".join(out)
    s = re.sub(r"[ \t\r\n]+", " ", s)
    s = s.replace("****","")
    return s

def is_blocky(el):
    return any(isinstance(c, Tag) and (c.name in BLOCK) for c in el.children)

def table_md(tb, ind):
    lines=[]
    rows = tb.find_all("tr")
    first=True
    for tr in rows:
        cells = tr.find_all(["th","td"], recursive=False)
        if has(tr,"rule-example-row"):
            for c in cells:
                lines += blocks(c, ind)
            continue
        vals=[]
        for c in cells:
            if is_blocky(c):
                sub = [l.strip() for l in blocks(c, "") if l.strip()]
                vals.append(" ⏎ ".join(sub))
            else:
                vals.append(inline(c).strip())
        vals=[v.replace("|","／") for v in vals]
        lines.append(ind+"| "+" | ".join(vals)+" |")
        if first:
            lines.append(ind+"|"+"|".join(["---"]*len(vals))+"|"); first=False
    cap = tb.find("caption")
    if cap: lines.insert(0, ind+"表题："+inline(cap).strip())
    return lines

def svg_text(svg):
    parts=[]
    for t in svg.find_all("text"):
        s = re.sub(r"\s+"," ", t.get_text()).strip()
        if s: parts.append(s)
    return parts

def blocks(el, ind=""):
    """Return list of lines for the block children of el."""
    lines=[]
    buf=[]
    def flush():
        if buf:
            s = re.sub(r"\s+"," ","".join(buf)).strip()
            if s: lines.append(ind+s)
            buf.clear()
    for n in el.children:
        if isinstance(n, Comment): continue
        if isinstance(n, NavigableString):
            buf.append(str(n)); continue
        if n.name in ("script","style","defs"): continue
        if n.name == "svg":
            flush()
            st = svg_text(n)
            if st: lines.append(ind+"〔图内文字〕"+" ／ ".join(st))
            continue
        if n.name not in BLOCK and not is_blocky(n):
            # inline element in flow
            t = inline_wrap(n)
            buf.append(t); continue
        flush()
        lines += block(n, ind)
    flush()
    return lines

def inline_wrap(n):
    t = inline(n)
    if not t.strip(): return ""
    if n.name in ("strong","b") or has(n,"key-emphasis"):
        return "**"+t.strip()+"**"
    if has(n,"point-title"): return "**"+t.strip()+"**："
    if has(n,"badge-ok"): return "✓"
    if has(n,"badge-no"): return "✕"
    if has(n,"heading-en","ol-hen"): return " ("+t.strip()+")"
    if has(n,"ol-freq","nav-freq"): return "[频率"+t.strip()+"] "
    if has(n,"tldr-tag","callout-badge","diagram-tag","diagram-badge","ol-ex-tag","ol-link-tag","ol-ca-tag","lowfreq-tag","lowfreq-sum-tag"): return "〔"+t.strip()+"〕"
    return t

def block(n, ind):
    c = cls(n)
    name = n.name
    L=[]
    if name in ("h1","h2","h3","h4","h5"):
        lvl = {"h1":"#","h2":"##","h3":"###","h4":"####","h5":"#####"}[name]
        idv = n.get("id"); 
        txt = inline(n).strip()
        extra = ""
        if n.get("data-lowfreq") is not None: extra += " [低频]"
        L.append("")
        L.append(f"{ind}{lvl} {txt}" + (f"  {{#{idv}}}" if idv else "") + extra)
        return L
    if name in ("ul","ol"):
        i=0
        for li in n.find_all("li", recursive=False):
            i+=1
            mark = f"{i}." if name=="ol" else "-"
            tag = ""
            if has(li,"ex-ok"): tag="【例·成立/正面】"
            elif has(li,"ex-no"): tag="【例·不成立/反面】"
            elif li.get("id") and "-example-" in li.get("id"): tag="【例】"
            if is_blocky(li):
                sub = blocks(li, ind+"   ")
                if sub:
                    first = sub[0].strip()
                    L.append(f"{ind}{mark} {tag}{first}")
                    L += sub[1:]
            else:
                L.append(f"{ind}{mark} {tag}{inline(li).strip()}")
        return L
    if name == "table":
        return table_md(n, ind)
    if name == "details":
        summ = n.find("summary", recursive=False)
        title = inline(summ).strip() if summ else ""
        label = "加州对照" if has(n,"ca-fold") else ("低频折叠" if has(n,"lowfreq-body") else "折叠")
        L.append(f"{ind}〔{label}开始：{title}〕")
        for ch in n.children:
            if isinstance(ch, Tag) and ch.name=="summary": continue
            if isinstance(ch, Tag): L += block(ch, ind+"  ") if (ch.name in BLOCK or is_blocky(ch)) else [ind+"  "+inline_wrap(ch).strip()]
            elif isinstance(ch, NavigableString) and str(ch).strip(): L.append(ind+"  "+str(ch).strip())
        L.append(f"{ind}〔{label}结束〕")
        return L
    if name == "dl":
        for d in n.find_all(["div","dt","dd"], recursive=False):
            if d.name=="div":
                dt = d.find("dt"); dd = d.find("dd")
                L.append(f"{ind}- {inline(dt).strip() if dt else ''}：{inline(dd).strip() if dd else ''}")
            elif d.name=="dt": L.append(f"{ind}- {inline(d).strip()}：")
            else: L.append(f"{ind}  {inline(d).strip()}")
        return L
    # labelled containers
    label=None
    if has(n,"tldr-box"): label="要点"
    elif has(n,"callout-warn"): label="易混点/警示"
    elif has(n,"callout-tip"): label="提示"
    elif has(n,"callout"): label="提示框"
    elif has(n,"case-lesson"): label="案例导入"
    elif has(n,"rule-map"): label="规则图"
    elif has(n,"guide"): label="导览图"
    elif has(n,"diagram-card"): label="大图解"
    elif has(n,"block-label","ol-sub"): 
        t = inline(n).strip()
        return ["", f"{ind}#### {t}"]
    elif has(n,"ol-ex"): label="例"
    elif has(n,"ol-link"): label="跨章对比"
    elif has(n,"ol-def"): label=None
    elif has(n,"chapter-opener","ol-ch"): label="章首"
    elif has(n,"ca-related"): label="加州相关"
    elif has(n,"rule-examples"): label=None
    elif has(n,"ol-legend","ch-strip"): return []
    if name=="figcaption" or has(n,"diagram-head"):
        t = inline_wrap_children(n)
        return [f"{ind}〔标题〕{t}"] if t else []
    if is_blocky(n):
        sub = blocks(n, ind + ("  " if label else ""))
    else:
        t = inline_wrap_children(n)
        sub = [ind + ("  " if label else "") + t] if t else []
    if not sub: return []
    if label:
        idv = n.get("id")
        L.append(f"{ind}【{label}】" + (f" {{#{idv}}}" if idv else ""))
        L += sub
        return L
    idv = n.get("id")
    if idv and (name=="section"):
        L.append(f"{ind}{{#{idv}}}")
    return L + sub

def inline_wrap_children(n):
    out=[]
    for ch in n.children:
        if isinstance(ch, Comment): continue
        if isinstance(ch, NavigableString): out.append(str(ch))
        elif ch.name in ("script","style","defs","svg"): continue
        elif ch.name=="br": out.append(" ")
        else: out.append(inline_wrap(ch))
    return re.sub(r"\s+"," ","".join(out)).strip()

def main():
    manifest = {}
    for k in SUBJECTS:
        s = open(BASE+k+".html", encoding="utf-8").read()
        j = s.find('<script type="application/json" id="courseMeta">')
        meta = json.loads(s[j:].split(">",1)[1].rsplit("</script>",1)[0])
        soup = BeautifulSoup(s[:j], "lxml")
        content = soup.find(id="courseContent")
        items = meta["items"]
        byid = {it["id"]: it for it in items}
        # walk top-level blocks; split by lvl1 headings (chapters) and record section boundaries
        chapters = []  # list of dict(id, code, title, lines, sections[])
        cur = None
        for child in content.children:
            if not isinstance(child, Tag): continue
            cid = child.get("id")
            it = byid.get(cid)
            if it and it["lvl"]==1:
                cur = {"id":cid,"code":it.get("code",""),"title":it["title"],"kind":it.get("kind"),"theme":it.get("theme"),"lines":[],"sections":[]}
                chapters.append(cur)
            if cur is None:
                cur = {"id":"_pre","code":"","title":"(pre)","kind":"pre","theme":"","lines":[],"sections":[]}; chapters.append(cur)
            if it and it["lvl"] in (2,3):
                cur["sections"].append({"id":cid,"code":it["code"],"title":it["title"],"lvl":it["lvl"],"start":len(cur["lines"])})
                freq = ""
                fr = child.find(class_="ol-freq")
                en = child.find(class_=["heading-en","ol-hen"])
                low = " [低频]" if child.get("data-lowfreq") is not None else ""
                cur["lines"].append("")
                cur["lines"].append(("##" if it["lvl"]==2 else "###")+f" {it['code']} {it['title']}" + (f" ({en.get_text().strip()})" if en else "") + (f" [频率{fr.get_text().strip()}]" if fr else "") + low + f"  {{#{cid}}}")
                continue
            cur["lines"] += block(child, "")
        os.makedirs(OUT+k, exist_ok=True)
        manifest[k] = []
        for ch in chapters:
            text = "\n".join(ch["lines"]).strip()+"\n"
            text = re.sub(r"\n{3,}", "\n\n", text)
            fn = f"{OUT}{k}/{ch['id']}.txt"
            open(fn,"w",encoding="utf-8").write(text)
            # section char offsets
            secs=[]
            for i,sct in enumerate(ch["sections"]):
                end = ch["sections"][i+1]["start"] if i+1 < len(ch["sections"]) else len(ch["lines"])
                n = sum(len(l) for l in ch["lines"][sct["start"]:end])
                secs.append({"id":sct["id"],"code":sct["code"],"title":sct["title"],"lvl":sct["lvl"],"chars":n})
            manifest[k].append({"id":ch["id"],"code":ch["code"],"title":ch["title"],"kind":ch["kind"],"theme":ch["theme"],"chars":len(text),"sections":secs})
    json.dump(manifest, open(OUT+"manifest.json","w",encoding="utf-8"), ensure_ascii=False, indent=1)
    for k,v in manifest.items():
        print(k, "total", sum(c["chars"] for c in v))
        for c in v:
            print(f"   {c['id']:18s} {c['code']:4s} {c['title'][:22]:24s} chars={c['chars']:6d} secs={len(c['sections'])}")
if __name__ == "__main__":
    main()
