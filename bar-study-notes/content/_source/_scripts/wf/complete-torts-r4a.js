export const meta = {
  name: 'complete-torts-r4a',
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
const cfg = {"subject": "torts", "subjectName": "侵权法", "caRequired": false, "files": [{"name": "A-1", "codes": ["A.1", "A.2", "A.3", "A.4", "A.4(a)"], "title": "故意侵权", "next": ""}, {"name": "A-2", "codes": ["A.5", "A.6", "A.7", "A.8", "A.9", "A.10"], "title": "故意侵权", "next": "A.11"}, {"name": "B-1", "codes": ["B.1", "B.1(a)", "B.2", "B.2(a)", "B.2(b)", "B.2(c)", "B.3", "B.4"], "title": "故意侵权的抗辩", "next": "B.5"}, {"name": "C-1", "codes": ["C.1", "C.2", "C.3", "C.4", "C.5", "C.6"], "title": "过失", "next": ""}, {"name": "C-2", "codes": ["C.7", "C.8", "C.8(a)", "C.9", "C.10", "C.11", "C.11(a)"], "title": "过失", "next": ""}, {"name": "C-3", "codes": ["C.12", "C.13", "C.14", "C.15", "C.16"], "title": "过失", "next": ""}, {"name": "C-4", "codes": ["C.17", "C.18", "C.18(a)", "C.19", "C.20", "C.21", "C.22", "C.23", "C.24"], "title": "过失", "next": "C.25"}, {"name": "D-1", "codes": ["D.1", "D.1(a)", "D.1(b)", "D.1(c)", "D.2", "D.3"], "title": "过失侵权的抗辩", "next": "D.4"}, {"name": "E-1", "codes": ["E.1", "E.1(a)", "E.1(b)", "E.1(c)"], "title": "过失造成精神痛苦", "next": "E.2"}, {"name": "F-1", "codes": ["F.1", "F.1(a)", "F.1(b)", "F.1(c)", "F.2", "F.3", "F.4", "F.4(a)", "F.5"], "title": "对他人行为的责任", "next": "F.6"}, {"name": "G-1", "codes": ["G.1", "G.2", "G.3", "G.4", "G.5", "G.6"], "title": "多名被告的责任", "next": "G.7"}, {"name": "H-1", "codes": ["H.1", "H.1(a)", "H.1(b)", "H.1(c)", "H.1(d)"], "title": "经济侵权与其他侵权", "next": ""}, {"name": "H-2", "codes": ["H.2", "H.3", "H.3(a)", "H.3(b)", "H.3(c)", "H.3(d)", "H.4", "H.4(a)", "H.5", "H.5(a)", "H.5(b)", "H.5(c)"], "title": "经济侵权与其他侵权", "next": ""}, {"name": "H-3", "codes": ["H.6", "H.6(a)", "H.6(b)"], "title": "经济侵权与其他侵权", "next": "H.7"}, {"name": "I-1", "codes": ["I.1", "I.1(a)", "I.1(b)", "I.2", "I.3"], "title": "普通法上的严格责任", "next": "I.4"}, {"name": "J-1", "codes": ["J.1", "J.1(a)", "J.1(b)", "J.1(c)", "J.1(d)", "J.1(e)"], "title": "产品责任", "next": ""}, {"name": "J-2", "codes": ["J.2", "J.3", "J.3(a)", "J.4", "J.4(a)", "J.4(b)", "J.4(c)", "J.5"], "title": "产品责任", "next": "J.6"}]}
const units = [{"subject": "torts", "subjectName": "侵权法", "name": "A-2", "chapter": "A", "code": "A", "title": "故意侵权", "en": "Intentional Torts", "part": 2, "parts": 2, "codes": ["A.5", "A.6", "A.7", "A.8", "A.9", "A.10"], "next": "A.11", "overview": false}, {"subject": "torts", "subjectName": "侵权法", "name": "F-1", "chapter": "F", "code": "F", "title": "对他人行为的责任", "en": "Liability for the Conduct of Others", "part": 1, "parts": 1, "codes": ["F.1", "F.1(a)", "F.1(b)", "F.1(c)", "F.2", "F.3", "F.4", "F.4(a)", "F.5"], "next": "F.6", "overview": false}, {"subject": "torts", "subjectName": "侵权法", "name": "G-1", "chapter": "G", "code": "G", "title": "多名被告的责任", "en": "Liability of Multiple Defendants", "part": 1, "parts": 1, "codes": ["G.1", "G.2", "G.3", "G.4", "G.5", "G.6"], "next": "G.7", "overview": false}]
const GAPS = {"A-2": [{"file": "A-2", "code": "A.9", "topic": "年龄规则：A.9 与 C.7 表述不一致，B.4 没有指向（官方提纲 X.C Based on age-related inability to reason）", "kind": "contradiction", "severity": "low", "detail": "实体规则在 A.9（故意侵权没有最低年龄，只问能否形成故意）和 C.7（合理儿童标准、5 岁界线、七岁规则、成人活动例外）讲清楚了，但有三处需要统一：\n(1) A.9「与过失标准的对照」下的补充第一点写「一些州沿用旧规则，推定未满 7 岁的儿童没有过失能力」；C.7 写的是「未满 7 岁的儿童绝对没有过失能力，7 岁至 14 岁推定没有过失能力、但可以用证据推翻，14 岁以上推定有过失能力」。A.9 的「推定」容易读成可反驳的推定，应改为与 C.7 一致（未满 7 岁一律认定没有过失能力）。\n(2) 同处第二点把「持枪打猎」与开汽车、驾驶摩托艇并列为成年人活动例外的例子；C.7 则写「使用枪支打猎是否属于成人活动，各法院看法不一」。应删去 A.9 里的「持枪打猎」，或者注明有分歧（Restatement (Third) of Torts § 10 的评注倾向于把使用枪支视为成人活动，判例不一，Purtle v. Shelton 对持枪打猎的少年适用儿童标准）。\n(3) 官方提纲把这一条放在「豁免」之下，B.4 全节没有提到年龄，也没有指向 A.9、C.7 的交叉引用。应在 B.4 加一句：未成年和精神障碍本身不产生豁免，故意侵权的规则见 A.9，过失能力的年龄界线见 C.7。\n另可在 A.9 加一个加州框：未成年人对自己的不法行为负民事责任，但除非行为时能够认识到行为不法，否则不承担惩罚性赔偿（Cal. Fam. Code § 6600）；精神不健全的人同样负民事责任，惩罚性赔偿的限制相同（Cal. Civ. Code § 41）。", "evidence": "A-2.md 第 1027、1028 行；C-2.md 第 57、96 行；B-1.md 第 1290 行起的 B.4 全节 grep「年龄|未成年|儿童|精神障碍|A.9|C.7」，只在家庭成员间豁免一段出现「未成年子女」；全科 grep「6600|Civ. Code § 41」无命中。", "lens": "scope"}, {"file": "A-2", "code": "A.9", "topic": "七岁规则的表述与 C.7 不一致", "kind": "contradiction", "severity": "low", "detail": "A.9「与过失标准的对照」的第一点写“一些州沿用旧规则，推定未满 7 岁的儿童没有过失能力”。C-2 的 C.7 写的是“少数州沿用七岁规则，未满 7 岁的儿童绝对没有过失能力，7 岁至 14 岁推定没有过失能力、但可以用证据推翻，14 岁以上推定有过失能力”。七岁规则下未满 7 岁是不可反驳的，A.9 用“推定”一词会被读成可以用证据推翻，与 C.7 的说法和规则本身都不一致。建议把 A.9 这一句改为：“少数州沿用七岁规则，未满 7 岁的儿童一律没有过失能力（7 岁至 14 岁推定没有、可以反驳，见 [[C.7]]）。”", "evidence": "对照 A-2.md 第 1027 行与 C-2.md 第 57 行原文；全科 grep「七岁规则|rule of sevens|7 岁」确认只有这两处陈述这一规则（C-2 第 25 行的图只写“少数州适用七岁规则”）。", "lens": "mbe"}, {"file": "A-2", "code": "A.11", "topic": "侵权的返还性救济与衡平救济（restitution、replevin、ejectment、constructive trust、equitable lien），以及禁令的论述题框架", "kind": "missing", "severity": "medium", "detail": "现状：A.10 只讲补偿性、名义、惩罚性三种赔偿和永久禁令（eBay 四项条件）。replevin 只在 A.7 有一句，ejectment 只在 A.6 有一句，H.5 有一句“撤销合同并请求返还”。以被告得利计算的返还、推定信托、衡平留置权、追踪，以及禁令的可执行性和衡平法抗辩，侵权法一科完全没有；全书七科也没有把推定信托和衡平留置权作为救济来讲。加州论述题常把侵权与救济合考（问 “What remedies may P seek?”），侵占、侵入土地、欺诈、妨害几类题目都要写出法律上的返还、衡平上的返还和禁令的完整框架；本书没有单独的 Remedies 科目，读者无处可查。\n\n需要在 A-2 章末新增一节 A.11「侵权的返还性救济与衡平救济 | Restitutionary and Equitable Remedies in Tort」，内容如下。\n\n1. 规则框。中文：侵权使被告获利的，原告可以不请求以自己的损失计算的赔偿，改为请求返还被告的得利。特定财产可以通过返还原物之诉或收回不动产之诉取回。被告因不法行为取得特定财产的产权，或者持有可以追踪到该财产的替代物的，法院可以设立推定信托或衡平留置权；衡平救济以法律救济不足为前提，不得对抗善意有偿买受人。\n> Where a tort unjustly enriches the defendant, the plaintiff may elect restitution measured by the defendant's gain instead of damages measured by the plaintiff's loss. Specific property may be recovered by replevin (chattels) or ejectment (land). If the defendant holds title to specific property acquired through the wrong, or to property traceable to it, a court may impose a constructive trust or an equitable lien when the legal remedy is inadequate; neither is available against a bona fide purchaser.\n\n2. 法律上的返还：\n- 返还得利的金钱判决（quasi-contract，旧称 waiver of tort and suit in assumpsit）：按被告因侵权取得的利益计算，如侵占物的转售价款、无权使用他人土地或动产的合理租金。被告的得利高于原告的损失时对原告有利。例：甲侵占乙市价 5,000 美元的画，以 8,000 美元卖出；乙按侵占只能得 5,000 美元，按返还可以得 8,000 美元。原告须在赔偿与返还之间选择，同一损失不得两次受偿。\n- Replevin：原告对动产有立即占有的权利、被告不法扣留的，判令返还原物，并赔偿扣留期间丧失使用的损失。判决前先行取回的，须提供担保，原则上要先给对方通知和听审机会（Fuentes v. Shevin）。\n- Ejectment：土地被无权占有人占据的，有权占有的人请求恢复占有，并请求占有期间的合理租金（mesne profits）。\n\n3. 衡平上的返还：\n- 推定信托。> A constructive trust is imposed on specific property, or its traceable product, to which the defendant holds title as a result of wrongdoing, and compels the defendant to convey it to the plaintiff. 条件：被告有不法行为（侵占、欺诈、违反信义义务等）；被告对特定的、可以辨认的财产享有产权；该财产可以追踪到原告的财产，换得的财产也可以追踪；法律救济不足（被告无力清偿，或财产独一无二）。效果：原告取得财产本身及其增值，优先于被告的无担保债权人；不得对抗善意有偿买受人。\n- 衡平留置权。在被告的财产上设定担保，法院可以下令变卖受偿；不足的部分另判金钱给付（deficiency judgment），这一部分不享有优先。不法取得的资金被用来改良被告原有的财产时，追踪不到产权，只能用衡平留置权。选择规则：财产升值的选推定信托，贬值的选衡平留置权。\n- 混同资金的追踪：推定被告先花自己的钱；账户余额一度低于原告款项的，原告的权利以最低中间余额为限（lowest intermediate balance rule）。\n\n4. 禁令的论述题框架（写在本节，或补进 A.10「禁令」）。按五步写，并用一张表说明它与 eBay 四项条件的对应关系：\n① 法律救济不足（inadequate legal remedy）：赔偿难以计算、须反复起诉、被告无力清偿、土地等独一无二的财产；\n② 受保护的权益：传统上衡平法只保护财产权，现代法院不再这样限制；\n③ 执行的可行性（feasibility）：禁止性禁令容易执行；强制性禁令需要法院持续监督，或者须在法院辖区之外实施行为的，法院较为谨慎；\n④ 双方困难权衡：故意侵权的被告不享受权衡，并兼顾公共利益（A.10 已有善意越界和 Boomer）；\n⑤ 抗辩：懈怠（laches，原告知道或应当知道侵害后不合理地拖延，使被告受到损害）；不洁之手（unclean hands，原告在同一事项上行为不正当）；对言论的禁令受事前限制规则约束（见 H.1）。\n> A permanent injunction requires an inadequate legal remedy, a protectable interest, feasibility of enforcement, and a balance of hardships favoring the plaintiff, and it is subject to equitable defenses such as laches and unclean hands.\n临时限制令和初步禁令引用 [[civpro:F.1]]、[[civpro:F.2]]。\n\n5. 各侵权的救济清单（一张表）：侵占（公平市价赔偿；replevin；返还转售所得；对换得物的推定信托或衡平留置权）；侵入土地（名义、补偿、惩罚性赔偿；合理租金的返还；ejectment；禁令）；欺诈（交易利益或实际支出赔偿；撤销并返还；推定信托）；妨害（赔偿；禁令；自力排除）；诽谤与隐私（赔偿；禁令受事前限制规则约束）。", "evidence": "Grep 于 /home/user/mbe/bar-study-notes/content/torts/*.md：“restitution|不当得利|constructive trust|推定信托|equitable lien|衡平留置|quasi-contract|assumpsit|mesne|laches|unclean hands|feasib” 均无命中；replevin 仅 A-2.md:657 一句，ejectment 仅 A-2.md:355 一句，“撤销合同并请求返还”仅 H-2.md:1283。A-2.md 第 1199–1226 行（A.10 禁令全文）只有 eBay 四项条件、善意越界、Boomer 和对 civpro F.1–F.3 的引用。全书 Grep “constructive trust|推定信托” 只有 property/I-2 和 conlaw/O-3 两处无关用法；laches、unclean hands 只在 civpro/F-1.md:634、contracts/H-2.md:634–635、property/D-1、property/H-2 出现。book.json 只有七科，没有 Remedies。已在 law.cornell.edu 核对 Fuentes v. Shevin（407 U.S. 67）和 Wex 的 constructive trust、equitable lien、replevin 条目。", "lens": "essay"}, {"file": "A-2", "code": "A.9", "topic": "父母为未成年子女的侵权负责的依据：A.9 说只有两种，C.4 和 F.3 说三种", "kind": "contradiction", "severity": "medium", "detail": "A.9「父母的责任」小节写“受害人要让父母负责，有两条途径”（父母自己的过失；成文法的规定），图前一句写“父母只在上述两种情形下另行负责”，关系图的边注写“自己的过失或成文法”，trap 写“父母负责的依据只有两种：父母自己的过失，或者成文法的规定”，中国法对照 note 的末句写“父母或监护人只就自己的过失或者依成文法负责”。C.4（C-1）写“父母要负责，只有下图中的三种依据”，F.3（F-1）写“父母负责须有下列依据之一”并列三项；两处都多一项“子女是父母的代理人”。同一条规则，两处都用了“只有”，数目却不同。应把 A.9 改成三种依据，与 C.4、F.3 一致：正文改为“有三种依据”，增列一项“子女作为父母的代理人行事：子女受父母指派办事（例如替家里采购、替父母开车办事），在办事过程中侵权的，父母作为委托人负替代责任（见 [[F.3]]）”；图前一句、关系图边注、trap 和 note 里的“两种”“只有两种”“只就自己的过失或者依成文法”同步改为三种（父母自己的过失；子女是父母的代理人；成文法）。依据：亲子关系本身不产生替代责任，但不排除父母与子女之间另外成立委托人与代理人的关系，成立时按代理法的一般规则负责，C.4 和 F.3 已经这样写。", "evidence": "07:17 UTC 按原文复核（各章正在被同时审校，行号会变）：A-2 A.9「父母的责任」小节的正文、图前一句、关系图、trap、note 共五处，本轮审校改写该小节之后仍是两种依据；C-1 C.4「父母的责任：直接责任与替代责任」正文和三项列表（含“子女是父母的代理人……父母作为委托人负替代责任”）；F-1 F.3 关系表“父母 | 无 | 子女作为代理人；自己的监督过失（直接责任）；成文法上的限额责任”和其后的三项列表；C-2 C.7「父母的责任」只作指引，没有作穷尽列举。", "lens": "consistency"}, {"file": "A-2", "code": "A.5", "topic": "有限目的公众人物的界定：A.5 把“被卷入”公共争议的人也算作公众人物，H.1(b) 说仅仅卷入不够", "kind": "contradiction", "severity": "low", "detail": "A.5「公职人员与公众人物」小节的列表第二项写“主动投身某一公共争议或者被卷入其中的人，只在与该争议有关的范围内是公众人物”，并说“两个概念与诽谤法中的含义相同，见 [[H.1(b)]]”。H.1(b)（H-1）的定义是“自愿投入某一公共争议（public controversy）、试图影响其结果的人”，并写明“非自愿的公众人物极其罕见”，“只是卷入了一场受关注的诉讼”（Time, Inc. v. Firestone）、曾被定罪并被媒体报道（Wolston v. Reader's Digest Ass'n）、因为被告的指控才受到公众注意（Hutchinson v. Proxmire）都不足以使私人变成公众人物。A.5 声称含义相同，写法却相反，读者照 A.5 会把被动卷入争议的私人当作公众人物。应把这一项改为：“自愿投入某一公共争议、试图影响其结果的人，只在与该争议有关的范围内是公众人物；仅仅被卷入受关注的事件或诉讼不够，非自愿的公众人物极其罕见（见 [[H.1(b)]]）”。依据：Gertz v. Robert Welch, Inc. 的判词里虽有“或被卷入”（is drawn into）一语，同一判决又说真正非自愿的公众人物极其罕见，其后的 Firestone、Wolston、Hutchinson 三案都以原告没有自愿投入争议为由否定公众人物身份。", "evidence": "A-2 A.5「公职人员与公众人物」列表第二项及其后一句；H-1 H.1(b)「公众人物」小节的定义和“下列情形都不足以使私人变成公众人物”的列表。07:17 UTC 复核，两处原文都在。", "lens": "consistency"}, {"file": "A-2", "code": "A.5", "topic": "reckless disregard 的译名：A.5 作“罔顾其真假”，H 章作“对真假轻率漠视”", "kind": "wrong", "severity": "low", "detail": "A.5 规则框写“被告有实际恶意，即明知陈述虚假，或者罔顾其真假”；「虚假的事实陈述与实际恶意」小节写“明知陈述虚假，或者罔顾其真假。罔顾真假是主观标准”。H.1(b)（H-1）把同一概念定为加粗术语“**对真假轻率漠视**（reckless disregard of the truth）”，H-1、H-2 通篇用“轻率漠视”，宪法科术语表也作“对真假的轻率漠视”。A.5 自己说这一标准“来自诽谤法”，同一概念不应有两个译名。应把 A.5 的三处改为：“即明知陈述虚假，或者对其真假轻率漠视”；“指被告发布时明知陈述虚假，或者对其真假轻率漠视。轻率漠视是主观标准：……”。", "evidence": "全科“罔顾”只有 3 处，都在 A-2 的 A.5（规则框 1 处，「虚假的事实陈述与实际恶意」2 处）；“轻率漠视”全科 49 处，都在 H-1、H-2，定义见 H-1 H.1(b)「实际恶意」和 H-2 H.2「过错」；content/glossary/conlaw.tsv 有“Reckless Disregard for the Truth 对真假的轻率漠视”，torts.tsv 没有这一词条。", "lens": "consistency"}], "G-1": [{"file": "G-1", "code": "G.1", "topic": "G.1 的列表项名称“协同行动（acting in concert）”与本小节标题、G.5 和术语表的“协同侵权”不一致", "kind": "wrong", "severity": "low", "detail": "G.1「协同侵权与替代责任」小节的列表第一项以“协同行动（acting in concert）。”为名，第二项是“**替代责任**（vicarious liability）”。小节标题、G.5（“协同侵权（concert of action，也说 acting in concert）”）、F 章和术语表（Concert of Action 协同侵权）用的都是“协同侵权”。作为规则的名称应统一，改为：“**协同侵权**（concert of action）。几名被告按共同的计划实施侵权行为的，……（见 [[G.5]]）”。正文里作动词用的“协同行动”“没有协同行动（did not act in concert）”是描述，不必改。", "evidence": "G-1 G.1 该列表项；G-1 G.5「协同侵权的两种形态」首句；G-1 G.1 小节标题“协同侵权与替代责任 | Concerted Action and Vicarious Liability”；content/glossary/torts.tsv 的 Concert of Action 一条。", "lens": "consistency"}, {"file": "G-1", "code": "", "topic": "术语与术语表不一致（检查工具发现）", "kind": "contradiction", "severity": "low", "lens": "terms", "detail": "检查工具发现本文件里下列“中文（English）”的中文与术语表或全科其他地方不一致。逐条判断：确实是同一概念的两种译法，就改成术语表的译名；只是句子里碰巧出现在括号前面的别的词，或者有意换一种说法解释这个术语，就不改，写明理由。\n- 第 1208 行：“…同质（Fungible）”，术语表作“可互相替代”。原文：市场份额责任（market share liability）是为一类特殊的产品案件创设的：产品按通用的配方生产，各家的产品**同质**（fungible），成分相同，可以互相替代；"}], "F-1": [{"file": "F-1", "code": "F.1(b)", "topic": "innkeeper 的译名：F 章作“旅店”，所指向的 C.3 等处作“旅馆”", "kind": "wrong", "severity": "low", "detail": "F.1(b)「追究雇主的其他途径」的列表两项和流程图两处，以及 F.2「不可委托的义务」「特殊关系下的保护义务」两个小节，都写“旅店”（“医院、承运人、旅店、学校”“公共承运人和旅店”“承运人、旅店不问过失”等，共 6 行）。这些句子指向的 C.3（C-1）把同一种特殊关系写作“旅馆与住客”，讲同一条不可委托义务规则的句子写“承运人和旅馆仍然要负责（`Restatement (Second) of Agency § 214`，见 [[F.2]]）”；C.4、C.6、C.13、C.18(a) 和 J 章也都用“旅馆”。应把 F-1 这 6 行里的“旅店”统一改为“旅馆”。", "evidence": "全科“旅馆”28 处（C-1、C-3、C-4、J-2），“旅店”13 处（F-1 6 行、D-1 2 行、A-1 1 行、H-3 1 行）；C-1 C.3「特殊关系」列表和“第三条路径是传统规则”一段；content/glossary/torts.tsv 没有 innkeeper 词条，以定义这一关系的 C.3 和多数用法为准。", "lens": "consistency"}, {"file": "F-1", "code": "F.1(b)", "topic": "F.1(b) 的“四条途径”与它所指向的 F.2 的“四条依据”内容不同", "kind": "contradiction", "severity": "low", "detail": "F.1(b)「追究雇主的其他途径」写“原告还有四条途径可以追究雇主……详见 [[F.2]]”，列的是：雇主自己的过失；特殊关系下的保护义务；不可委托的保护义务；表见授权。F.2 规则框写委托人“仍在四种情形下负责”，树图标题是“雇主责任之外的四条依据”，正文说“这四条依据出自 `Restatement (Second) of Agency § 219(2)`”，列的是：委托人意图该行为或其后果（包括事后追认）；选任、留用、监督上的过失；不可委托的义务；表见授权。特殊关系下的保护义务在 F.2 是四条之外另设的小节。两处都说四条，成员却不同：F.1(b) 缺“雇主授权或事后追认”，多“特殊关系”，读者对照时对不上。应把 F.1(b) 的引导句改为“原告还可以循下列途径追究雇主”，并在列表里补一项“雇主授权了该行为，或者事后追认：雇主意图该行为或其后果的，为自己的故意负直接责任”；特殊关系一项注明它是 F.2 四条依据之外、来自 [[C.3]] 的独立义务。", "evidence": "F-1 F.1(b)「追究雇主的其他途径」列表（本轮审校由“三条途径”改成“四条途径”，加了不可委托的保护义务，仍没有授权与追认）；F-1 F.2 规则框、树图“雇主责任之外的四条依据”、“这四条依据出自 § 219(2)”一句、「特殊关系下的保护义务」小节。07:17 UTC 复核。", "lens": "consistency"}, {"file": "F-1", "code": "", "topic": "术语与术语表不一致（检查工具发现）", "kind": "contradiction", "severity": "low", "lens": "terms", "detail": "检查工具发现本文件里下列“中文（English）”的中文与术语表或全科其他地方不一致。逐条判断：确实是同一概念的两种译法，就改成术语表的译名；只是句子里碰巧出现在括号前面的别的词，或者有意换一种说法解释这个术语，就不改，写明理由。\n- 第 516 行：“…可委托的保护义务（Nondelegable Duty）”，术语表作“不可委托的义务”。原文：- 不可委托的保护义务（nondelegable duty）：按传统规则，公共承运人和旅店的责任更重，雇员侵害乘客、住客的，不问受雇范围，也不问承运人、旅店自己有无过失。\n- workers' compensation：全科有几种译法（…工伤赔偿法 / …经受工伤赔偿 / …工伤赔偿制度），本文件第 313 行作“…工伤赔偿法”。请用 Grep 看全科的用法，定一个并在本文件统一；别的文件要改的写进 other_files。"}]}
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
- 确实缺失的：按规范的写法补进最合适的位置（正文、列表、表格、易错点、加州框或例题；规则结构适合画图的加一张图）。补写的内容要完整准确：规则、要件、主要例外，必要时配一个例题。
${f.next ? `- 缺的是一个完整的主题、现有各节都放不进去时，可以在本文件末尾新增一节，编号用 ${f.next}（再有就顺延），标题写成 “## ${f.next} 中文标题 | English Title”，按规范第三节的写法写完整：规则框（中英文）、图、要件讲解、例题、易错点。检查脚本会提示“新增了原大纲没有的编号”，这是正常的。` : '- 不要新增带编号的节（## 或 ###），内容并入现有的节。'}
- 有误或矛盾的：改成正确的说法，同一处涉及的规则框中英文、例题、图表一起改。矛盾涉及别的文件时，只改本文件，并在报告的 other_files 一栏写明别的文件应当怎么改（文件名、位置、原文、改后的说法）。
- 意见不成立的不改，写明理由。
- 不要删减已有的正确内容，不要改动与这些意见无关的段落。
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
    const enrich = await agent(enrichPrompt(u), { label: `enrich:${id(u)}`, phase: 'Enrich', schema: ENRICH_SCHEMA })
    if (!enrich) throw new Error(`enrich failed: ${id(u)}`)
    return { ...prev, enrich }
  },
  async (prev, u) => {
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
    let fix = null
    if (prev.findings.length) {
      fix = await agent(fixPrompt(u, prev.findings, prev.enrich), { label: `fix:${id(u)}`, phase: 'Fix', schema: FIX_SCHEMA })
      if (!fix) log(`${id(u)}：修改没有返回结果，审稿意见交给最后一道检查处理`)
    }
    return { ...prev, fix }
  },
  async (prev, u) => {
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
  needsWork: done.filter((r) => !r.verify || r.verify.verdict !== 'ok' || !r.verify.checkPassed).map((r) => r.unit),
  results: done,
}
