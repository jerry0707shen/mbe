export const meta = {
  name: 'fill-criminal-f1b',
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
const units = [{"subject": "criminal", "subjectName": "刑法与刑事诉讼法", "name": "F-1", "chapter": "F", "code": "F", "title": "抗辩事由", "en": "Defenses", "part": 1, "parts": 2, "codes": ["F.1", "F.2", "F.3", "F.3(a)", "F.4", "F.4(a)", "F.4(b)", "F.5"], "next": "", "overview": false}, {"subject": "criminal", "subjectName": "刑法与刑事诉讼法", "name": "N-1", "chapter": "N", "code": "N", "title": "证明责任", "en": "Burden of Proof", "part": 1, "parts": 1, "codes": ["N.1", "N.1(a)", "N.1(b)", "N.1(c)"], "next": "N.2", "overview": false}, {"subject": "criminal", "subjectName": "刑法与刑事诉讼法", "name": "I-1", "chapter": "I", "code": "I", "title": "获得律师帮助的权利", "en": "Right to the Assistance of Counsel", "part": 1, "parts": 1, "codes": ["I.1", "I.2", "I.3"], "next": "I.4", "overview": false}, {"subject": "criminal", "subjectName": "刑法与刑事诉讼法", "name": "C-2", "chapter": "C", "code": "C", "title": "其他犯罪", "en": "Other Crimes", "part": 2, "parts": 3, "codes": ["C.4", "C.5", "C.6", "C.7", "C.8"], "next": "", "overview": false}, {"subject": "criminal", "subjectName": "刑法与刑事诉讼法", "name": "D-2", "chapter": "D", "code": "D", "title": "未完成罪", "en": "Inchoate Offenses", "part": 2, "parts": 2, "codes": ["D.4", "D.5", "D.5(a)"], "next": "D.6", "overview": false}]
const GAPS = {"I-1": [{"file": "I-1", "code": "I.2", "topic": "Villarreal v. Texas（2026）：被告作证中途休庭时，法院对被告与律师商谈的限制以谈话内容划界，不只看休庭长短", "kind": "outdated", "severity": "medium", "detail": "I-1.md 第 592 行只按休庭长短区分两案：隔夜休庭不得禁止被告与律师商量（Geders v. United States），十五分钟的休庭可以禁止（Perry v. Leeke）。最高法院 2026 年 2 月 25 日的 Villarreal v. Texas（No. 24-557，Jackson 大法官主笔）对这条线作了重新说明，应当补进同一段，并可配一道例题：\n（1）Geders 与 Perry 的分界是实质性的，看谈话的内容，不只是时间。被告宣誓作证之后、证言结束之前，为证言本身而与律师讨论证言（排练接下来的回答、复盘已经作出的证言、由律师“管理”正在进行的证言）不受第六修正案保护；审判策略和战术、其他证人能否到庭、是否以及为什么考虑认罪或辩诉交易、当天庭审的意义等事项始终受保护。\n（2）因此，被告作证被隔夜休庭打断的，法院仍不得全面禁止他与律师交谈（Geders 仍然有效）；但法院可以发出有限制的禁止商谈令（qualified conferral order），只禁止为证言本身而讨论证言，其余一概允许，这不违反第六修正案。Villarreal 案中，被告在谋杀案审判中作证，被 24 小时的隔夜休庭打断，法官指示律师不得“管理他的证言”，同时明确被告可以与律师交谈；最高法院维持定罪。\n（3）界限：为受保护的话题而附带谈到证言的，仍受保护。法院不得禁止被告就是否、为什么应当考虑认罪听取律师意见，即使“为什么”涉及已作证言对审判前景的影响。\n（4）短暂的日间休庭仍可全面禁止（Perry），理由是这种休庭中的谈话几乎必然只涉及正在进行的证言。\n（5）律师在被告上证人席之前帮他准备证言、在他作证完毕之后复盘，不受限制。\n做题提示：选项说“隔夜休庭期间对律师与被告谈话的任何限制都违宪”是错的；说“法院可以在隔夜休庭期间完全隔离被告与律师”也是错的。", "evidence": "Grep “Villarreal” 在 /home/user/mbe/bar-study-notes/content/criminal 下 0 命中；Grep “Geders|隔夜|一夜|十五分钟|休庭” 确认 I-1.md 第 592 行是全科唯一讲这一规则的地方，只写“长达一夜的休庭”和“休庭只有十五分钟”。在 Cornell LII /supremecourt/text/24-557 读了提要和正文：2025 年 10 月 6 日辩论，2026 年 2 月 25 日判决；Held: “A qualified conferral order that prohibits only discussion of the defendant's testimony for its own sake during a midtestimony overnight recess ... does not violate the Constitution”；提要 (b) 段写明 “The line between Geders and Perry is substantive, not merely temporal”。", "lens": "mbe"}, {"file": "I-1", "code": "I.1", "topic": "indictment 的译法与 H.4、J.1(c) 不一致", "kind": "contradiction", "severity": "low", "detail": "I.1 列举 *Kirby v. Illinois* 的启动方式时写「正式指控、预审听证（preliminary hearing）、大陪审团起诉（indictment）、检察官起诉书（information）和传讯（arraignment）」。H.4 和 J.1(c) 对同一清单写的是「大陪审团起诉书（indictment）」，与「检察官起诉书（information）」并列。I.1 应改为「大陪审团起诉书（indictment）」。", "evidence": "grep 'indictment|大陪审团起诉'：I-1 [I.1]「大陪审团起诉（indictment）」；H-1 [H.4]、J-1 [J.1(c)]「大陪审团起诉书」。", "lens": "consistency"}, {"file": "I-1", "code": "", "topic": "全书术语译名统一（总编决定）", "kind": "contradiction", "severity": "medium", "lens": "terms", "detail": "全书七科的术语译名已经统一，下列术语在本文件里还有旧的译法，请改为统一的译名：指这一法律概念的地方都改（标题、规则框、正文、例题、图表、表格），第一次出现处写成“**译名**（English）”；作普通词语使用的不改；改后读一遍上下文，句子要通顺。术语表 content/glossary/criminal.tsv 已按决定更新，以它为准。\n- waiver：全书统一译作“弃权”。本文件 第 1000 行“有效的放弃”、第 121 行“签了放弃书”、第 328 行“签了放弃书”、第 102 行“取得有效放弃”、第 149 行“取得有效放弃”。理由：waiver 作为术语全书用“弃权”（正文约 200 处，contracts、property、criminal 都以它为主），civpro、evidence 术语表的“放弃”改“弃权”。行文中“放弃某项权利”“放弃陪审”这类动宾用法是通常用语，不改；带英文注的几处（放弃（waiver））照 contracts D-2 的写法改为“……，即**弃权**（waiver）”；subject-matter waiver 改“主题弃权”，implied waiver 改“默示弃权”，Miranda 的 waiver 名词改“弃权”“弃权书”。既有的复合条目 Waiver of Service（放弃送达）、Waiver of Defenses（抗辩放弃）、Waiver of Counsel（放弃律师）、Waiver of Miranda Rights 不在争议之列，不动；civpro C-1 的“放弃书”是放弃送达的表格，property E-2 的“放弃书”是 release，也不动。注意 criminal D-1“有效放弃”指未遂的 abandonment，不属此项。\n- jury trial：全书统一译作“陪审团审理”；jury trial，各科用“陪审团审理”；right to (a) jury trial / right to trial by jury，各科用“陪审权”。本文件 第 765 行“陪审团审判”、第 869 行“陪审团审判”。理由：Bench Trial 既定为“法官审理”，jury trial 与之对称作“陪审团审理”（正文已有 90 处）；right to (a) jury trial 用 civpro 术语表的“陪审权”（正文 134 处）。所以“陪审团审判权”改“陪审权”，其余“陪审团审判”改“陪审团审理”。criminal 术语表 Jury Trial、Right to Trial by Jury 两行相应改，标题 L.1 同步。\n- subpoena（conlaw 正文）：全书统一译作“传唤令”。本文件 第 429 行“传票”。理由：civpro、evidence 术语表以“传唤令”译 subpoena，“传票”留给 summons。conlaw 正文 70 余处“传票”除一处外都指 subpoena（国会调查、大陪审团、州检察长的 subpoena），改“传唤令”，subpoena duces tecum 作“文件传唤令”。例外：M-1“收到传票后没有出庭”指 summons，不改。\n- subpoena（criminal 正文）：全书统一译作“传唤令”。本文件 第 429 行“一名会计收到传票”。理由：同上。criminal 里指 subpoena 的“传票”改“传唤令”（G-1、G-2、H-1、I-1，所列写法已覆盖全部）。G-1、K-1“开传票”是 citation，L-1“送达传票”是 summons，不改，所以只列具体写法。\n- penalty（合同法）：全书统一译作“惩罚性违约金”。本文件 第 179 行“罚金”。理由：采纳审稿人的意见。“罚金”在中国法里是刑罚，用来译合同里不可执行的 penalty 会混淆；它相对于 liquidated damages“约定违约金”，指数额过高、意在惩罚的违约金，译“惩罚性违约金”。contracts 28 处、property C-2、H-2 的“罚金”改从之；property J-2、J-3 的 prepayment penalty 改“提前还款违约金”（简称处写“违约金”）。合同条款自己写明“罚金”字样的例题（contracts H-2）可保留引号里的原文。例外：property J-2“第八修正案的过度罚金条款”是 fines，不改；conlaw、criminal、civpro 的“罚金”指刑事或法定罚金，不在此列。contracts、property 术语表 Penalty 相应改，property 新增 Prepayment Penalty；标题 contracts H.10 同步。\n- national origin（conlaw 正文）：全书统一译作“原国籍”。本文件 第 655 行“原籍国”、第 658 行“原籍国”。理由：property 术语表和 conlaw C-1、M-1 作“原国籍”，是民权立法中译的通行写法；conlaw I-1、K-1 的“原籍国”指的是一国而不是个人的出身，改“原国籍”，并请在 K-1 首次出现处说明它指本人或祖先来自的国家。conlaw 术语表新增 National Origin。criminal I-1 的“原籍国”指遣返的目的国，不属此项。\n- indictment：全书统一译作“大陪审团起诉书”。本文件 第 181 行“大陪审团起诉（indictment）”。理由：indictment 是大陪审团签发的起诉书，conlaw、criminal、torts 带英文注处多作“大陪审团起诉书”；criminal I-1 一处注成“大陪审团起诉（indictment）”，改从之。行文中“经大陪审团起诉”是动词用法，conlaw 术语表 Grand Jury Indictment“大陪审团起诉”指这一程序，都不改。"}, {"file": "I-1", "code": "", "topic": "术语与术语表不一致（检查工具发现）", "kind": "contradiction", "severity": "low", "lens": "terms", "detail": "检查工具发现本文件里下列“中文（English）”的中文与术语表或全科其他地方不一致。逐条判断：确实是同一概念的两种译法，就改成术语表的译名；只是句子里碰巧出现在括号前面的别的词，或者有意换一种说法解释这个术语，就不改，写明理由。\n- indictment：全科有几种译法（…大陪审团起诉 / …陪审团起诉书），本文件第 181 行作“…大陪审团起诉”。请用 Grep 看全科的用法，定一个并在本文件统一；别的文件要改的写进 other_files。\n- formal charge：全科有几种译法（…式有提出控告 / …正式指控），本文件第 181 行作“…动方式有提出控告”。请用 Grep 看全科的用法，定一个并在本文件统一；别的文件要改的写进 other_files。"}], "C-2": [{"file": "C-2", "code": "C.4", "topic": "敲诈勒索（Extortion）：只有抢劫罪一节里的一段话，没有英文规则表述、权利主张规则和加州条文", "kind": "thin", "severity": "low", "detail": "官方提纲把 Extortion 列为独立的财产犯罪。教材只在 C.4 抢劫罪『#### 与敲诈勒索、诈骗取财的区别』里用一段话和一张比较表讲它（定义、常见威胁内容、所揭发的事情属实不是抗辩、既遂时点的分歧、MPC § 223.4），没有英文规则表述，没有加州条文，也没有说明『索取的是自己应得的钱』是不是抗辩。建议在该段后补：（1）英文：> Under modern statutes, extortion (blackmail) is obtaining property from another by means of a threat to inflict future harm on a person or property, to accuse someone of a crime, or to expose a secret or disgrace. The truth of the threatened disclosure is no defense. In some states the crime is complete when the threat is made with intent to obtain property; in others the property must actually be obtained. > At common law, extortion was the corrupt collection of an unlawful fee by a public officer under color of office. > Unlike robbery, extortion does not require a threat of immediate physical harm or a taking from the victim's person or presence. （2）权利主张：多数州认为，即使行为人相信对方确实欠他这笔钱，以告发犯罪或揭发隐私相威胁来索取的，仍成立敲诈勒索；MPC § 223.4 设有积极抗辩：以告发、揭发、起诉或其他官方行为相威胁而取得的财物，是行为人真诚地作为与该事项有关的损害的赔偿或补偿，或者作为财产、合法劳务的对价来索取的。（3）加州框（凭记忆，请核对条文）：Cal. Penal Code § 518 把敲诈勒索定义为不法使用暴力或恐惧，或者假借公职名义（under color of official right），使他人『同意』交出财物或其他对价；§ 519 列举可以构成恐惧的威胁：不法伤害被威胁者或第三人的人身或财产，告发被威胁者或其亲属、家庭成员犯罪，揭发或归咎于其残疾、丑事或犯罪，揭发其隐私，举报其移民身份；以威胁信勒索的，信件发出即按既遂处罚（§ 523），其余未取得财物的按敲诈勒索未遂处罚（§ 524）。与抢劫的界限在加州的表述是：抢劫违背被害人的意愿，以暴力或对当场伤害的恐惧取财（§ 211）；敲诈勒索是被害人因恐惧而『同意』交付。因为 § 212 的恐惧包括对财产的伤害，以毁坏财物相威胁而当场取财的在加州是抢劫（现有『加州的抢劫罪』框已写），威胁将来伤害或揭发隐私而取财的才是敲诈勒索。即使确有债权，以告发犯罪相威胁讨债仍构成敲诈勒索（People v. Beggs (1918) 178 Cal. 79；Flatley v. Mauro (2006) 39 Cal.4th 299）。英文：> In California, extortion is obtaining property or other consideration from another, with his consent, induced by a wrongful use of force or fear, or under color of official right (Cal. Penal Code § 518); robbery, by contrast, is a taking against the victim's will.", "evidence": "Grep『xtortion|blackmail|敲诈|勒索|§ 518|§ 519|§ 524』遍查 content/criminal：定义只在 C-2 第 283 行一段和第 287–295 行的比较表；其余命中是 C-1 第 854–873 行合并盗窃罪的列举、C-3 绑架赎金、D-2 被害人不是共犯、J-1 例题。C-2 的 5 行英文（第 12、354、681、856、1042 行）都不涉及敲诈勒索，07:13 UTC 复查『^> .*extort』为 0；『加州的抢劫罪』框（第 331 行）没有 § 518。加州条文凭记忆，无法联网核对。", "lens": "essay"}, {"file": "C-2", "code": "C.4", "topic": "以暴力讨债能否援用权利主张：多数规则的归属与 F.7 不一致", "kind": "contradiction", "severity": "low", "detail": "C.4 写「以暴力讨要欠款能否援用这种权利主张（claim of right），各州做法不一，不少法院已不允许」。F.7（F-2）写「债权人用暴力从债务人身上拿钱抵债则不同。普通法传统上同样认为他没有抢劫的故意；现代多数州为了遏制暴力的私力救济，不再允许以此否定抢劫罪（见 [[C.4]]）」，并把 C.4 当作出处。被引用的 C.4 既没有说普通法传统上允许，也没有说现代多数州不允许，两处归属强弱不同。C.4 应改成与 F.7 相同的表述：「取回行为人真诚地相信属于自己的特定财物的，权利主张否定抢劫的故意；为抵债而以暴力强取他人钱物的，普通法传统上同样允许这一主张，现代多数州已不允许」。C.4 加州框（*People v. Tufunga*：只适用于取回特定财物，不适用于讨债）与 F.7 加州框一致，不必改。", "evidence": "读了 C-2 [C.4] 规则说明段和加州框、F-2 [F.7]「权利主张」段和加州框、C-1 [C.1] 权利主张段、B-1 [B.1(a)]、[B.2] 关于权利主张否定基础重罪的两处。", "lens": "consistency"}, {"file": "C-2", "code": "", "topic": "全书术语译名统一（总编决定）", "kind": "contradiction", "severity": "medium", "lens": "terms", "detail": "全书七科的术语译名已经统一，下列术语在本文件里还有旧的译法，请改为统一的译名：指这一法律概念的地方都改（标题、规则框、正文、例题、图表、表格），第一次出现处写成“**译名**（English）”；作普通词语使用的不改；改后读一遍上下文，句子要通顺。术语表 content/glossary/criminal.tsv 已按决定更新，以它为准。\n- recklessness / recklessly：全书统一译作“鲁莽”。本文件 第 1168 行“轻率”、第 1199 行“轻率”、第 1295 行“轻率”、第 1299 行“轻率”、第 1307 行“轻率”、第 1309 行“轻率”、第 1314 行“轻率”、第 1356 行“轻率”、第 1366 行“轻率”、第 1374 行“轻率”。理由：既定译名。criminal 正文里的“轻率”经逐章抽查都是 reckless 义（包括 Franks 案的“轻率地不顾真相”），统一改“鲁莽”；术语表 Recklessly、Reckless Crime 两行相应改。只在 criminal 里查找：civpro 的“轻率”是 frivolous，torts C-4“轻率、鲁莽的程度”是普通用语，都不改。\n- initial aggressor / first aggressor：全书统一译作“最初侵害人”。本文件 第 919 行“最初的挑衅者”、第 931 行“最初的挑衅者”。理由：采纳两位审稿人的意见。aggressor 是先使用或威胁使用不法武力的人，不是“挑衅”的人；“挑衅”在本书专指 provocation（充分挑衅、激情杀人），criminal B-1 里这个意义上的“挑衅者”不动。“侵害人”与中文刑法“不法侵害人”相应，含义准确。criminal F-1 里单用的“挑衅者”指 aggressor 的（已列出）一并改；evidence 里 FRE 404(a)(2)(C) 的 first aggressor 是同一概念，术语处写“最初侵害人”，叙事中的“先动手”可以保留。criminal、torts 术语表相应改。\n- self-defense：全书统一译作“自卫”。本文件 第 919 行“正当防卫”、第 933 行“正当防卫”、第 1197 行“正当防卫”、第 1215 行“正当防卫”。理由：中国刑法的“正当防卫”包括为他人、为财产和为公共利益的防卫，范围比美国法的 self-defense 宽，用它会与固有术语混淆；torts 和 criminal 的 Imperfect Self-Defense（不完全自卫）已经用“自卫”。criminal、evidence 正文的“正当防卫”改“自卫”，criminal 术语表相应改，标题 F.1 等同步。例外：讲中国法的几处保留“正当防卫”——criminal A-1 和 N-1“被告人主张正当防卫、精神病等事由”、F-1“属于正当防卫，不负刑事责任（《刑法》第 20 条）”，以及 torts B-1 的中国法对照。\n- sexual assault：全书统一译作“性侵”。本文件 第 984 行“性侵害”、第 993 行“性侵害”。理由：正文 86 处作“性侵”，13 处作“性侵害”，取多数；criminal C-2 作为罪名处写“性侵罪”。"}], "F-1": [{"file": "F-1", "code": "F 章首", "topic": "未成年（Infancy）：只在章首有普通法三档年龄，没有英文规则表述和加州规则", "kind": "thin", "severity": "low", "detail": "官方提纲在 Criminal Responsibility 下单列 Infancy。教材只在 F 章章首『#### 未成年』写了普通法的三档年龄和一句『现代各州大多以成文法另定年龄界线，并把未成年人的案件交给少年法院处理』：没有英文规则表述，没有加州规则；章首『本章涉及的加州规则』框和 F-2 各节也没有提到。建议在该小标题下补英文规则句，并在章首加州框里补加州规则（如要给它规则框，可在 F-2 章末新增 F.10『未成年 | Infancy』）。英文：> At common law, a child under seven is conclusively presumed incapable of committing a crime; a child between seven and fourteen is rebuttably presumed incapable, and the prosecution may rebut the presumption by proving that the child understood the nature and wrongfulness of the act; a child of fourteen or older is treated as an adult. Most states now set the age of criminal responsibility by statute and send minors' cases to juvenile court. 加州（凭记忆，请核对条文）：加州没有 7 岁这一档。Cal. Penal Code § 26 第一项规定，未满 14 岁的儿童不具有犯罪能力，除非有清楚的证据（clear proof）证明他在行为时知道其不法性；这一证明须达到清楚且令人信服的程度，不要求排除合理怀疑（In re Manuel L. (1994) 7 Cal.4th 229），法院考虑儿童的年龄、经历、理解力和行为前后的表现（例如藏匿、说谎），年龄越接近 14 岁越容易认定。这一规定同样适用于少年法院的程序（In re Gladys R. (1970) 1 Cal.3d 855）。少年法院对 12 岁至 17 岁的人的犯罪行为有管辖权；未满 12 岁的，只有被控谋杀或以暴力实施的特定性犯罪时才受少年法院管辖（Cal. Welf. & Inst. Code § 602，2019 年起）。移送成人刑事法院须经少年法院的移送听证，原则上限于行为时已满 16 岁的人（§ 707；2016 年第 57 号提案和 2018 年 SB 1391，O.G. v. Superior Court (2021) 11 Cal.5th 82 维持）。英文：> Unlike the common law, California has no conclusive presumption for children under seven: a child under 14 is incapable of committing a crime absent clear proof that at the time of the act the child knew its wrongfulness (Cal. Penal Code § 26).", "evidence": "Grep『未成年|infancy|§ 26|Manuel|Gladys|§ 602|少年法院』于 F-1、F-2、A-1、A-2：未成年抗辩只在 F-1 第 123–131 行；§ 26 在全科只用于无意识（A-1 第 449 行）、胁迫（F-1 第 351 行）和事实认识错误（F-2 第 751 行）。F-1 的 8 行英文都不涉及未成年，07:13 UTC 复查『^> .*(infan|under seven)』为 0；F-1 第 184 行章首加州框只列精神失常、胁迫、醉态三项。加州部分凭记忆，无法联网核对。", "lens": "essay"}, {"file": "F-1", "code": "F.3", "topic": "不可抗拒冲动检验与责任能力减弱（diminished capacity）没有英文规则表述；diminished capacity 的译名在 F-1 与 F-2 不一致", "kind": "thin", "severity": "low", "detail": "（1）官方提纲在精神失常下列出四种检验。F.3 的规则框（中英文）只写了 M'Naghten 和 MPC，F.3(a) 的规则框写了 Durham；不可抗拒冲动检验只有『#### 四种检验』下的一段中文，没有英文规则表述。建议补：> Under the irresistible impulse test, a defendant is not guilty by reason of insanity if, because of a mental disease or defect, he was unable to control his conduct or to conform it to the law, even though he knew the act was wrong. The impulse need not be sudden; jurisdictions that use the test apply it as a supplement to M'Naghten. （2）官方提纲在 Exculpation 下列有 Diminished capacity or responsibility。教材在『#### 精神疾病证据的其他用途』有准确的中文说明（一般只否定特定故意、MPC § 4.02(1)、Clark v. Arizona、加州已废除），但没有英文规则句。建议补：> In jurisdictions that recognize diminished capacity, evidence of a mental disease or defect short of insanity is admissible to show that the defendant did not form the mental state required for the offense, usually only a specific intent, so that, for example, first-degree murder is reduced to second-degree murder. A state may confine such evidence to the insanity defense (*Clark v. Arizona*). 加州框的英文：> California has abolished the defense of diminished capacity; evidence of mental disease or defect is admissible only on whether the defendant actually formed a required specific intent, premeditated, deliberated, or harbored malice (Cal. Penal Code §§ 25(a), 28(a)). （3）译名不一致：F-1 正文和『加州的精神失常检验』框把 diminished capacity 译作『责任能力减弱』，F-2 的 F.6 加州框（『加州：实际形成的故意与默示恶意』）译作『减轻责任能力』，术语表 criminal.tsv 没有这一条。请统一为一个译名并收入术语表。", "evidence": "Grep『irresistible|不可抗拒|diminished|责任能力减弱|减轻责任能力』遍查 content/criminal：F-1 第 595 行（不可抗拒冲动，仅中文）、第 649 行和第 666 行（责任能力减弱），F-2 第 323 行（减轻责任能力）；F.3 规则框英文第 508 行、F.3(a) 第 674 行均不含 irresistible impulse 或 diminished capacity；07:13 UTC 复查 F-1『^> .*(irresistible|diminished)』为 0；Grep glossary/criminal.tsv『capacity』为 0，只有 Irresistible Impulse Test 一条。", "lens": "essay"}, {"file": "F-1", "code": "F.5", "topic": "防卫住宅（Defense of dwelling）：何时可以使用致命武力没有英文规则表述，规则框只有『不得为保护财产使用致命武力』", "kind": "thin", "severity": "low", "detail": "官方提纲把 Defense of dwelling 与 Defense of property 并列。F.5『#### 住宅』的中文说明准确（现代规则的两种情形、MPC § 3.06(3)(d)、深夜破门而入的例题），但 F.5 规则框的英文只有『never deadly force solely to protect property』，防卫住宅何时可以使用致命武力没有英文规则表述，读者只背规则框的话，会把住宅案件也写成一律不得使用致命武力。建议在『#### 住宅』第一段后补（或并入规则框）：> A person may use reasonable nondeadly force to prevent or end an unlawful entry into his dwelling. Deadly force is justified only if the entry is violent or tumultuous and the occupant reasonably believes deadly force is necessary to prevent a personal attack on himself or another in the dwelling, or if he reasonably believes it is necessary to prevent the intruder from committing a felony in the dwelling. 同时在此处加一句指向 F.4(b)『加州的自卫规则』框的交叉引用（该框已写 Cal. Penal Code § 198.5 的推定）。术语表没有 defense of habitation，一并补上。", "evidence": "读 F-1 第 1225–1284 行：规则框英文（第 1230 行）只有防卫财产、防止犯罪、执法武力三句；『#### 住宅』第 1272–1282 行只有中文；07:13 UTC 复查『^> .*(dwelling|habitation)』为 0；Grep glossary/criminal.tsv『habitation』为 0（只有 Dwelling 住宅）。", "lens": "essay"}, {"file": "F-1", "code": "F.5", "topic": "以武力抵抗不合法的逮捕：规则归属与 F.7 不一致", "kind": "contradiction", "severity": "low", "detail": "F.5「抵抗逮捕」把「明知对方是警察的，即使逮捕不合法也不得以武力抵抗」归为「MPC 与许多州」（对照图的栏目标题、第二条要点、示例分析「按 MPC 和许多州的规则」），没有说明哪一种是多数规则，只说「题目通常会指明适用哪一种规则」。F.7（F-2）却写「普通法允许用非致命武力抗拒非法逮捕，现代多数州已不允许（见 [[F.5]]）」。F.5 应与之一致：把「MPC 与许多州」改为「MPC 与现代多数州」，并补一句「题目没有指明的，按多数规则：明知对方是正在执行逮捕的警察的，不得以武力抵抗不合法的逮捕，警察使用过度武力时仍可自卫」。传统普通法一栏（可用合理的非致命武力抵抗）两处一致。", "evidence": "读了 F-1 [F.5]「以武力抵抗不合法的逮捕」图、三条要点、两个示例和加州框（*People v. Curtis*），以及 F-2 [F.7] 示例分析末句；B-1 [B.3(a)]「遭到非法逮捕（部分州）」和 A-1 [A.3] 的挑衅清单与此无冲突。", "lens": "consistency"}, {"file": "F-1", "code": "", "topic": "全书术语译名统一（总编决定）", "kind": "contradiction", "severity": "medium", "lens": "terms", "detail": "全书七科的术语译名已经统一，下列术语在本文件里还有旧的译法，请改为统一的译名：指这一法律概念的地方都改（标题、规则框、正文、例题、图表、表格），第一次出现处写成“**译名**（English）”；作普通词语使用的不改；改后读一遍上下文，句子要通顺。术语表 content/glossary/criminal.tsv 已按决定更新，以它为准。\n- recklessness / recklessly：全书统一译作“鲁莽”。本文件 第 203 行“轻率”、第 216 行“轻率”、第 249 行“轻率”、第 254 行“轻率”、第 257 行“轻率”、第 344 行“轻率”、第 437 行“轻率”、第 496 行“轻率”、第 924 行“轻率”、第 1126 行“轻率”、第 1236 行“轻率”、第 1259 行“轻率” 等共 14 处。理由：既定译名。criminal 正文里的“轻率”经逐章抽查都是 reckless 义（包括 Franks 案的“轻率地不顾真相”），统一改“鲁莽”；术语表 Recklessly、Reckless Crime 两行相应改。只在 criminal 里查找：civpro 的“轻率”是 frivolous，torts C-4“轻率、鲁莽的程度”是普通用语，都不改。\n- initial aggressor / first aggressor：全书统一译作“最初侵害人”。本文件 第 187 行“最初的挑衅者”、第 841 行“最初的挑衅者”、第 855 行“最初的挑衅者”、第 899 行“最初的挑衅者”、第 962 行“最初的挑衅者”、第 965 行“最初的挑衅者”、第 1000 行“最初的挑衅者”、第 1027 行“最初的挑衅者”、第 1029 行“最初的挑衅者”、第 1031 行“最初的挑衅者”、第 1040 行“最初的挑衅者”、第 1045 行“最初的挑衅者” 等共 26 处。理由：采纳两位审稿人的意见。aggressor 是先使用或威胁使用不法武力的人，不是“挑衅”的人；“挑衅”在本书专指 provocation（充分挑衅、激情杀人），criminal B-1 里这个意义上的“挑衅者”不动。“侵害人”与中文刑法“不法侵害人”相应，含义准确。criminal F-1 里单用的“挑衅者”指 aggressor 的（已列出）一并改；evidence 里 FRE 404(a)(2)(C) 的 first aggressor 是同一概念，术语处写“最初侵害人”，叙事中的“先动手”可以保留。criminal、torts 术语表相应改。\n- self-defense：全书统一译作“自卫”。本文件 第 10 行“正当防卫”、第 26 行“正当防卫”、第 63 行“正当防卫”、第 85 行“正当防卫”、第 89 行“正当防卫”、第 102 行“正当防卫”、第 113 行“正当防卫”、第 114 行“正当防卫”、第 160 行“正当防卫”、第 187 行“正当防卫”、第 189 行“正当防卫”、第 838 行“正当防卫” 等共 58 处。理由：中国刑法的“正当防卫”包括为他人、为财产和为公共利益的防卫，范围比美国法的 self-defense 宽，用它会与固有术语混淆；torts 和 criminal 的 Imperfect Self-Defense（不完全自卫）已经用“自卫”。criminal、evidence 正文的“正当防卫”改“自卫”，criminal 术语表相应改，标题 F.1 等同步。例外：讲中国法的几处保留“正当防卫”——criminal A-1 和 N-1“被告人主张正当防卫、精神病等事由”、F-1“属于正当防卫，不负刑事责任（《刑法》第 20 条）”，以及 torts B-1 的中国法对照。\n- defense of property：全书统一译作“防卫财产”。本文件 第 1299 行“保护财产”、第 1319 行“保护财产”、第 1347 行“保护财产”、第 1362 行“保护财产”、第 1370 行“保护财产”、第 1375 行“保护财产”、第 1425 行“保护财产”、第 1596 行“保护财产”、第 1597 行“保护财产”、第 1610 行“保护财产”。理由：与 criminal 术语表统一为“防卫财产”。torts 41 处、criminal F-1 9 处“保护财产”全部是这一特权的名称，直接替换；torts 术语表相应改。\n- retrial：全书统一译作“重新审判”。本文件 第 689 行“再审；这”。理由：采纳审稿人的意见。“再审”在中国法里专指对生效裁判的审判监督程序，criminal M-1 的中国法对照正是在这个意义上用它；美国法的 retrial 是审判无效或者定罪被撤销之后重新开庭，译“重新审判”（正文已有 34 处，图表等处可简作“重审”）。criminal 里指 retrial 的“再审”（主要在 M-1，约 140 处，如“可以再审”“不得再审”“能否再审”）改“重新审判”，标题 M.1(a) 同步；查找串是带前后文的片段，只匹配这一含义。不改的：M-1、N-1 中国法对照里的“再审”，以及“不再审理”这类普通用语；其他各科的“再审”多是“不再审查”“再审理一次”或中国法的再审，不在此列。criminal 术语表新增 Retrial。\n- voluntary / involuntary intoxication：全书统一译作“自愿醉态”；voluntary intoxication用“自愿醉态”；involuntary intoxication用“非自愿醉态”。本文件 第 563 行“自愿醉酒”。理由：criminal 术语表作“自愿醉态”“非自愿醉态”（正文 175 处“醉态”）：intoxication 包括酒精以外的药物。criminal A-1、F-1、F-2 和 torts C-1、C-4、D-1 的“自愿醉酒”“非自愿醉酒”改从之（查找串同时匹配“非自愿醉酒”）。叙事里的“醉酒驾车”“喝醉”不改。\n- sexual assault：全书统一译作“性侵”。本文件 第 520 行“性侵害”。理由：正文 86 处作“性侵”，13 处作“性侵害”，取多数；criminal C-2 作为罪名处写“性侵罪”。"}, {"file": "F-1", "code": "", "topic": "术语与术语表不一致（检查工具发现）", "kind": "contradiction", "severity": "low", "lens": "terms", "detail": "检查工具发现本文件里下列“中文（English）”的中文与术语表或全科其他地方不一致。逐条判断：确实是同一概念的两种译法，就改成术语表的译名；只是句子里碰巧出现在括号前面的别的词，或者有意换一种说法解释这个术语，就不改，写明理由。\n- 第 1029 行：“…最初的挑衅者（Initial Aggressor）”，术语表作“最初侵害人”。原文：**最初的挑衅者**（initial aggressor）是首先使用或者威胁使用不法武力、挑起冲突的人。他原则上不能主张正当防卫，因为对方的反击是正当的。仅仅出言辱骂不使人成为最初\n- 第 862 行：“…正当防卫（Self-Defense）”，术语表作“自卫”。原文：**正当防卫**（self-defense）和**为他人防卫**（defense of others）是正当化事由，也是完全抗辩：成立的，被告对所控的杀人罪、殴击罪等不负任何责任。"}], "N-1": [{"file": "N-1", "code": "N.1(a)", "topic": "无罪推定（Presumption of innocence）：规则框未涵盖，没有英文规则表述", "kind": "thin", "severity": "low", "detail": "官方提纲在第十四修正案下单列 Presumption of innocence。N.1(a)『#### 无罪推定』的中文说明准确（两层含义、Taylor v. Kentucky、Kentucky v. Whorton、Estelle v. Williams、Deck v. Missouri），但 N.1 和 N.1(a) 的规则框（中英文）都只讲证明责任，无罪推定没有英文规则表述；术语表也没有这一条。建议在该小标题下补：> The presumption of innocence, a basic component of a fair trial under the Due Process Clause, places the burden of proof on the prosecution and forbids the jury to infer guilt from the defendant's arrest, indictment, or custody. The State may not compel a defendant to stand trial before a jury in identifiable prison clothing (*Estelle v. Williams*) or in visible shackles, absent an essential state interest specific to that defendant, such as courtroom security (*Deck v. Missouri*). L 章章首『其他审判保障』表里也有囚服和戒具一行，两处互加交叉引用。加州框（『加州：合理怀疑的定义与抗辩的分配』）已写 Cal. Penal Code § 1096 规定无罪推定，无须再补。", "evidence": "读 N-1 第 141–172 行：『#### 无罪推定』第 153–159 行只有中文；N-1 的 4 行英文（第 58、113、355、523 行）都不含 presumption of innocence，07:13 UTC 复查『^> .*presumption of innocence』为 0；Grep glossary/criminal.tsv『presumption of innocence』为 0；L-1 章首表格第 101 行有囚服、戒具一行。", "lens": "essay"}, {"file": "N-1", "code": "N.1(a)", "topic": "attendant circumstances 写作「附随情状」，与 A.1、术语表的「附随情况」不一致", "kind": "wrong", "severity": "low", "detail": "两处需要修改。N.1 之前的章首分析步骤第 1 步写「把行为、结果、附随情状和犯意逐项列出（见 [[A.1]]）」；N.1(a) 写「“每一项要件”包括行为、结果、因果关系、附随情状和犯意（见 [[A.1]]）」。这两句所引的 A.1，以及 A.5、D.1 和术语表（Attendant Circumstances → 附随情况），都作「附随情况」。两处应改为「附随情况」。", "evidence": "grep：「附随情况」A-1 10 处、A-2 8 处、D-1 3 处；「附随情状」仅 N-1 2 处；glossary 第 34 行。", "lens": "consistency"}, {"file": "N-1", "code": "N.1(b)", "topic": "permissive 在同一节内有「允许性」「许可性」两种译法", "kind": "wrong", "severity": "low", "detail": "N.1(b) 的定义和对照表用「允许性推论（permissive inference）」，本节「允许性」共 11 处，A.1 也用「允许性」。同节另有三处写「许可性」：「推论是许可性的，并不当然合宪」（*Leary* 之后）、「别处又没有说明它只是许可性的，就是强制性推定」、「只有明确说明该推定仅是许可性的才可以（*Francis v. Franklin*）」。这三处应统一为「允许性」。", "evidence": "grep：「允许性」A-1 1 处、N-1 11 处；「许可性」N-1 3 处，均在 N.1(b)。Sandstrom、Francis v. Franklin、Rose v. Clark、Carella 在 A-1、N-1、O-1 的描述核对一致。", "lens": "consistency"}, {"file": "N-1", "code": "N.1", "topic": "Apprendi 规则的例外写作「前科」，与 L.1、术语表的「先前定罪」不一致", "kind": "wrong", "severity": "low", "detail": "N.1 证明标准处写「但是，除前科以外，凡提高法定最高刑或者法定最低刑的事实，不论法条把它叫作要件还是量刑因素，都要交陪审团排除合理怀疑地认定（*Apprendi v. New Jersey*、*Alleyne v. United States*，见 [[L.1]]）」。这句所引的 L.1 在规则框和正文里把该例外定为「**先前定罪**（prior conviction）」「除先前定罪这一事实以外」，术语表同（Prior Conviction → 先前定罪）。此处应改为「除先前定罪这一事实以外」。规则内容（最高刑依 Apprendi、最低刑依 Alleyne）两处一致。", "evidence": "grep「除前科|前科以外」：N-1 [N.1] 1 处；「先前定罪」L-1 10 处；glossary 第 285 行。", "lens": "consistency"}, {"file": "N-1", "code": "", "topic": "全书术语译名统一（总编决定）", "kind": "contradiction", "severity": "medium", "lens": "terms", "detail": "全书七科的术语译名已经统一，下列术语在本文件里还有旧的译法，请改为统一的译名：指这一法律概念的地方都改（标题、规则框、正文、例题、图表、表格），第一次出现处写成“**译名**（English）”；作普通词语使用的不改；改后读一遍上下文，句子要通顺。术语表 content/glossary/criminal.tsv 已按决定更新，以它为准。\n- self-defense：全书统一译作“自卫”。本文件 第 128 行“正当防卫”、第 243 行“正当防卫”、第 245 行“正当防卫”、第 256 行“正当防卫”、第 258 行“正当防卫”、第 309 行“正当防卫”、第 313 行“正当防卫”、第 314 行“正当防卫”、第 316 行“正当防卫”、第 321 行“正当防卫”、第 337 行“正当防卫”、第 367 行“正当防卫” 等共 14 处。理由：中国刑法的“正当防卫”包括为他人、为财产和为公共利益的防卫，范围比美国法的 self-defense 宽，用它会与固有术语混淆；torts 和 criminal 的 Imperfect Self-Defense（不完全自卫）已经用“自卫”。criminal、evidence 正文的“正当防卫”改“自卫”，criminal 术语表相应改，标题 F.1 等同步。例外：讲中国法的几处保留“正当防卫”——criminal A-1 和 N-1“被告人主张正当防卫、精神病等事由”、F-1“属于正当防卫，不负刑事责任（《刑法》第 20 条）”，以及 torts B-1 的中国法对照。\n- burden of proof（conlaw、contracts、property、torts 正文）：全书统一译作“证明责任”。本文件 第 764 行“举证责任”。理由：各科术语表和绝大多数正文用“证明责任”；它包括提出证据的责任和说服责任两层，“举证责任”只相当于前者。这四科里的“举证责任”都在讲美国法，直接替换。\n- retrial：全书统一译作“重新审判”。本文件 第 676 行“以再审”、第 682 行“以再审”、第 690 行“以再审”、第 694 行“以再审”、第 699 行“以再审”、第 738 行“以再审”、第 746 行“以再审”、第 670 行“\"不得再审”、第 10 行“再审见”、第 51 行“得再审。”、第 697 行“得再审。”、第 10 行“能否再审” 等共 37 处。理由：采纳审稿人的意见。“再审”在中国法里专指对生效裁判的审判监督程序，criminal M-1 的中国法对照正是在这个意义上用它；美国法的 retrial 是审判无效或者定罪被撤销之后重新开庭，译“重新审判”（正文已有 34 处，图表等处可简作“重审”）。criminal 里指 retrial 的“再审”（主要在 M-1，约 140 处，如“可以再审”“不得再审”“能否再审”）改“重新审判”，标题 M.1(a) 同步；查找串是带前后文的片段，只匹配这一含义。不改的：M-1、N-1 中国法对照里的“再审”，以及“不再审理”这类普通用语；其他各科的“再审”多是“不再审查”“再审理一次”或中国法的再审，不在此列。criminal 术语表新增 Retrial。"}], "D-2": [{"file": "D-2", "code": "D.5", "topic": "proximity test 的译名与术语表不一致（随 D.1 一并修改）", "kind": "wrong", "severity": "low", "detail": "D.5「雇卧底杀害前妻」示例写「某州对未遂采普通法的接近标准，对共谋采双边说」，其后的总结句写「普通法的接近标准要求行为危险地接近既遂，MPC 的实质步骤标准要求有力印证犯意的步骤（见 [[D.1]]）」。这两处应随 D.1 改为术语表的「接近检验」和「实质步骤检验」。", "evidence": "grep「接近标准」：D-2 仅这 2 处，均在 D.5；glossary 第 293 行。", "lens": "consistency"}]}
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
