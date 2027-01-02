export const meta = {
  name: 'fill-criminal-f1a',
  description: 'Finish units of the bar notes: fill the gaps found by the subject audit, recheck, then add English with independent review and verification',
  phases: [
    { title: 'Fill', detail: 'one editor per file adds confirmed gaps' },
    { title: 'Recheck', detail: 'independent law check of every changed file' },
    { title: 'Overview', detail: 'write, review and finalize the subject overview' },
    { title: 'Enrich', detail: 'one editor per unit adds English rule sentences, glosses and labels' },
    { title: 'Review', detail: 'independent checks: accuracy of the English; nothing lost and coverage; every figure as rendered' },
    { title: 'Fix', detail: 'one editor per unit applies the findings' },
    { title: 'Verify', detail: 'final independent read of every English sentence' },
  ],
}

const ROOT = '/home/user/mbe/bar-study-notes'
const cfg = {"subject": "criminal", "subjectName": "刑法与刑事诉讼法", "caRequired": false, "files": [{"name": "A-1", "codes": ["A.1", "A.2", "A.3", "A.4", "A.4(a)", "A.4(b)", "A.4(c)"], "title": "一般原则", "next": ""}, {"name": "A-2", "codes": ["A.5", "A.6", "A.7"], "title": "一般原则", "next": "A.8"}, {"name": "B-1", "codes": ["B.1", "B.1(a)", "B.1(b)", "B.2", "B.3", "B.3(a)", "B.3(b)", "B.4"], "title": "杀人罪", "next": "B.5"}, {"name": "C-1", "codes": ["C.1", "C.1(a)", "C.2", "C.3"], "title": "其他犯罪", "next": ""}, {"name": "C-2", "codes": ["C.4", "C.5", "C.6", "C.7", "C.8"], "title": "其他犯罪", "next": ""}, {"name": "C-3", "codes": ["C.9", "C.10", "C.11"], "title": "其他犯罪", "next": "C.12"}, {"name": "D-1", "codes": ["D.1", "D.1(a)", "D.2", "D.3"], "title": "未完成罪", "next": ""}, {"name": "D-2", "codes": ["D.4", "D.5", "D.5(a)"], "title": "未完成罪", "next": "D.6"}, {"name": "E-1", "codes": ["E.1", "E.1(a)", "E.2", "E.3"], "title": "犯罪参与人", "next": "E.4"}, {"name": "F-1", "codes": ["F.1", "F.2", "F.3", "F.3(a)", "F.4", "F.4(a)", "F.4(b)", "F.5"], "title": "抗辩事由", "next": ""}, {"name": "F-2", "codes": ["F.6", "F.7", "F.8", "F.9"], "title": "抗辩事由", "next": "F.10"}, {"name": "G-1", "codes": ["G.1", "G.2", "G.3", "G.4", "G.5"], "title": "逮捕、搜查与扣押（第四修正案）", "next": ""}, {"name": "G-2", "codes": ["G.6", "G.7", "G.8", "G.9", "G.10", "G.11", "G.12", "G.13", "G.14"], "title": "逮捕、搜查与扣押（第四修正案）", "next": "G.15"}, {"name": "H-1", "codes": ["H.1", "H.2", "H.2(a)", "H.2(b)", "H.2(c)", "H.2(d)", "H.2(e)", "H.2(f)", "H.3", "H.4"], "title": "供述与不自证其罪特权", "next": "H.5"}, {"name": "I-1", "codes": ["I.1", "I.2", "I.3"], "title": "获得律师帮助的权利", "next": "I.4"}, {"name": "J-1", "codes": ["J.1", "J.1(a)", "J.1(b)", "J.1(c)"], "title": "警方安排的辨认程序", "next": "J.2"}, {"name": "K-1", "codes": ["K.1", "K.1(a)", "K.1(b)"], "title": "排除规则", "next": "K.2"}, {"name": "L-1", "codes": ["L.1", "L.2", "L.3", "L.4", "L.5", "L.6", "L.7"], "title": "公正审判与认罪答辩", "next": "L.8"}, {"name": "M-1", "codes": ["M.1", "M.1(a)", "M.1(b)", "M.2"], "title": "一事不再理", "next": "M.3"}, {"name": "N-1", "codes": ["N.1", "N.1(a)", "N.1(b)", "N.1(c)"], "title": "证明责任", "next": "N.2"}, {"name": "O-1", "codes": ["O.1", "O.2", "O.3"], "title": "上诉与审判错误", "next": "O.4"}], "fillOnly": true}
const units = [{"subject": "criminal", "subjectName": "刑法与刑事诉讼法", "name": "B-1", "chapter": "B", "code": "B", "title": "杀人罪", "en": "Homicide", "part": 1, "parts": 1, "codes": ["B.1", "B.1(a)", "B.1(b)", "B.2", "B.3", "B.3(a)", "B.3(b)", "B.4"], "next": "B.5", "overview": false}, {"subject": "criminal", "subjectName": "刑法与刑事诉讼法", "name": "G-1", "chapter": "G", "code": "G", "title": "逮捕、搜查与扣押（第四修正案）", "en": "Arrests, Searches, and Seizures (Fourth Amendment)", "part": 1, "parts": 2, "codes": ["G.1", "G.2", "G.3", "G.4", "G.5"], "next": "", "overview": false}, {"subject": "criminal", "subjectName": "刑法与刑事诉讼法", "name": "F-2", "chapter": "F", "code": "F", "title": "抗辩事由", "en": "Defenses", "part": 2, "parts": 2, "codes": ["F.6", "F.7", "F.8", "F.9"], "next": "F.10", "overview": false}, {"subject": "criminal", "subjectName": "刑法与刑事诉讼法", "name": "M-1", "chapter": "M", "code": "M", "title": "一事不再理", "en": "Double Jeopardy", "part": 1, "parts": 1, "codes": ["M.1", "M.1(a)", "M.1(b)", "M.2"], "next": "M.3", "overview": false}, {"subject": "criminal", "subjectName": "刑法与刑事诉讼法", "name": "K-1", "chapter": "K", "code": "K", "title": "排除规则", "en": "The Exclusionary Rule", "part": 1, "parts": 1, "codes": ["K.1", "K.1(a)", "K.1(b)"], "next": "K.2", "overview": false}]
const GAPS = {"F-2": [{"file": "F-2", "code": "F.6", "topic": "diminished capacity 的译名前后不一（官方提纲刑法 V.M）", "kind": "contradiction", "severity": "low", "detail": "同一概念用了两个译名：F.3（F-1 第 649、666 行）译作“责任能力减弱”，F.6 的加州提示（F-2 第 323 行）译作“减轻责任能力”。读者按其中一个词检索，找不到另一处。建议统一为 F.3 的“责任能力减弱”，在 F-2 第 323 行加上“见 [[F.3]]”；两处引用的条文也统一写作 Cal. Penal Code §§ 25(a), 28。内容本身没有问题：F.3 已讲清多数规则（只能否定特定故意）、MPC § 4.02(1)、Clark v. Arizona 和加州的废除，不需要另行扩写。", "evidence": "Grep “diminished capacity|责任能力减弱|减轻责任能力|限制责任能力|diminished responsibility” 遍查 content：只有 F-1:649、F-1:666（责任能力减弱）和 F-2:323（减轻责任能力）三处。", "lens": "scope"}, {"file": "F-2", "code": "F.6", "topic": "diminished capacity 的译名与 F.3 不一致", "kind": "contradiction", "severity": "low", "detail": "F.6 加州框写「加州已经废除减轻责任能力（diminished capacity）抗辩（Cal. Penal Code § 25、§ 28）」。F.3（F-1）把同一术语定为「**责任能力减弱**（diminished capacity）」，其加州框也写「加州已经废除责任能力减弱抗辩（Cal. Penal Code §§ 25(a), 28）」。F-2 应改为「责任能力减弱」。两处对加州法的内容描述一致。", "evidence": "grep 'diminished capacity|责任能力减弱|减轻责任能力'：F-1 [F.3] 2 处、F-2 [F.6] 1 处；术语表未收。", "lens": "consistency"}, {"file": "F-2", "code": "", "topic": "全书术语译名统一（总编决定）", "kind": "contradiction", "severity": "medium", "lens": "terms", "detail": "全书七科的术语译名已经统一，下列术语在本文件里还有旧的译法，请改为统一的译名：指这一法律概念的地方都改（标题、规则框、正文、例题、图表、表格），第一次出现处写成“**译名**（English）”；作普通词语使用的不改；改后读一遍上下文，句子要通顺。术语表 content/glossary/criminal.tsv 已按决定更新，以它为准。\n- recklessness / recklessly：全书统一译作“鲁莽”。本文件 第 10 行“轻率”、第 83 行“轻率”、第 123 行“轻率”、第 129 行“轻率”、第 197 行“轻率”、第 221 行“轻率”、第 229 行“轻率”、第 252 行“轻率”、第 304 行“轻率”、第 325 行“轻率”、第 348 行“轻率”、第 387 行“轻率” 等共 21 处。理由：既定译名。criminal 正文里的“轻率”经逐章抽查都是 reckless 义（包括 Franks 案的“轻率地不顾真相”），统一改“鲁莽”；术语表 Recklessly、Reckless Crime 两行相应改。只在 criminal 里查找：civpro 的“轻率”是 frivolous，torts C-4“轻率、鲁莽的程度”是普通用语，都不改。\n- self-defense：全书统一译作“自卫”。本文件 第 409 行“正当防卫”、第 463 行“正当防卫”、第 486 行“正当防卫”、第 491 行“正当防卫”、第 702 行“正当防卫”。理由：中国刑法的“正当防卫”包括为他人、为财产和为公共利益的防卫，范围比美国法的 self-defense 宽，用它会与固有术语混淆；torts 和 criminal 的 Imperfect Self-Defense（不完全自卫）已经用“自卫”。criminal、evidence 正文的“正当防卫”改“自卫”，criminal 术语表相应改，标题 F.1 等同步。例外：讲中国法的几处保留“正当防卫”——criminal A-1 和 N-1“被告人主张正当防卫、精神病等事由”、F-1“属于正当防卫，不负刑事责任（《刑法》第 20 条）”，以及 torts B-1 的中国法对照。\n- voluntary / involuntary intoxication：全书统一译作“自愿醉态”；voluntary intoxication用“自愿醉态”；involuntary intoxication用“非自愿醉态”。本文件 第 289 行“自愿醉酒”、第 319 行“自愿醉酒”。理由：criminal 术语表作“自愿醉态”“非自愿醉态”（正文 175 处“醉态”）：intoxication 包括酒精以外的药物。criminal A-1、F-1、F-2 和 torts C-1、C-4、D-1 的“自愿醉酒”“非自愿醉酒”改从之（查找串同时匹配“非自愿醉酒”）。叙事里的“醉酒驾车”“喝醉”不改。"}, {"file": "F-2", "code": "", "topic": "术语与术语表不一致（检查工具发现）", "kind": "contradiction", "severity": "low", "lens": "terms", "detail": "检查工具发现本文件里下列“中文（English）”的中文与术语表或全科其他地方不一致。逐条判断：确实是同一概念的两种译法，就改成术语表的译名；只是句子里碰巧出现在括号前面的别的词，或者有意换一种说法解释这个术语，就不改，写明理由。\n- malum in se：全科有几种译法（…自然犯 / …不法性的行为），本文件第 648 行作“…自然犯”。请用 Grep 看全科的用法，定一个并在本文件统一；别的文件要改的写进 other_files。\n- malum prohibitum：全科有几种译法（…法定犯 / …而违法的行为），本文件第 648 行作“…法定犯”。请用 Grep 看全科的用法，定一个并在本文件统一；别的文件要改的写进 other_files。"}], "B-1": [{"file": "B-1", "code": "B.2", "topic": "『加州对重罪谋杀的限制』框：引 People v. Chun 的合并规则，没有说明二级重罪谋杀在 SB 1437 之后已不存在", "kind": "outdated", "severity": "low", "detail": "B.2 的『加州对重罪谋杀的限制』框末段写：『合并限制方面，People v. Chun 认定攻击性质的重罪一律与杀人合并；§ 189 列举的重罪则不适用合并限制』。Chun 的合并规则针对的是加州判例上的二级重罪谋杀（以法条没有列举、抽象地看具有固有危险的重罪为基础）。SB 1437 之后，§ 188(a)(3) 规定除 § 189(e) 的情形外，定谋杀罪必须有恶意，而 § 189(e) 只适用于 § 189(a) 列举的重罪；上诉法院据此认为二级重罪谋杀已被废除（In re White (2019) 34 Cal.App.5th 933, 937 注 2；People v. Frandsen (2019) 33 Cal.App.5th 1126, 1142 注 3），CALCRIM 的二级重罪谋杀指示（No. 541A–541C）也已撤销。现在的写法会让读者以为加州仍有以未列举重罪为基础的重罪谋杀、合并限制仍有现实作用。建议补一句：2019 年以后，加州的重罪谋杀只剩 § 189(a) 列举重罪中的一级重罪谋杀；在未列举的固有危险重罪中致人死亡的，只能按默示恶意的二级谋杀或非故意杀人追究，Chun 的合并规则只剩历史意义。以上出处凭记忆写出，未能联网核对，写入前请核实两则判例的注脚和 CALCRIM 的现状；核实不了的，至少把『合并限制方面』一句改成过去时并注明它针对的是二级重罪谋杀。", "evidence": "提取 B-1 全部 :::ca 框，读第 801 行框全文；Grep『二级重罪谋杀|second-degree felony|In re White|Frandsen|in the abstract』于 B-1 为 0，正文第 607 行只在一般规则下提到判断固有危险的两种方法。框内其余内容（§ 189(e) 三种人、§ 189(f)、§ 188(a)(3)、挑衅行为谋杀、Farley 推翻 Wilson）核对无误。本条凭记忆，置信度中等。", "lens": "essay"}, {"file": "B-1", "code": "B.1(b)", "topic": "initial aggressor 的译名与 F.4(a)、术语表不一致", "kind": "contradiction", "severity": "medium", "detail": "B.1(b) 有三处把 initial aggressor 写作「最初侵害人」：示例分析「甲是为了制造杀人的借口而挑起冲突的**最初侵害人**（initial aggressor）」；过渡句「最初侵害人杀死对方后能否主张自卫、构成什么罪……详见 [[F.4(a)]]」；表题「表：最初侵害人杀死对方后的罪名」。F.4(a) 的加粗定义和全部正文、C.8、术语表（Initial Aggressor → 最初的挑衅者）都用「最初的挑衅者」。B-1 这三处应统一改为「最初的挑衅者」（表题改为「表：最初的挑衅者杀死对方后的罪名」）。实体规则两处一致（为制造借口挑衅、先用致命武力、先用非致命武力而对方升级三种情形），只需改译名。", "evidence": "全科 grep：「最初侵害人」只在 B-1 出现 3 处，均在 B.1(b)；「最初的挑衅者」F-1 15 处、C-2 2 处；glossary/criminal.tsv 第 187 行。另逐行对照了 B.1(b) 的表与 F.4(a)「退出并告知／对方突然升级」两条途径，内容无矛盾。", "lens": "consistency"}, {"file": "B-1", "code": "B.1(b)", "topic": "节标题与大纲不一致", "kind": "wrong", "severity": "low", "detail": "文件中的标题是「### B.1(b) 一级谋杀与 MPC 的谋杀 | First-Degree Murder and Murder Under the MPC」，大纲 content/outline/criminal.txt 为「B.1(b) 一级谋杀与MPC谋杀」。中文标题多一个「的」，应改为与大纲一致的「一级谋杀与 MPC 谋杀」。英文部分一致。", "evidence": "用脚本把 21 个文件里的 105 个 ##/### 节标题与大纲逐条比对（忽略空格），只有 B.1(b) 和 G.2 两处中文标题不同；各章 # 标题与大纲一致。", "lens": "consistency"}, {"file": "B-1", "code": "B.3(a)", "topic": "malum in se / malum prohibitum 的译法与 F.7 不一致", "kind": "contradiction", "severity": "low", "detail": "B.3(a) 轻罪致死规则处写「轻罪须是殴击之类本身具有不法性的行为（malum in se）；仅因法律禁止而违法的行为（malum prohibitum）……」，只有描述没有译名。F.7（F-2，Lambert 一段）把同一对术语定为「**自然犯**（malum in se）」和「**法定犯**（malum prohibitum）」。B.3(a) 应改用同一译名，例如「轻罪须是殴击之类的自然犯（malum in se，行为本身具有不法性）；仅因法律禁止而违法的法定犯（malum prohibitum）致人死亡的，多数法院不适用这一规则」。", "evidence": "grep 'malum'：全科仅 B-1 [B.3(a)] 和 F-2 [F.7] 两处；术语表未收这两个词。", "lens": "consistency"}, {"file": "B-1", "code": "", "topic": "全书术语译名统一（总编决定）", "kind": "contradiction", "severity": "medium", "lens": "terms", "detail": "全书七科的术语译名已经统一，下列术语在本文件里还有旧的译法，请改为统一的译名：指这一法律概念的地方都改（标题、规则框、正文、例题、图表、表格），第一次出现处写成“**译名**（English）”；作普通词语使用的不改；改后读一遍上下文，句子要通顺。术语表 content/glossary/criminal.tsv 已按决定更新，以它为准。\n- recklessness / recklessly：全书统一译作“鲁莽”。本文件 第 10 行“轻率”、第 34 行“轻率”、第 250 行“轻率”、第 381 行“轻率”、第 519 行“轻率”、第 521 行“轻率”、第 527 行“轻率”、第 528 行“轻率”、第 530 行“轻率”、第 535 行“轻率”、第 778 行“轻率”、第 783 行“轻率” 等共 31 处。理由：既定译名。criminal 正文里的“轻率”经逐章抽查都是 reckless 义（包括 Franks 案的“轻率地不顾真相”），统一改“鲁莽”；术语表 Recklessly、Reckless Crime 两行相应改。只在 criminal 里查找：civpro 的“轻率”是 frivolous，torts C-4“轻率、鲁莽的程度”是普通用语，都不改。\n- reckless disregard (for the truth)：全书统一译作“鲁莽漠视”。本文件 第 809 行“轻率漠视”。理由：reckless 既定为“鲁莽”，actual malice 里的 reckless disregard 随之改“鲁莽漠视”（“对真假的鲁莽漠视”）；“只有轻率的人才会传播”改“只有鲁莽的人才会传播”。conlaw 术语表 Reckless Disregard for the Truth 一行相应改。\n- initial aggressor / first aggressor：全书统一译作“最初侵害人”。本文件 第 455 行“最初的挑衅者”、第 460 行“最初的挑衅者”。理由：采纳两位审稿人的意见。aggressor 是先使用或威胁使用不法武力的人，不是“挑衅”的人；“挑衅”在本书专指 provocation（充分挑衅、激情杀人），criminal B-1 里这个意义上的“挑衅者”不动。“侵害人”与中文刑法“不法侵害人”相应，含义准确。criminal F-1 里单用的“挑衅者”指 aggressor 的（已列出）一并改；evidence 里 FRE 404(a)(2)(C) 的 first aggressor 是同一概念，术语处写“最初侵害人”，叙事中的“先动手”可以保留。criminal、torts 术语表相应改。\n- self-defense：全书统一译作“自卫”。本文件 第 10 行“正当防卫”、第 76 行“正当防卫”、第 144 行“正当防卫”、第 455 行“正当防卫”、第 458 行“正当防卫”、第 460 行“正当防卫”、第 463 行“正当防卫”、第 467 行“正当防卫”、第 469 行“正当防卫”、第 895 行“正当防卫”、第 1014 行“正当防卫”、第 1021 行“正当防卫”。理由：中国刑法的“正当防卫”包括为他人、为财产和为公共利益的防卫，范围比美国法的 self-defense 宽，用它会与固有术语混淆；torts 和 criminal 的 Imperfect Self-Defense（不完全自卫）已经用“自卫”。criminal、evidence 正文的“正当防卫”改“自卫”，criminal 术语表相应改，标题 F.1 等同步。例外：讲中国法的几处保留“正当防卫”——criminal A-1 和 N-1“被告人主张正当防卫、精神病等事由”、F-1“属于正当防卫，不负刑事责任（《刑法》第 20 条）”，以及 torts B-1 的中国法对照。\n- arson：全书统一译作“放火罪”。本文件 第 109 行“纵火”。理由：criminal 术语表 Arson“放火罪”，正文 165 处“放火”，与中国刑法的罪名相同；另有 28 处“纵火”（纵火案、纵火罪、有人纵火），统一改“放火”。\n- sexual assault：全书统一译作“性侵”。本文件 第 544 行“性侵害”。理由：正文 86 处作“性侵”，13 处作“性侵害”，取多数；criminal C-2 作为罪名处写“性侵罪”。"}, {"file": "B-1", "code": "", "topic": "术语与术语表不一致（检查工具发现）", "kind": "contradiction", "severity": "low", "lens": "terms", "detail": "检查工具发现本文件里下列“中文（English）”的中文与术语表或全科其他地方不一致。逐条判断：确实是同一概念的两种译法，就改成术语表的译名；只是句子里碰巧出现在括号前面的别的词，或者有意换一种说法解释这个术语，就不改，写明理由。\n- 第 519 行：“…轻率（Recklessly）”，术语表作“鲁莽”。原文：- 被告**轻率**（recklessly）地致人死亡，并且当时的情形表现出对人命价值的极端漠视（extreme indifference to the value of huma\n- 第 320 行：“…放火（Arson）”，术语表作“放火罪”。原文：第四种恶意来自**重罪谋杀规则**（felony murder rule）：被告在实施或企图实施**固有危险重罪**（inherently dangerous felony）的过程\n- 第 320 行：“…强奸（Rape）”，术语表作“强奸罪”。原文：第四种恶意来自**重罪谋杀规则**（felony murder rule）：被告在实施或企图实施**固有危险重罪**（inherently dangerous felony）的过程\n- 第 320 行：“…抢劫（Robbery）”，术语表作“抢劫罪”。原文：第四种恶意来自**重罪谋杀规则**（felony murder rule）：被告在实施或企图实施**固有危险重罪**（inherently dangerous felony）的过程\n- 第 455 行：“…最初的挑衅者（Initial Aggressor）”，术语表作“最初侵害人”。原文：被告故意制造冲突，以便借正当防卫之名杀人的，挑起冲突的经过本身就是预谋的证据。以造成死亡或重伤为目的而故意激起对方使用武力的人，不得再以致命武力自卫（`MPC § 3.04(2)(\n- malum in se：全科有几种译法（…自然犯 / …不法性的行为），本文件第 1085 行作“…具有不法性的行为”。请用 Grep 看全科的用法，定一个并在本文件统一；别的文件要改的写进 other_files。\n- malum prohibitum：全科有几种译法（…法定犯 / …而违法的行为），本文件第 1085 行作“…禁止而违法的行为”。请用 Grep 看全科的用法，定一个并在本文件统一；别的文件要改的写进 other_files。"}], "G-1": [{"file": "G-1", "code": "G.2", "topic": "节标题与大纲不一致", "kind": "wrong", "severity": "low", "detail": "文件中的标题是「## G.2 搜查的认定：物理侵入与合理隐私期待 | What Counts as a Search: Physical Intrusion and Reasonable Expectation of Privacy」，大纲为「G.2 什么构成搜查：物理侵入与合理隐私期待」。中文标题应改回大纲的「什么构成搜查：物理侵入与合理隐私期待」。英文部分一致。", "evidence": "同 B.1(b) 一项：脚本比对 105 个节标题，只有这两处不同。", "lens": "consistency"}, {"file": "G-1", "code": "G.1", "topic": "章首《令状例外一览》表：一目了然原则的要件用语与 G.7、术语表不一致", "kind": "wrong", "severity": "low", "detail": "G.1 之前的章首导言里，《令状例外一览》表 [[G.7]] 一行写「物品的犯罪性质一望即知，即当场已有相当理由」。G.7（G-2）的规则框、小标题「涉罪性质立即显而易见 | Immediately Apparent」、加粗定义，以及 G.4 的触摸即知原则，都用术语表的「立即显而易见（immediately apparent）」。表中应改为「物品的涉罪性质立即显而易见，即当场已有相当理由」。表内其余各行（逮捕附带搜查、汽车例外、同意、紧急情况、拦截拍身、清点、特殊需要）与 G-2 相应各节核对无出入。", "evidence": "grep：「立即显而易见」G-1 [G.4] 1 处、G-2 [G.7] 4 处；「一望即知」G-1 章首表 1 处（G-2 另有 3 处在示例分析的叙述中）；glossary 第 171 行。", "lens": "consistency"}, {"file": "G-1", "code": "G.1", "topic": "abandoned property 的译法与 C.1 不一致", "kind": "contradiction", "severity": "low", "detail": "G.1 写「被告对自己遗弃的财物（abandoned property）不再有合理隐私期待」，G.3 的示例也说「房屋也没有被遗弃……遗弃的财物则不同」。C.1（C-1）把同一英文术语定为「**抛弃物**（abandoned property）」。同一术语在两章用字不同，建议 G.1、G.3 改为「抛弃的财物（abandoned property）」「房屋也没有被抛弃」，与 C.1 一致。", "evidence": "grep 'abandoned property'：C-1 [C.1]、G-1 [G.1] 两处；grep「遗弃」：G-1 [G.1]、[G.3]；术语表未收此词。", "lens": "consistency"}, {"file": "G-1", "code": "", "topic": "全书术语译名统一（总编决定）", "kind": "contradiction", "severity": "medium", "lens": "terms", "detail": "全书七科的术语译名已经统一，下列术语在本文件里还有旧的译法，请改为统一的译名：指这一法律概念的地方都改（标题、规则框、正文、例题、图表、表格），第一次出现处写成“**译名**（English）”；作普通词语使用的不改；改后读一遍上下文，句子要通顺。术语表 content/glossary/criminal.tsv 已按决定更新，以它为准。\n- recklessness / recklessly：全书统一译作“鲁莽”。本文件 第 143 行“轻率”。理由：既定译名。criminal 正文里的“轻率”经逐章抽查都是 reckless 义（包括 Franks 案的“轻率地不顾真相”），统一改“鲁莽”；术语表 Recklessly、Reckless Crime 两行相应改。只在 criminal 里查找：civpro 的“轻率”是 frivolous，torts C-4“轻率、鲁莽的程度”是普通用语，都不改。\n- subpoena（conlaw 正文）：全书统一译作“传唤令”。本文件 第 703 行“传票”、第 796 行“传票”、第 959 行“传票”、第 967 行“传票”、第 1086 行“传票”、第 1094 行“传票”。理由：civpro、evidence 术语表以“传唤令”译 subpoena，“传票”留给 summons。conlaw 正文 70 余处“传票”除一处外都指 subpoena（国会调查、大陪审团、州检察长的 subpoena），改“传唤令”，subpoena duces tecum 作“文件传唤令”。例外：M-1“收到传票后没有出庭”指 summons，不改。\n- subpoena（criminal 正文）：全书统一译作“传唤令”。本文件 第 703 行“用传票”、第 796 行“仅有传票或者”、第 796 行“凭传票即可调取”。理由：同上。criminal 里指 subpoena 的“传票”改“传唤令”（G-1、G-2、H-1、I-1，所列写法已覆盖全部）。G-1、K-1“开传票”是 citation，L-1“送达传票”是 summons，不改，所以只列具体写法。\n- penalty（合同法）：全书统一译作“惩罚性违约金”。本文件 第 959 行“罚金”、第 962 行“罚金”、第 964 行“罚金”。理由：采纳审稿人的意见。“罚金”在中国法里是刑罚，用来译合同里不可执行的 penalty 会混淆；它相对于 liquidated damages“约定违约金”，指数额过高、意在惩罚的违约金，译“惩罚性违约金”。contracts 28 处、property C-2、H-2 的“罚金”改从之；property J-2、J-3 的 prepayment penalty 改“提前还款违约金”（简称处写“违约金”）。合同条款自己写明“罚金”字样的例题（contracts H-2）可保留引号里的原文。例外：property J-2“第八修正案的过度罚金条款”是 fines，不改；conlaw、criminal、civpro 的“罚金”指刑事或法定罚金，不在此列。contracts、property 术语表 Penalty 相应改，property 新增 Prepayment Penalty；标题 contracts H.10 同步。\n- reasonable suspicion：全书统一译作“合理嫌疑”。本文件 第 34 行“合理怀疑\" }”、第 1273 行“合理怀疑\" }”、第 107 行“或合理怀疑”、第 133 行“l\": \"合理怀疑”、第 139 行“*合理怀疑”、第 157 行“] | 合理怀疑”、第 157 行“：合理怀疑对”、第 158 行“合理怀疑）”、第 800 行“没有合理怀疑”、第 1071 行“没有合理怀疑”、第 1209 行“没有合理怀疑”、第 1258 行“没有合理怀疑” 等共 79 处。理由：采纳审稿人的意见。“合理怀疑”在中文刑事诉讼法里是证明标准（排除合理怀疑，reasonable doubt）的固有用语；criminal 里 Terry 拦停的 reasonable suspicion 也写“合理怀疑”，同一科一个词指两个标准，N-1、O-1 两种用法并存。suspicion 是对某人涉嫌犯罪的怀疑，译“合理嫌疑”，与“相当理由”“排除合理怀疑”三级分明。criminal G-1、G-2 里不带“排除”的“合理怀疑”（含 G-1 的小标题“#### 合理怀疑”，它单独占一行，没有列入查找串）以及 K-1、O-1、evidence F-3 里指拦停标准的几处改“合理嫌疑”；查找串是带前后文的片段，已逐一核对，只匹配 reasonable suspicion 义。不改的：“排除合理怀疑”和 N-1、F-1、F-2、I-1 等处指 reasonable doubt 的“合理怀疑”，civpro K-1“公正性可能受到合理怀疑”，torts B-1“合理怀疑对方偷窃”一类的动词用法。criminal 术语表相应改。\n- abandoned property：全书统一译作“抛弃物”。本文件 第 399 行“遗弃”、第 463 行“遗弃”、第 644 行“遗弃”、第 749 行“遗弃”、第 761 行“遗弃”、第 763 行“遗弃”、第 881 行“遗弃”、第 894 行“遗弃”、第 994 行“遗弃”、第 1257 行“遗弃”。理由：property 术语表 Abandonment“抛弃”，criminal C-1 作“抛弃物”；criminal G-1（第四修正案：对抛弃物没有合理隐私期待）13 处“遗弃”全部指这一含义，改“抛弃”“抛弃物”。“遗弃”在中文刑法里另指遗弃罪，更不宜用。"}, {"file": "G-1", "code": "", "topic": "术语与术语表不一致（检查工具发现）", "kind": "contradiction", "severity": "low", "lens": "terms", "detail": "检查工具发现本文件里下列“中文（English）”的中文与术语表或全科其他地方不一致。逐条判断：确实是同一概念的两种译法，就改成术语表的译名；只是句子里碰巧出现在括号前面的别的词，或者有意换一种说法解释这个术语，就不改，写明理由。\n- 第 139 行：“…合理怀疑（Reasonable Suspicion）”，术语表作“合理嫌疑”。原文：相当理由和**合理怀疑**（reasonable suspicion）都是客观标准，都要**综合全部情况**（totality of the circumstances）判断，区别\n- abandoned property：全科有几种译法（…抛弃物 / …遗弃的财物），本文件第 399 行作“…遗弃的财物”。请用 Grep 看全科的用法，定一个并在本文件统一；别的文件要改的写进 other_files。"}], "M-1": [{"file": "M-1", "code": "M.1(a)", "topic": "预审听证的审查标准写作「合理根据」，与全科「相当理由」不一致", "kind": "contradiction", "severity": "medium", "detail": "M.1(a) 讲危险附着之前的程序时，时间线图和正文共四处把预审听证的标准写作「合理根据」：「治安法官审查有无合理根据」（图）、「预审听证（preliminary hearing）。治安法官只审查有无合理根据，不认定罪责」、「治安法官认为没有合理根据，驳回指控」、「认为证据不足以证明合理根据」。预审听证审查的是 probable cause，全科统一译「相当理由」（术语表 Probable Cause → 相当理由；G.3 的 Gerstein 审查写「法官审查相当理由」；K.1 写「大陪审团只判断有没有相当理由提起指控」）。G.2 还专门用「合理根据」指《存储通信法》调取令的标准，并说明它「低于相当理由」。M-1 这四处应改为「相当理由」，否则读者会以为预审听证适用低于相当理由的标准。", "evidence": "grep「合理根据」：G-1 [G.2] 2 处（调取令的较低标准）、G-2 [G.14] 1 处（T.L.O. 的 reasonable grounds）、M-1 [M.1(a)] 4 处；grep「预审听证」全科 35 处，其余各处没有另立标准；glossary 第 288 行。", "lens": "consistency"}, {"file": "M-1", "code": "M.1(a)", "topic": "「对抗式司法程序」「证据的分量」两处译名与 J.1(c)、N.1(c) 不一致", "kind": "contradiction", "severity": "low", "detail": "(1) M.1(a) 末尾易错点写「第六修正案律师权自正式起诉等对抗式司法程序开始时附着（见 [[H.4]]）」，应为「对抗性司法程序」（J.1(c) 的加粗定义；I.1）。(2)「表：撤销定罪的理由与能否再审」有一行「裁决违背证据的分量 | ✓ | 法官作为“第十三名陪审员”……（*Tibbs v. Florida*）」。N.1(c) 把 weight of the evidence 加粗定为「**证明力**」，O.3 也写「违背证据的证明力而撤销定罪的，也可以再审（*Tibbs v. Florida*）」。此行应改为「裁决违背证据的证明力」。实体规则（Burks 不得再审；Tibbs、Lockhart 可以再审）在 M.1(a)、N.1(c)、O 章导言、O.3 四处一致。", "evidence": "grep「对抗式」：M-1 [M.1(a)] 1 处（L-1 另 1 处是「对抗式的听证」，属另一含义）；grep「证据的分量」M-1 1 处，「证明力」N-1 6 处、O-1 1 处，'weight of the evidence' N-1 2 处。用 casectx 对照了 Burks、Tibbs、Lockhart v. Nelson、Hudson v. Louisiana、Evans、Fong Foo、Martin Linen、Scott、Wilson 在 M-1、N-1、O-1 的描述。", "lens": "consistency"}, {"file": "M-1", "code": "", "topic": "全书术语译名统一（总编决定）", "kind": "contradiction", "severity": "medium", "lens": "terms", "detail": "全书七科的术语译名已经统一，下列术语在本文件里还有旧的译法，请改为统一的译名：指这一法律概念的地方都改（标题、规则框、正文、例题、图表、表格），第一次出现处写成“**译名**（English）”；作普通词语使用的不改；改后读一遍上下文，句子要通顺。术语表 content/glossary/criminal.tsv 已按决定更新，以它为准。\n- preliminary hearing (preliminary examination)：全书统一译作“预审听证”。本文件 第 614 行“e 预审”、第 620 行“e 预审”、第 620 行“预审中”。理由：采纳两位审稿人的意见。“预审”在中国刑事诉讼里指公安机关对犯罪嫌疑人的预审讯问，与法官主持的 preliminary hearing 不是一回事；criminal、conlaw 已有 42 处“预审听证”。evidence（37 处）、conlaw H-1 和 O-3、criminal M-1 里单用的“预审”改“预审听证”，加州的 preliminary examination 同此；evidence 术语表相应改。查找串是带前后文的片段，只匹配后面不跟“听证”的“预审”，civpro B-1“贷款预审申请表”不在其内。\n- jury trial：全书统一译作“陪审团审理”；jury trial，各科用“陪审团审理”；right to (a) jury trial / right to trial by jury，各科用“陪审权”。本文件 第 545 行“陪审团审判”、第 576 行“陪审团审判”、第 581 行“陪审团审判”、第 672 行“陪审团审判”、第 765 行“陪审团审判”、第 1149 行“陪审团审判”。理由：Bench Trial 既定为“法官审理”，jury trial 与之对称作“陪审团审理”（正文已有 90 处）；right to (a) jury trial 用 civpro 术语表的“陪审权”（正文 134 处）。所以“陪审团审判权”改“陪审权”，其余“陪审团审判”改“陪审团审理”。criminal 术语表 Jury Trial、Right to Trial by Jury 两行相应改，标题 L.1 同步。\n- penalty（合同法）：全书统一译作“惩罚性违约金”。本文件 第 1064 行“罚金”。理由：采纳审稿人的意见。“罚金”在中国法里是刑罚，用来译合同里不可执行的 penalty 会混淆；它相对于 liquidated damages“约定违约金”，指数额过高、意在惩罚的违约金，译“惩罚性违约金”。contracts 28 处、property C-2、H-2 的“罚金”改从之；property J-2、J-3 的 prepayment penalty 改“提前还款违约金”（简称处写“违约金”）。合同条款自己写明“罚金”字样的例题（contracts H-2）可保留引号里的原文。例外：property J-2“第八修正案的过度罚金条款”是 fines，不改；conlaw、criminal、civpro 的“罚金”指刑事或法定罚金，不在此列。contracts、property 术语表 Penalty 相应改，property 新增 Prepayment Penalty；标题 contracts H.10 同步。\n- retrial：全书统一译作“重新审判”。本文件 第 710 行“名再审”、第 832 行“名再审”、第 859 行“名再审”、第 944 行“名再审”、第 35 行“以再审”、第 69 行“以再审”、第 113 行“以再审”、第 151 行“以再审”、第 545 行“以再审”、第 646 行“以再审”、第 653 行“以再审”、第 660 行“以再审” 等共 117 处。理由：采纳审稿人的意见。“再审”在中国法里专指对生效裁判的审判监督程序，criminal M-1 的中国法对照正是在这个意义上用它；美国法的 retrial 是审判无效或者定罪被撤销之后重新开庭，译“重新审判”（正文已有 34 处，图表等处可简作“重审”）。criminal 里指 retrial 的“再审”（主要在 M-1，约 140 处，如“可以再审”“不得再审”“能否再审”）改“重新审判”，标题 M.1(a) 同步；查找串是带前后文的片段，只匹配这一含义。不改的：M-1、N-1 中国法对照里的“再审”，以及“不再审理”这类普通用语；其他各科的“再审”多是“不再审查”“再审理一次”或中国法的再审，不在此列。criminal 术语表新增 Retrial。\n- civil commitment：全书统一译作“民事收治”。本文件 第 183 行“民事收容”。理由：采纳审稿人的意见。civil commitment 是把精神病人或有性侵危险的人送入医疗机构，“收容”使人想到中国已经废止的收容制度，conlaw J-1 的“民事收治”更贴切；两种写法各约 10 处，统一为“民事收治”。“强制收治”是对措施的描述，可以保留。\n- venue：全书统一译作“地区管辖”。本文件 第 844 行“审判地”。理由：采纳审稿人的意见。civpro 以“地区管辖”译 venue（地区不当、地区移转，正文约 200 处），其他科还有 17 处“审判地”“审判地点”：conlaw M-1“审判地不当”改“地区不当”；civpro O-1、T-1、conlaw O-3、P-1、M-1、criminal L-1“变更/改变审判地点”改“地区移转”（必要时补一句“把案件移到别的地区审理”）；criminal A-2、M-1 和 conlaw H-1 的“审判地（点）”改“地区管辖”。"}, {"file": "M-1", "code": "", "topic": "术语与术语表不一致（检查工具发现）", "kind": "contradiction", "severity": "low", "lens": "terms", "detail": "检查工具发现本文件里下列“中文（English）”的中文与术语表或全科其他地方不一致。逐条判断：确实是同一概念的两种译法，就改成术语表的译名；只是句子里碰巧出现在括号前面的别的词，或者有意换一种说法解释这个术语，就不改，写明理由。\n- 第 576 行：“…陪审团审判（Jury Trial）”，术语表作“陪审团审理”。原文：| 陪审团审判（jury trial） | 陪审团选定并宣誓时 | *Crist v. Bretz*：这一时点是宪法标准，州不得推迟到首名证人宣誓时 |\n- indictment：全科有几种译法（…大陪审团起诉 / …陪审团起诉书），本文件第 458 行作“…出大陪审团起诉书”。请用 Grep 看全科的用法，定一个并在本文件统一；别的文件要改的写进 other_files。"}], "K-1": [{"file": "K-1", "code": "", "topic": "全书术语译名统一（总编决定）", "kind": "contradiction", "severity": "medium", "lens": "terms", "detail": "全书七科的术语译名已经统一，下列术语在本文件里还有旧的译法，请改为统一的译名：指这一法律概念的地方都改（标题、规则框、正文、例题、图表、表格），第一次出现处写成“**译名**（English）”；作普通词语使用的不改；改后读一遍上下文，句子要通顺。术语表 content/glossary/criminal.tsv 已按决定更新，以它为准。\n- recklessness / recklessly：全书统一译作“鲁莽”。本文件 第 89 行“轻率”、第 390 行“轻率”、第 695 行“轻率”、第 717 行“轻率”、第 774 行“轻率”。理由：既定译名。criminal 正文里的“轻率”经逐章抽查都是 reckless 义（包括 Franks 案的“轻率地不顾真相”），统一改“鲁莽”；术语表 Recklessly、Reckless Crime 两行相应改。只在 criminal 里查找：civpro 的“轻率”是 frivolous，torts C-4“轻率、鲁莽的程度”是普通用语，都不改。\n- subpoena（conlaw 正文）：全书统一译作“传唤令”。本文件 第 123 行“传票”。理由：civpro、evidence 术语表以“传唤令”译 subpoena，“传票”留给 summons。conlaw 正文 70 余处“传票”除一处外都指 subpoena（国会调查、大陪审团、州检察长的 subpoena），改“传唤令”，subpoena duces tecum 作“文件传唤令”。例外：M-1“收到传票后没有出庭”指 summons，不改。\n- reasonable suspicion：全书统一译作“合理嫌疑”。本文件 第 640 行“没有合理怀疑”、第 727 行“的合理怀疑”、第 638 行“成合理怀疑”、第 640 行“有合理怀疑，”、第 640 行“合理怀疑判”。理由：采纳审稿人的意见。“合理怀疑”在中文刑事诉讼法里是证明标准（排除合理怀疑，reasonable doubt）的固有用语；criminal 里 Terry 拦停的 reasonable suspicion 也写“合理怀疑”，同一科一个词指两个标准，N-1、O-1 两种用法并存。suspicion 是对某人涉嫌犯罪的怀疑，译“合理嫌疑”，与“相当理由”“排除合理怀疑”三级分明。criminal G-1、G-2 里不带“排除”的“合理怀疑”（含 G-1 的小标题“#### 合理怀疑”，它单独占一行，没有列入查找串）以及 K-1、O-1、evidence F-3 里指拦停标准的几处改“合理嫌疑”；查找串是带前后文的片段，已逐一核对，只匹配 reasonable suspicion 义。不改的：“排除合理怀疑”和 N-1、F-1、F-2、I-1 等处指 reasonable doubt 的“合理怀疑”，civpro K-1“公正性可能受到合理怀疑”，torts B-1“合理怀疑对方偷窃”一类的动词用法。criminal 术语表相应改。"}, {"file": "K-1", "code": "", "topic": "术语与术语表不一致（检查工具发现）", "kind": "contradiction", "severity": "low", "lens": "terms", "detail": "检查工具发现本文件里下列“中文（English）”的中文与术语表或全科其他地方不一致。逐条判断：确实是同一概念的两种译法，就改成术语表的译名；只是句子里碰巧出现在括号前面的别的词，或者有意换一种说法解释这个术语，就不改，写明理由。\n- deterrence：全科有几种译法（…威慑 / …遏制），本文件第 70 行作“…遏制”。请用 Grep 看全科的用法，定一个并在本文件统一；别的文件要改的写进 other_files。"}]}
const ADDING = [] // every gap of the subject being filled in this round: [{ file, code, topic }]
const detail = false
const S = cfg.subject
const NAME = cfg.subjectName
const files = cfg.files
const fileList = files.map((f) => `content/${S}/${f.name}.md（${f.codes.length ? f.codes[0] + (f.codes.length > 1 ? ' 至 ' + f.codes[f.codes.length - 1] : '') : '章首'}）`).join('\n')
const ovFile = `content/${S}/0-1.md`
const ovCheck = `node tools/check.mjs ${ovFile}`
const common = `工作目录：${ROOT}
这是一本写给中文读者的加州律师考试（California Bar Exam）教材中的「${NAME}」一科，读者把它当唯一的教材。全科各章的源文件：
${fileList}
全科内容的提要（每个文件的标题、规则框、例题和易错点的标题、图表标题）：content/_source/${S}/digest.txt —— 先读它，再按需要用 Grep 和 Read 查看具体文件。
章节编号总表：content/outline/${S}.txt
加州考试官方范围提纲（California Bar Examination Content Map）：content/scope/${S}.txt`


const FILL_SCHEMA = {
  type: 'object',
  properties: {
    check_passed: { type: 'boolean' },
    applied: { type: 'array', items: { type: 'object', properties: { topic: { type: 'string' }, what: { type: 'string' } }, required: ['topic', 'what'] } },
    rejected: { type: 'array', items: { type: 'object', properties: { topic: { type: 'string' }, reason: { type: 'string' } }, required: ['topic', 'reason'] } },
    other_files: { type: 'array', description: '别的文件应当相应修改的地方', items: { type: 'object', properties: { file: { type: 'string', description: '文件名，如 C-2' }, change: { type: 'string', description: '应当怎么改，写明位置、原文和改后的说法' } }, required: ['file', 'change'] } },
    open_questions: { type: 'array', items: { type: 'string' } },
  },
  required: ['check_passed', 'applied', 'rejected'],
}
const RECHECK_SCHEMA = {
  type: 'object',
  properties: {
    check_passed: { type: 'boolean' },
    problems_fixed: { type: 'array', items: { type: 'string' } },
    open_questions: { type: 'array', items: { type: 'string' } },
  },
  required: ['check_passed', 'problems_fixed'],
}

const OV_SCHEMA = { type: 'object', properties: { chars: { type: 'number' }, diagrams: { type: 'number' }, check_passed: { type: 'boolean' }, notes: { type: 'array', items: { type: 'string' } } }, required: ['check_passed'] }
const OVR_SCHEMA = {
  type: 'object',
  properties: { issues: { type: 'array', items: { type: 'object', properties: { quote: { type: 'string' }, problem: { type: 'string' }, fix: { type: 'string' }, kind: { type: 'string', enum: ['law', 'coverage', 'style', 'diagram'] } }, required: ['problem', 'fix'] } } },
  required: ['issues'],
}

const NET = `联网只能访问 www.law.cornell.edu（用 WebFetch 或 curl -s）：联邦规则 /rules/fre/rule_803 、/rules/frcp/rule_12 、/rules/frcrmp/rule_11 ，法典 /uscode/text/28/1332 ，UCC /ucc/2/2-207 ，宪法注释 /constitution-conan/ ，最高法院判决 /supremecourt/text/304/64（卷号/页码），术语条目 /wex/hearsay 。其他网站在这个环境里都打不开，不要尝试。加州法条（CCP、CEC、Civ. Code 等）打不开原文：可以用 WebSearch 检索，它只返回检索结果的摘要，用来核对条文的现行内容和近年的修正（今天是 2027 年 1 月，注意 2025、2026 年通过、2026 年或 2027 年 1 月 1 日生效的修正）。检索摘要只作线索：有两个以上可靠来源（法院、州律师协会、法律出版机构）互相印证的才据以修改正文；只有一个来源、来源之间说法不一或者看不出生效日期的，正文按可靠的通说写，并把疑点写进报告的未决问题。`

const FIGS = '/tmp/claude-0/s/947319725202/scratchpad/figs'
const head = (u) => {
  const file = u.file || `content/${u.subject}/${u.name}.md`
  const backup = u.backup || `content/_source/${u.subject}/${u.name}.pre-en.md`
  const overview = !u.codes.length && u.chapter === '0'
  const check = `node tools/check.mjs ${file}` + (u.codes.length ? ` --codes "${u.codes.join(',')}"` : '') + ' --english'
  const diff = `node content/_source/_scripts/zhdiff.mjs ${backup} ${file}`
  const figs = `node tools/figshots.mjs ${u.subject} ${u.name} --out ${FIGS}/${u.subject}/${u.name}`
  const what = overview ? `《${u.subjectName}》的科目导读` : `《${u.subjectName}》第 ${u.code} 章「${u.title}」（${u.en}）的第 ${u.part} 部分（共 ${u.parts} 部分），包含编号 ${u.codes.join('、') || '（本章不分节）'}`
  return { file, backup, overview, check, diff, what, figs }
}

const INTRO = `这是一本中文的加州律师考试（California Bar Exam）七科笔记，读者是以中文为母语的考生。笔记用中文讲解，但考试用英文出题、用英文作答，所以每一条规则都要在讲解它的地方同时给出英文：读者要认得选择题里的英文术语和说法，论述题里要能直接写出英文的规则表述。

工作目录：${ROOT}（下面的路径都相对于它）
英文写在哪里、写多少、怎么写，由 content/ENGLISH.md 规定；样章是 content/exemplar-en.md（对照 content/exemplar.md 可以看出加了什么）。文件格式见 content/AUTHORING.md，其中与 ENGLISH.md 不一致的地方以 ENGLISH.md 为准。`

const enrichPrompt = (u) => {
  const h = head(u)
  return `${INTRO}

你的任务：给 ${h.file} 补上英文。这个文件是${h.what}。中文内容已经过多轮审校，是定稿；你只加英文，不改写中文。

先做这几件事：
1. 通读 content/ENGLISH.md 和 content/exemplar-en.md，再看 content/AUTHORING.md 里关于文件格式和图表长度限制的部分。
2. 备份：如果 ${h.backup} 还不存在，运行 mkdir -p 建好目录后 cp ${h.file} ${h.backup}；已经存在就不要覆盖。
3. 通读 ${h.file} 全文和术语表 content/glossary/${u.subject}.tsv。

然后按 ENGLISH.md 第一部分，从文件开头到结尾，把七个位置的英文全部补上：
(1) 每个 #### 小标题加英文名（“#### 中文 | English Name”）。
(2) 每个 ## 和 ### 标题后面的 :::rule：已有的，逐条核对英文是否准确、要件是否齐全，不够好的重写；### 后面还没有规则框的，补一个（用一两句中文概括这个小节的规则，再写英文规则）。${h.overview ? '科目导读不分节，没有规则框，这一项跳过。' : ''}
(3) 正文：每讲完一个要件、定义、判断标准、例外、限制、举证责任、法律效果或救济，在那段中文或那个列表后面加一行 “> ” 开头的英文规则句。这是最主要的工作，平均每个 #### 小标题下面一到三条，以样章的密度为准，不要只做到检查脚本的最低数量。
(4) 术语：每个 ## 节里第一次出现的术语、判断标准、证明标准、法条用语，都写成“中文（English）”。${h.overview ? '科目导读按每个 #### 小标题为单位处理。' : ''}
(5) 图：表示法律概念的节点补英文术语，注意长度限制。
(6) 表格：表头、行名和单元格里的法律概念补英文。
(7) 提示框：每个 :::trap 写出错误选项常见的英文说法，并以一行 “> ” 正确规则结尾；每个 :::ca 以一行 “> ” 加州规则结尾；:::example 的关键事实和术语按 ENGLISH.md 的要求标英文（例题里不写 “> ” 行）。

要求：
- 只加不减。中文里的每一条规则、例外、数字、判例、例题、易错点、加州规定、图和表都原样保留，不要删改、合并、缩写或改写中文句子，也不要调整内容的顺序。允许的改动只有：在中文里插入“（English）”；为了给图表腾出地方而精简图表里的说明文字；改正你确认的错误（中英文一起改，并在报告里逐条列出）。
- 英文必须准确，并且是英美法里通行的说法，达到可以直接写进论述题答卷的水平（见 ENGLISH.md 第二部分）。每句英文都要和它对应的中文说同一件事，条件和例外一个不多、一个不少。不要按中文语序硬译。
- 拿不准的规则表述、法条用语和数字，先核对再写。${NET} 加引号的条文必须与原文一字不差；没有核对过的，用自己的话转述，不加引号。
- 文件很长，按 ## 节（科目导读按 #### 小标题）一节一节地做，做完一节再做下一节，直到文件末尾。最后几节要和前几节一样仔细，不能越到后面越稀。
- 只修改 ${h.file} 这一个文件（以及建立备份）。不要运行 tools/build.mjs。

全部做完后：
1. 运行：${h.check}
   把“错误”全部改正；“提示”逐条看，应当补英文的都补上。
2. 运行：${h.diff}
   它会列出改之前的中文里现在找不到原样文字的地方。逐条确认：除了图表说明的精简和你改正的错误，其他都按备份恢复原文。
3. 把文件里所有的英文从头到尾再读一遍，对照上下文的中文，改掉不准确、不自然或者与中文不一致的句子。

最后按要求的结构回复：加了多少条英文规则句、补了几个规则框；你改正的中文错误（逐条写明原文、改后和理由）；精简过说明文字的图表；仍然没有把握、需要复核的英文表述。`
}

const lawPrompt = (u) => {
  const h = head(u)
  return `${INTRO}

你是英美法教授，也做过 bar exam 的阅卷人。${h.file}（${h.what}）刚由一位编辑补上了英文。你的任务是审查这个文件里的全部英文，找出错误。只报告，不要修改任何文件。

先读 content/ENGLISH.md，再通读 ${h.file}。

假定其中有错误，逐句审查文件里的每一处英文：规则框里的 “> ” 行，正文里的 “> ” 行，易错点、加州框和注里的 “> ” 行，#### 小标题的英文名，括号里的英文术语和短语，图和表里的英文。对每一句问：
1. 法律上对不对。要件是否齐全；说的是多数规则还是少数规则，是否点明；是不是现行法（联邦规则近年的修订）；数字、期限、票数、金额、主体、举证责任的分配是否正确；规则的范围有没有说得过宽或过窄。
2. 与它对应的中文是不是说同一件事。英文多出了条件、漏掉了条件或例外、把“可以”写成了“必须”，都算错。
3. 术语是不是通行的 term of art，与 content/glossary/${u.subject}.tsv 是否一致；同一概念在文件里的英文前后是否一致。
4. 加引号的条文和判例用语是否与原文一字不差。
5. 英文本身是否正确、自然，可以直接写进答卷：语法、冠词、时态、搭配；有没有按中文语序硬译的句子。

拿不准的一律核对原始资料，不要凭印象判断。${NET}

另外报告这两类问题：
- 审查中发现的中文法律错误（kind 写 zh-error）。
- 明显应当有英文规则句而没有的地方：一个要件、例外或判断标准用中文讲完了，后面没有 “> ” 行（kind 写 missing）。

每条意见写明：行号；kind（wrong-law 法律错误 / mismatch 与中文不一致 / term 术语 / quote 引文 / language 英文表达 / missing 缺英文 / zh-error 中文错误）；原文（照录有问题的那句英文或中文）；问题是什么，依据是什么；改成什么（给出可以直接替换的完整句子）；严重程度（high：法律错误或与中文矛盾；medium：不完整、不精确、术语不当；low：表达可以更好）。
没有问题的句子不要报告，不要为了凑数而提意见；但真有问题的一条都不要放过，文件后半部分要和前半部分审得一样细。`
}

const integrityPrompt = (u) => {
  const h = head(u)
  return `${INTRO}

你是这本书的责任编辑。${h.file}（${h.what}）刚由一位编辑补上了英文，改之前的版本保存在 ${h.backup}。你的任务有两项：确认原有的中文内容没有被删改；确认英文按 ENGLISH.md 规定的位置和分量补全了。只报告，不要修改任何文件。

步骤：
1. 读 content/ENGLISH.md 和 content/exemplar-en.md。
2. 运行：${h.diff}
   对它列出的每一处，打开两个版本对照，作出判断：为了放英文而精简了图表说明、或者改正了错误，属于可以接受（但要看改得对不对）；规则、例外、数字、例题的事实或分析、易错点、加州规定被删掉、缩写或改变了意思，属于内容丢失（kind 写 lost 或 altered，fix 里给出应当恢复的原文）。数量变化（图、表、例题、提示框的个数）也要逐项解释。
3. 运行：${h.check}
   错误逐条报告（kind 写 check）；提示逐条判断，有道理的也报告。
4. 通读改之后的文件，按 ENGLISH.md 第一部分的七个位置逐项检查有没有遗漏（kind 写 missing-english），具体到行号和应当补什么：
   - #### 小标题的英文名是否是通行的叫法；
   - 每个 ## 和 ### 是否有带英文的规则框；
   - 每个要件、定义、判断标准、例外、限制、举证责任、效果或救济的中文讲解后面，是否有一行英文规则句；
   - 每个 ## 节里术语、判断标准、证明标准、法条用语第一次出现时是否有英文；
   - 图里表示法律概念的节点、表格的表头和行名是否有英文；
   - 每个易错点是否有英文说法和 “> ” 行，每个加州框是否有 “> ” 行，例题的关键事实是否标了英文。
5. 版式（kind 写 placement 或 figure）：英文行是否紧跟它对应的中文、放在例题之前；有没有连着两条英文行、直接放在标题下面的英文行、与规则框完全重复的英文行、没有内容的空话；图加了英文之后节点是否仍然是短语而不是句子；表格是否因为加英文而过宽；全文加粗是否超过一成。
6. 分量：与样章相比是否明显偏少，文件后半部分是否比前半部分稀。偏少的节逐一点名。

每条意见写明：行号；kind；原文（照录相关的文字）；问题；怎么改（给出可以直接采用的文字）；严重程度（high：内容丢失、检查报错；medium：应有的英文没有；low：版式和措辞）。没有问题就返回空的列表，不要凑数。`
}

const figurePrompt = (u) => {
  const h = head(u)
  return `${INTRO}

你是这本书的图表编辑，负责“看图”。${h.file}（${h.what}）的图和表已经定稿并补上了英文，但此前的审稿人看的都是源文件里的 JSON，没有人看过它们在页面上实际的样子。读者对这本书的要求是图多、图清楚。你的任务是把这个文件的每一张图、每一张表在电脑和手机上的实际效果都看一遍，找出看不清、看不懂、不好看的地方。只报告，不要修改任何文件。

步骤：
1. 读 content/AUTHORING.md 第四节“图表”（九种图各自的用途、节点文字的长度限制、颜色的含义），以及 content/ENGLISH.md 里关于图和表的部分。通读 ${h.file}，了解每张图在讲什么。
2. 运行：${h.figs}
   它把这个文件的每一张图表按读者看到的样子截图（NN-desk.png 是电脑上的样子，NN-phone.png 是手机上的样子，NN 是这张图表在文件里的先后次序），并列出量得出来的问题（⚠ 行）。
3. 用 Read 逐张打开截图。图：电脑和手机两张都要看，一张都不要跳过。表格：电脑版都看，手机版看有 ⚠ 的。每看一张，对照源文件里这张图的 JSON 和它前后的正文。
4. 每张图回答这几个问题：
   - 看得清吗。有没有文字被截断、伸出框外、互相重叠；有没有一个框里挤了太多字、折成四五行，或者框太窄、一行只放得下两三个字；中英文挤在一起是否难读；⚠ 行指出的问题是否属实。
   - 一眼看得出结构吗。读者不读正文，能不能在几秒钟内看出这张图要说的关系（先后、并列、层级、对比、因果、权衡）；箭头和连线的方向、标签的位置对不对；读的顺序是否自然。
   - 图的类型合适吗。例如并列的比较画成了流程，先后的步骤画成了并列的栏，其实是一张表的内容画成了图。
   - 颜色有没有含义。颜色的用法以 AUTHORING.md 为准；同一张图里同一种颜色只表示一种意思，没有含义的颜色去掉。
   - 比例是否难看。大片空白；一列特别长而别的很短；图太高（电脑上超过一屏半）；节点数太多，应当拆成两张。
   - 手机上好不好用。除人物关系图（relation，设计上允许左右滑动）以外，是否需要横向滚动；各栏竖排之后顺序是否还说得通；是否高得要翻好几屏。
   - 与正文和规则框是否一致：数字、要件的个数和顺序、结论、英文术语。
   - 标题是否说清了这张图讲的是什么。
5. 表格：各列的宽度是否失衡，有没有一列被挤成每行两三个字；手机上是否需要横向滚动（四列以上才可以接受）；表头是否过长。
6. 全部看完以后再想一遍：有没有哪一节（##）的规则结构明显适合画图、现在却只有文字或者只有一张表；有没有两张图说的是同一件事；有没有一张图塞进了两个结构、应当拆开。需要新增的图也作为一条意见报告，fix 里写明放在哪里、用哪种类型、画什么。

每条意见写明：line（这张图的 \`\`\`diagram 或这张表在源文件里的行号）；kind 写 figure；text（图号和标题，例如“图 C-4 Palsgraf 案的三方”）；problem（看到了什么问题，是电脑上还是手机上）；fix（具体怎么改：哪个节点的文字改成什么，换成哪种图、JSON 怎么写，拆成哪两张）；severity（high：读不懂、文字被截断或重叠、与正文矛盾；medium：结构不清、太挤、手机上不好用；low：可以更好看）。
改法必须遵守“只加不减”：不能为了好看删掉图里的法律内容，放不下的内容改写得更短，或者移到图注和正文。没有问题的图不要报告，不要为了凑数而提意见；summary 里写明一共看了几张图、几张表。`
}

const fixPrompt = (u, findings, enrich) => {
  const h = head(u)
  return `${INTRO}

${h.file}（${h.what}）补完英文以后，由三位审稿人分别作了独立审查：一位审英文的法律准确性（from 为 law），一位核对原有内容有没有丢失、英文有没有补全（from 为 integrity），一位图表编辑看了每张图表在电脑和手机上的截图（from 为 figure）。改之前的版本保存在 ${h.backup}。你的任务是逐条处理他们的意见，直接修改 ${h.file}。

先读 content/ENGLISH.md，再通读 ${h.file}，然后处理下面的每一条意见：
- 先核实意见本身对不对。涉及法律对错的，自己判断并在必要时核对原始资料，不要照单全收。${NET}
- 意见成立的，按它的建议改；你有更准确、更自然的改法就用你的。意见不成立的不改，在报告里写明理由。
- lost / altered：对照备份把原文恢复回来（保留已经加上的英文）。
- missing / missing-english：按 ENGLISH.md 补上英文，质量要求与别处相同。
- zh-error：确认之后中英文一起改。
- 同一个问题在文件里别处也存在的，一并改掉。
- figure：按意见修改图的 JSON 或表格（格式和长度限制见 content/AUTHORING.md 第四节）。图里的法律内容不能因此减少：放不下的改写得更短，或者移到图注和正文。改完一批以后运行：${h.figs}
  然后用 Read 打开改过的图的截图（NN-desk.png 和 NN-phone.png，NN 是这张图表在文件里的先后次序），确认问题已经解决、没有引出新的问题；不满意就再改。
- term：术语表（content/glossary/${u.subject}.tsv）里的英文本身不通行或者有误的，正文改用通行的说法，全文统一，并把应当修改的术语表条目写进报告的 glossary 一栏。不要自己修改术语表文件，它由统稿人统一修改。
- 只加不减的原则不变：不要删改其他中文内容。只修改 ${h.file} 这一个文件，不要运行 tools/build.mjs。

改完以后：
1. 运行：${h.check}　直到没有错误。
2. 运行：${h.diff}　确认列出的每一处都是有意的改动。

补英文的编辑自己报告的疑点（供参考，也一并核实处理）：
${JSON.stringify({ unsure: enrich?.unsure || [], corrections: enrich?.corrections || [] }, null, 1)}

审稿意见：
${JSON.stringify(findings, null, 1)}

最后按要求的结构回复：每条意见的处理结果（采纳 / 部分采纳 / 不采纳及理由）；另外改正的问题；应当修改的术语表条目；仍然拿不准的地方。`
}

const verifyPrompt = (u, findings, fix, reviewMissing) => {
  const h = head(u)
  const high = findings.filter((f) => f.severity !== 'low')
  return `${INTRO}

你负责 ${h.file}（${h.what}）补英文之后的最后一道检查。这个文件已经由一位编辑补上英文，经三位审稿人审查（英文的法律准确性、内容完整性、图表的实际显示效果），并由另一位编辑按审稿意见修改。改之前的版本保存在 ${h.backup}。发现问题直接改正。${reviewMissing ? `\n注意：${reviewMissing}，所以这一道检查要格外仔细，把缺掉的那一部分审查也补上。` : ''}

1. 先读 content/ENGLISH.md，再通读 ${h.file}。
2. 独立地把文件里的每一句英文再审一遍，不要因为前面有人审过就放松：规则框里的英文、正文和提示框里的 “> ” 行、#### 英文名、括号里的术语、图表里的英文。对照中文逐句看：法律上是否准确（要件、例外、数字、主体、多数规则与少数规则）；是否与中文说同一件事；术语是否通行、前后一致；引文是否与原文一致；英文是否自然。假定还有错误没有被发现。拿不准的核对原始资料。${NET}
3. 确认下面这些审稿意见确实已经在文件里落实；修改者不采纳的，判断他的理由是否成立，不成立就由你来改。
4. 运行：${h.check}　必须没有错误。
5. 运行：${h.diff}　列出的每一处都必须是图表说明的精简或者对错误的改正；其他的按备份恢复原文。
6. 你发现的问题直接在 ${h.file} 里改正（只改这一个文件，不运行 tools/build.mjs）。中文内容只加不减。确实无法判断的法律问题，列入未决问题，不要猜。
7. 图表。运行：${h.figs}
   它给每张图表截图并列出量得出来的问题（⚠ 行）。除了人物关系图（relation）在手机上需要左右滑动、章首的结构图较高以外，⚠ 行指出的问题都应当已经解决；仍然存在的，用 Read 打开截图判断，属实就改。下面 from 为 figure 的意见涉及的每一张图，以及 check 提示过的图，都用 Read 打开电脑和手机两张截图看一遍：文字有没有被截断、重叠或挤成一团，结构是否一目了然，是否与正文一致。改过图以后重新运行上面的命令再看。
8. 正文的英文术语与术语表（content/glossary/${u.subject}.tsv）不一致的：术语表对，就把正文改成术语表的说法；术语表的英文不通行或者有误，正文保留通行的说法，并把应当修改的术语表条目写进报告的 glossary 一栏。不要自己修改术语表文件。

此前的审稿意见（high 和 medium）：
${JSON.stringify(high, null, 1)}

修改者的处理报告：
${JSON.stringify(fix || { note: '审稿人没有提出意见，文件未经修改' }, null, 1)}

最后按要求的结构回复：你改正的问题（逐条写明行号、原文、改后、理由）；应当修改的术语表条目；未决问题；两个检查命令的最终结果；结论（ok：可以定稿；needs-work：还有你没能解决的问题，写明是什么）。`
}

const ENRICH_SCHEMA = {
  type: 'object',
  properties: {
    enLines: { type: 'number', description: '规则框之外的英文规则句条数（检查脚本报告的“正文和提示框”数字）' },
    ruleBoxesAdded: { type: 'number' },
    enShare: { type: 'string', description: '检查脚本报告的英文字母占比' },
    checkPassed: { type: 'boolean', description: '带 --english 的检查是否没有错误' },
    corrections: { type: 'array', items: { type: 'object', properties: { where: { type: 'string' }, before: { type: 'string' }, after: { type: 'string' }, reason: { type: 'string' } }, required: ['where', 'before', 'after', 'reason'] } },
    trimmed: { type: 'array', items: { type: 'string' }, description: '为放英文而精简过说明文字的图表' },
    unsure: { type: 'array', items: { type: 'string' }, description: '没有把握、需要复核的英文表述' },
    notes: { type: 'string' },
  },
  required: ['enLines', 'checkPassed', 'corrections', 'unsure'],
}
const FINDINGS_SCHEMA = {
  type: 'object',
  properties: {
    findings: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          line: { type: 'number' },
          kind: { type: 'string' },
          text: { type: 'string', description: '有问题的原文' },
          problem: { type: 'string' },
          fix: { type: 'string', description: '可以直接采用的改法' },
          severity: { type: 'string', enum: ['high', 'medium', 'low'] },
        },
        required: ['line', 'kind', 'text', 'problem', 'fix', 'severity'],
      },
    },
    summary: { type: 'string' },
  },
  required: ['findings', 'summary'],
}
const FIX_SCHEMA = {
  type: 'object',
  properties: {
    handled: { type: 'array', items: { type: 'object', properties: { line: { type: 'number' }, result: { type: 'string', enum: ['采纳', '部分采纳', '不采纳'] }, note: { type: 'string' } }, required: ['line', 'result'] } },
    extra: { type: 'array', items: { type: 'string' }, description: '另外改正的问题' },
    unsure: { type: 'array', items: { type: 'string' } },
    glossary: { type: 'array', description: '应当修改的术语表条目', items: { type: 'object', properties: { zh: { type: 'string', description: '术语表里的中文' }, old: { type: 'string', description: '术语表现在的英文' }, en: { type: 'string', description: '应当改成的英文' }, reason: { type: 'string' } }, required: ['zh', 'en', 'reason'] } },
    checkPassed: { type: 'boolean' },
  },
  required: ['handled', 'checkPassed'],
}
const VERIFY_SCHEMA = {
  type: 'object',
  properties: {
    fixed: { type: 'array', items: { type: 'object', properties: { line: { type: 'number' }, before: { type: 'string' }, after: { type: 'string' }, reason: { type: 'string' } }, required: ['before', 'after', 'reason'] } },
    openQuestions: { type: 'array', items: { type: 'string' } },
    glossary: { type: 'array', description: '应当修改的术语表条目', items: { type: 'object', properties: { zh: { type: 'string', description: '术语表里的中文' }, old: { type: 'string', description: '术语表现在的英文' }, en: { type: 'string', description: '应当改成的英文' }, reason: { type: 'string' } }, required: ['zh', 'en', 'reason'] } },
    checkPassed: { type: 'boolean' },
    diffClean: { type: 'boolean', description: 'zhdiff 列出的每一处是否都是有意的改动' },
    verdict: { type: 'string', enum: ['ok', 'needs-work'] },
    notes: { type: 'string' },
  },
  required: ['fixed', 'openQuestions', 'checkPassed', 'verdict'],
}

const id = (u) => `${u.subject}/${u.name}`
log(`${units.length} 个单元：${units.map(id).join(' ')}`)

const results = await pipeline(
  units,
  // 1. Fill the gaps found by the subject audit (or write the subject overview).
  async (f) => {
    if (f.overview) {
      const w = await agent(`你要为一本中文的加州律师考试教材写「${NAME}」一科的科目导读。全科各章已经写完，导读放在全科最前面，帮读者在读各章之前看清全科的结构。

${common}
旧笔记的科目导读（改写的对象，其中的内容都要保留）：content/_source/${S}/0-1.old.txt
编写规范：content/AUTHORING.md（全部读完，尤其是第一节“文风”、第四节“图表”和第五节“科目导读”）；行文样例：content/exemplar.md

输出文件：${ovFile}
文件头：subject: ${S} / chapter: 0 / part: 1
标题：# 导 科目导读 | Overview，后面是 :::intro，正文只用 #### 小标题，不分节，不写 ## 和 ###。

内容：
- 本科目在考试中的位置：MBE 的题量和各部分的比重，加州论述题怎么考这一科，是否要求加州法（见官方范围提纲）。
- 全科的章节结构：一张概括全科结构的图，再用几段话说明各章讲什么、彼此是什么关系、按什么顺序读。提到各章时用 [[A]] 这样的交叉引用。
- 通用的分析顺序：遇到这一科的题目，先判断什么、再判断什么（画成流程图）。
- 贯穿全科的基本概念、审查标准或区分（适合比较的画成图或表）。
- 旧导读里的其他内容（例如学习方法、与中国法的总体对照）保留并改写。
${ADDING.length ? `另外几位编辑此刻正在往各章补写下面这些内容，写导读时当作各章已经有了（涉及全科结构的要提到）：\n${ADDING.map((g) => `- ${g.file}${g.code ? '（' + g.code + '）' : ''}：${g.topic}`).join('\n')}\n` : ''}图要多，至少四张。写完后在 ${ROOT} 下运行：${ovCheck}
把错误全部改正，再通读一遍。只写这一个文件，不要运行 tools/build.mjs。${NET}`, { label: `overview ${S}`, phase: 'Overview', schema: OV_SCHEMA })
      if (!w) throw new Error(`overview failed: ${S}`)
      return { overview: { write: w } }
    }
    if (!GAPS[f.name]?.length) return { fill: null }
    const byFile = new Map(Object.entries(GAPS))
    const check = `node tools/check.mjs content/${S}/${f.name}.md` + (f.codes.length ? ` --codes "${f.codes.join(',')}"` : '')
    const r = await agent(`你是一本中文的加州律师考试教材「${NAME}」的定稿编辑。全科审查对文件 content/${S}/${f.name}.md 提出了下面的意见（来自四位审稿人：官方范围、MBE 大纲、加州论述题、全科一致性）。请逐条处理。

工作目录：${ROOT}
先读 content/AUTHORING.md（编写规范）和这个文件；全科提要在 content/_source/${S}/digest.txt，章节编号在 content/outline/${S}.txt，术语译名在 content/glossary/${S}.tsv。

意见（JSON）：
${JSON.stringify(byFile.get(f.name))}

处理规则：
- 每一条先核实：这项内容是否确实缺失或有误（先在本文件里找，再用 Grep 在 content/${S}/ 全科里找；如果别的章节已经讲清楚，本文件只需加一句交叉引用 [[编号]]，不要重复展开）；审稿人给出的规则是否正确。${NET}
- 确实缺失的：按规范的写法补进最合适的位置（正文、列表、表格、易错点、加州框或例题；规则结构适合画图的加一张图）。补写的内容要完整准确：规则、要件、主要例外。全书正在压缩篇幅，补写必须精炼：一条规则只在一处讲清楚，不在正文、图、例题、易错点里各说一遍；例题只在不举例就难以理解时配一个，事实和分析各不超过三句；不写沿革、学说争论和背景介绍；易错点只写确有陷阱的。
${f.next ? `- 缺的是一个完整的主题、现有各节都放不进去时，可以在本文件末尾新增一节，编号用 ${f.next}（再有就顺延），标题写成 “## ${f.next} 中文标题 | English Title”，按规范第三节的写法写：规则框（中英文）、要件讲解，规则结构适合画图的画一张图，例题最多两个，易错点只写确有陷阱的；篇幅以讲清规则为限。检查脚本会提示“新增了原大纲没有的编号”，这是正常的。` : '- 不要新增带编号的节（## 或 ###），内容并入现有的节。'}
- 有误或矛盾的：改成正确的说法，同一处涉及的规则框中英文、例题、图表一起改。矛盾涉及别的文件时，只改本文件，并在报告的 other_files 一栏写明别的文件应当怎么改（文件名、位置、原文、改后的说法）。
- 意见不成立的不改，写明理由。
- 不要删减已有的正确内容，不要改动与这些意见无关的段落。
- 英文：新写的规则框里写一句英文规则（“> ” 开头）；规则框以外不写单独成行的英文句，术语在括号里注英文即可。
- 改完后在 ${ROOT} 下运行：${check}
  直到没有错误。
- 只修改这一个文件，不要运行 tools/build.mjs。`, { label: `fill ${S}/${f.name}`, phase: 'Fill', schema: FILL_SCHEMA })
    if (!r) throw new Error(`fill failed: ${f.name}`)
    return { fill: r }
  },
  // 2. Independent check of what was added.
  async (prev, f) => {
    if (f.overview) {
      const w = prev.overview.write
      const rv = await agent(`你是一本中文的加州律师考试教材的审稿人。请审查「${NAME}」的科目导读 ${ovFile}。

${common}
旧导读：content/_source/${S}/0-1.old.txt；规范：content/AUTHORING.md；样例：content/exemplar.md

检查：法律内容是否准确（MBE 题量和比重、审查标准、基本概念）；对各章的概括是否与各章实际内容一致；旧导读的内容有没有丢；文风是否符合规范第一节；图是否清楚、有没有该画而没画的。每个问题引用原文并给出改法。不要修改任何文件。${NET}`, { label: `overview-review ${S}`, phase: 'Overview', schema: OVR_SCHEMA })
      let fx = null
      if (rv?.issues?.length) {
        fx = await agent(`你是一本中文的加州律师考试教材的定稿编辑。请按下面的审稿意见修改「${NAME}」的科目导读 ${ovFile}（工作目录 ${ROOT}）。先读 content/AUTHORING.md 和这个文件。

意见（JSON）：
${JSON.stringify(rv.issues)}

法律问题先核实再改，意见不成立的不改；文风和图表的意见合理的都采纳。改完后运行：${ovCheck}
直到没有错误。只修改这一个文件，不要运行 tools/build.mjs。${NET}`, { label: `overview-fix ${S}`, phase: 'Overview', schema: OV_SCHEMA })
      }
      return { overview: { write: w, issues: rv?.issues?.length ?? null, fix: fx } }
    }
    const r = prev.fill
    if (!r || !r.applied.length) return { fill: r, recheck: 'not needed' }
    const check = `node tools/check.mjs content/${S}/${f.name}.md` + (f.codes.length ? ` --codes "${f.codes.join(',')}"` : '')
    const rc = await agent(`你是一位严格的美国法审稿人。中文的加州律师考试教材「${NAME}」的文件 content/${S}/${f.name}.md 刚刚补写和修改了一些内容，请你核对这些改动并直接改正其中的问题。

工作目录：${ROOT}
先运行 git diff -- content/${S}/${f.name}.md 查看改动（如果没有输出，说明改动已经提交，就按下面的清单在文件里找到对应的段落），再读 content/AUTHORING.md 和整个文件。

改动清单（JSON）：
${JSON.stringify(r.applied)}

逐项核对新增和修改的内容：规则、要件、例外、数字、法条编号、判例是否准确；是否与本文件其余部分一致；例题的结论和理由是否正确；行文是否符合规范（陈述句、不写套话、术语译名一致）。${NET}
发现问题直接在文件里改正。改完后运行：${check}
直到没有错误。只修改这一个文件，不要运行 tools/build.mjs。`, { label: `recheck ${S}/${f.name}`, phase: 'Recheck', schema: RECHECK_SCHEMA })
    if (!rc) log(`${S}/${f.name}：补写内容的复核没有返回结果`)
    return { fill: r, recheck: rc }
  },
  // 3. Add English.
  async (prev, u) => {
    if (cfg.fillOnly) return prev
    const enrich = await agent(enrichPrompt(u), { label: `enrich:${id(u)}`, phase: 'Enrich', schema: ENRICH_SCHEMA })
    if (!enrich) throw new Error(`enrich failed: ${id(u)}`)
    return { ...prev, enrich }
  },
  async (prev, u) => {
    if (cfg.fillOnly) return prev
    const [law, integrity, figure] = await parallel([
      () => agent(lawPrompt(u), { label: `law:${id(u)}`, phase: 'Review', schema: FINDINGS_SCHEMA }),
      () => agent(integrityPrompt(u), { label: `integrity:${id(u)}`, phase: 'Review', schema: FINDINGS_SCHEMA }),
      () => agent(figurePrompt(u), { label: `figure:${id(u)}`, phase: 'Review', schema: FINDINGS_SCHEMA }),
    ])
    const missing = [!law && '英文法律审查', !integrity && '内容完整性审查', !figure && '图表的看图审查'].filter(Boolean)
    if (missing.length) log(`${id(u)}：${missing.join('和')}没有返回结果，由最后一道检查补做`)
    const findings = [
      ...(law?.findings || []).map((f) => ({ from: 'law', ...f })),
      ...(integrity?.findings || []).map((f) => ({ from: 'integrity', ...f })),
      ...(figure?.findings || []).map((f) => ({ from: 'figure', ...f, kind: 'figure' })),
    ]
    return { ...prev, findings, reviewMissing: missing.length ? `前面的${missing.join('、')}没有完成` : '', lawSummary: law?.summary || '', integritySummary: integrity?.summary || '', figureSummary: figure?.summary || '' }
  },
  async (prev, u) => {
    if (cfg.fillOnly) return prev
    let fix = null
    if (prev.findings.length) {
      fix = await agent(fixPrompt(u, prev.findings, prev.enrich), { label: `fix:${id(u)}`, phase: 'Fix', schema: FIX_SCHEMA })
      if (!fix) log(`${id(u)}：修改没有返回结果，审稿意见交给最后一道检查处理`)
    }
    return { ...prev, fix }
  },
  async (prev, u) => {
    if (cfg.fillOnly) return { unit: id(u), fillOnly: true, fill: prev.fill ? { applied: prev.fill.applied.length, rejected: prev.fill.rejected, open: prev.fill.open_questions || [], otherFiles: prev.fill.other_files || [] } : null, recheck: prev.recheck ?? null }
    const verify = await agent(verifyPrompt(u, prev.findings, prev.fix, prev.reviewMissing + (prev.findings.length && !prev.fix ? '；按审稿意见修改的一步没有完成，下面的意见都还没有处理' : '')), { label: `verify:${id(u)}`, phase: 'Verify', schema: VERIFY_SCHEMA })
    const count = (sev) => prev.findings.filter((f) => f.severity === sev).length
    const out = {
      unit: id(u),
      fill: prev.fill ? { applied: prev.fill.applied.length, rejected: prev.fill.rejected, open: prev.fill.open_questions || [], otherFiles: prev.fill.other_files || [] } : null,
      recheck: prev.recheck ?? null,
      overview: prev.overview ?? null,
      enLines: prev.enrich.enLines,
      corrections: prev.enrich.corrections,
      findings: { high: count('high'), medium: count('medium'), low: count('low'), figure: prev.findings.filter((f) => f.from === 'figure').length },
      figureSummary: prev.figureSummary,
      zhErrors: prev.findings.filter((f) => f.kind === 'zh-error'),
      lost: prev.findings.filter((f) => f.kind === 'lost' || f.kind === 'altered').length,
      reviewMissing: prev.reviewMissing,
      fixRejected: (prev.fix?.handled || []).filter((x) => x.result === '不采纳'),
      glossary: [...(prev.fix?.glossary || []), ...(verify?.glossary || [])],
      verify: verify ? { verdict: verify.verdict, checkPassed: verify.checkPassed, diffClean: verify.diffClean, fixed: verify.fixed.length, openQuestions: verify.openQuestions, notes: verify.notes } : null,
    }
    if (detail) { out.allFindings = prev.findings; out.fix = prev.fix; out.verifyFixed = verify?.fixed }
    if (!verify) log(`${id(u)}：最后一道检查没有返回结果`)
    else if (verify.verdict !== 'ok' || !verify.checkPassed) log(`${id(u)}：最后一道检查结论为 ${verify.verdict}，检查${verify.checkPassed ? '通过' : '未通过'}`)
    return out
  },
)

const done = results.filter(Boolean)
const failed = units.filter((u, k) => !results[k]).map(id)
if (failed.length) log(`没有完成的单元：${failed.join(' ')}`)
return {
  units: units.length,
  completed: done.length,
  failed,
  needsWork: done.filter((r) => !r.fillOnly && (!r.verify || r.verify.verdict !== 'ok' || !r.verify.checkPassed)).map((r) => r.unit),
  results: done,
}
