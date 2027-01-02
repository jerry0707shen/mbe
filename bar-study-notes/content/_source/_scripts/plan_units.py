#!/usr/bin/env python3
"""One-off migration helper: skeleton, unit plan, per-unit old text, drill notes, glossary."""
import json, re, os, sys, collections
sys.path.insert(0, os.path.dirname(__file__))
from bs4 import BeautifulSoup, Tag
import extract_old as X

BASE = "/home/user/mbe/bar-study-notes/"
OUT = "/tmp/claude-0/s/947319725202/scratchpad/old/"
NAMES = {"civpro":("民事诉讼法","Civil Procedure","民诉"),"conlaw":("宪法","Constitutional Law","宪法"),"contracts":("合同法","Contracts","合同"),
         "criminal":("刑法与刑事诉讼法","Criminal Law and Procedure","刑法刑诉"),"evidence":("证据法","Evidence","证据"),
         "property":("不动产法","Real Property","不动产"),"torts":("侵权法","Torts","侵权")}
TARGET, MAXC = 12500, 17500   # weight = old text + 0.55 × drill notes
LEGACY = "/tmp/claude-0/s/947319725202/scratchpad/legacy/"

skeleton = {"subjects": []}
units = []
drillmap = {}
for k in X.SUBJECTS:
    s = open(LEGACY+"subjects/"+k+".html", encoding="utf-8").read()
    j = s.find('<script type="application/json" id="courseMeta">')
    meta = json.loads(s[j:].split(">",1)[1].rsplit("</script>",1)[0])
    soup = BeautifulSoup(s[:j], "lxml")
    content = soup.find(id="courseContent")
    byid = {it["id"]: it for it in meta["items"]}
    vis = json.load(open(LEGACY+"visuals/"+k+".json", encoding="utf-8"))
    chapters = []; cur = None; sec = None
    for child in content.children:
        if not isinstance(child, Tag): continue
        cid = child.get("id"); it = byid.get(cid)
        if it and it["lvl"] == 1:
            en = child.find(class_=["heading-en","ol-hen"])
            title_el = child.find(class_="ol-ch-title")
            en_txt = en.get_text().strip() if en else ""
            if not en_txt and title_el:
                m = re.search(r"（([A-Za-z][^）]*)）", title_el.get_text())
                if m: en_txt = m.group(1).split(",")[0].strip()
            cur = {"legacy": cid, "code": it.get("code",""), "title": it["title"], "kind": it.get("kind"), "en": en_txt, "lead": [], "sections": []}
            chapters.append(cur); sec = None
            cur["lead"] += X.block(child, "")
            continue
        if cur is None: continue
        if it and it["lvl"] in (2,3):
            en = child.find(class_=["heading-en","ol-hen"]); fr = child.find(class_="ol-freq")
            low = child.get("data-lowfreq") is not None
            node = {"legacy": cid, "code": it["code"], "title": it["title"], "lvl": it["lvl"], "en": en.get_text().strip() if en else "",
                    "freq": (fr.get_text().strip() if fr else ("L" if low else "")), "lines": []}
            if it["lvl"] == 2: cur["sections"].append(node); node["subs"] = []; sec = node; tgt = node
            else:
                (sec["subs"] if sec else cur["sections"]).append(node); tgt = node
            cur["_tgt"] = tgt
            continue
        tgt = cur.get("_tgt")
        (tgt["lines"] if tgt else cur["lead"]).extend(X.block(child, ""))
    subj = {"key": k, "name": NAMES[k][0], "en": NAMES[k][1], "short": NAMES[k][2], "chapters": []}
    pcount = sum(1 for c in chapters if c["kind"]=="chapter" and c["code"]=="序")
    pidx = 0
    drillmap[k] = {}
    for c in chapters:
        if c["kind"] == "book": continue
        if c["kind"] == "intro": key, code, fig = "0", "导", "0"
        elif c["code"] == "序":
            pidx += 1; key = f"P{pidx}"; code = "序"; fig = "序" if pcount == 1 else f"序{pidx}"
        else: key = code = fig = c["code"]
        ch = {"key": key, "code": code, "figPrefix": fig, "title": "科目导读" if key=="0" else c["title"], "en": "Overview" if key=="0" else c["en"], "legacy": c["legacy"], "sections": []}
        def text_of(lines): return re.sub(r"\n{3,}", "\n\n", "\n".join(lines)).strip()
        def drills_of(legacy):
            out = []
            for e in vis.get(legacy, []):
                qid, chart, cmp_, take, head = e
                drillmap[k][qid] = legacy
                o = [f"- [{qid}] {head or ''}".rstrip(), f"  判断点：{take}"]
                if cmp_:
                    o.append(f"  对比（{cmp_.get('title','')}）：")
                    for p in cmp_.get("points", []): o.append("    · " + p[:420])
                if chart:
                    kind = chart.get("kind"); o.append(f"  原图（{kind}）：{chart.get('title','')}")
                    if kind == "matrix":
                        o.append("    表头：" + " ｜ ".join(chart.get("headers", [])))
                        for r in chart.get("rows", [])[:8]: o.append("    行：" + " ｜ ".join(str(x)[:90] for x in r.get("cells", [])))
                    elif kind == "timeline":
                        for ev in chart.get("events", [])[:9]: o.append(f"    {ev.get('time','')}：{ev.get('label','')}" + (f"（{ev.get('detail','')[:110]}）" if ev.get('detail') else ""))
                    elif kind == "tree":
                        for it2 in chart.get("items", [])[:14]: o.append("    " + "  "*int(it2.get("depth",0) or 0) + f"{it2.get('label','')}" + (f" [{it2.get('status')}]" if it2.get("status") else "") + (f"：{it2.get('detail','')[:110]}" if it2.get("detail") else ""))
                    elif kind == "relation":
                        names = {n["id"]: n.get("label","") for n in chart.get("nodes", [])}
                        for n in chart.get("nodes", [])[:10]: o.append(f"    节点：{n.get('label','')}" + (f"（{n.get('sub','')}）" if n.get("sub") else ""))
                        for ed in chart.get("edges", [])[:12]: o.append(f"    {names.get(ed.get('from'),'')} —{ed.get('label','')}→ {names.get(ed.get('to'),'')}")
                out.append("\n".join(o))
            return out
        items = []   # packing items: (codes, text, drills)
        lead = text_of(c["lead"]); lead_dr = drills_of(c["legacy"])
        for sct in c["sections"]:
            txt = [f"## {sct['code']} {sct['title']} ({sct['en']})" + (f" [频率{sct['freq']}]" if sct["freq"] else ""), text_of(sct["lines"])]
            dr = drills_of(sct["legacy"]); codes = [sct["code"]]
            pieces = [{"codes": [sct["code"]], "text": "\n".join(txt), "drills": list(dr)}]
            ch["sections"].append({"code": sct["code"], "title": sct["title"], "en": sct["en"], "lvl": sct["lvl"], "legacy": sct["legacy"], "freq": sct["freq"]})
            for sb in sct.get("subs", []):
                txt += ["", f"### {sb['code']} {sb['title']} ({sb['en']})" + (f" [频率{sb['freq']}]" if sb["freq"] else ""), text_of(sb["lines"])]
                sdr = drills_of(sb["legacy"]); dr += sdr; codes.append(sb["code"])
                pieces.append({"codes": [sb["code"]], "text": f"### {sb['code']} {sb['title']} ({sb['en']})" + (f" [频率{sb['freq']}]" if sb["freq"] else "") + "\n" + text_of(sb["lines"]), "drills": sdr})
                ch["sections"].append({"code": sb["code"], "title": sb["title"], "en": sb["en"], "lvl": sb["lvl"], "legacy": sb["legacy"], "freq": sb["freq"]})
            wt = lambda x: len(x["text"]) + int(0.55 * sum(len(d) for d in x["drills"]))
            whole = {"codes": codes, "text": "\n".join(txt), "drills": dr}
            if wt(whole) > MAXC + 2500 and len(pieces) > 2:
                # One section too large for a single unit: split it between its sub-sections.
                groups = []; g = None
                for pc in pieces:
                    if g and len(g["codes"]) >= 2 and g["n"] + wt(pc) > TARGET:
                        groups.append(g); g = None
                    if g is None: g = {"codes": [], "text": [], "drills": [], "n": 0}
                    g["codes"] += pc["codes"]; g["text"].append(pc["text"]); g["drills"] += pc["drills"]; g["n"] += wt(pc)
                groups.append(g)
                if len(groups) >= 2 and groups[-1]["n"] < 4200:
                    last = groups.pop(); groups[-1]["codes"] += last["codes"]; groups[-1]["text"] += last["text"]; groups[-1]["drills"] += last["drills"]
                for gi, g in enumerate(groups):
                    items.append({"codes": g["codes"], "text": "\n\n".join(g["text"]), "drills": g["drills"], "continues": sct["code"] if gi else "", "solo": True})
            else:
                items.append(whole)
        subj["chapters"].append(ch)
        # pack
        parts = []; curp = None
        for it in items:
            n = len(it["text"]) + int(0.55 * sum(len(d) for d in it["drills"]))
            if curp and (curp["n"] + n > MAXC or curp["n"] >= TARGET or it.get("solo") or curp.get("solo")):
                parts.append(curp); curp = None
            if not curp: curp = {"n": 0, "items": [], "solo": bool(it.get("solo")), "continues": it.get("continues", "")}
            curp["items"].append(it); curp["n"] += n
        if curp: parts.append(curp)
        if len(parts) >= 2 and parts[-1]["n"] < 4200 and parts[-2]["n"] + parts[-1]["n"] <= MAXC + 2500 and not parts[-1].get("solo") and not parts[-2].get("solo"):
            parts[-2]["items"] += parts[-1]["items"]; parts[-2]["n"] += parts[-1]["n"]; parts.pop()
        if not parts: parts = [{"n": 0, "items": []}]
        os.makedirs(OUT+"units/"+k, exist_ok=True)
        for pi, p in enumerate(parts, 1):
            name = f"{key}-{pi}" if key != "0" else "0-1"
            body = []
            if pi == 1:
                body += [f"# 【第 {code} 章】{ch['title']} ({ch['en']})  —— 旧版章首与导语", lead, ""]
            body += [it["text"] for it in p["items"]]
            old_txt = "\n\n".join(x for x in body if x is not None).strip() + "\n"
            drills = (lead_dr if pi == 1 else []) + [d for it in p["items"] for d in it["drills"]]
            open(f"{OUT}units/{k}/{name}.old.txt", "w", encoding="utf-8").write(old_txt)
            open(f"{OUT}units/{k}/{name}.drills.txt", "w", encoding="utf-8").write(("\n\n".join(drills) + "\n") if drills else "（本单元没有配套的刷题判断点）\n")
            units.append({"subject": k, "chapter": key, "code": code, "part": pi, "parts": len(parts), "name": name, "title": ch["title"], "en": ch["en"],
                          "codes": [c2 for it in p["items"] for c2 in it["codes"]], "l2": sum(1 for it in p["items"]),
                          "oldChars": len(old_txt), "drillChars": sum(len(d) for d in drills), "drillCount": len(drills), "continues": p.get("continues", "")})
    skeleton["subjects"].append(subj)

os.makedirs(BASE+"content", exist_ok=True)
json.dump(skeleton, open(BASE+"content/skeleton.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
json.dump(drillmap, open(BASE+"content/drills.json", "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
json.dump(units, open(OUT+"units.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print("units:", len(units))
by = collections.Counter(u["subject"] for u in units)
print(dict(by))
big = sorted(units, key=lambda u: -(u["oldChars"]))[:8]
for u in big: print("  big", u["subject"], u["name"], u["oldChars"], "drills", u["drillChars"], u["codes"][:3], "…")
print("max drill:", max(u["drillChars"] for u in units), "avg old:", sum(u["oldChars"] for u in units)//len(units), "avg drill:", sum(u["drillChars"] for u in units)//len(units))
for u in units:
    if u["subject"] in ("torts",): print("  ", u["name"], u["oldChars"], u["drillChars"], u["l2"], u["codes"][0] if u["codes"] else "-", "…", u["codes"][-1] if u["codes"] else "-")
