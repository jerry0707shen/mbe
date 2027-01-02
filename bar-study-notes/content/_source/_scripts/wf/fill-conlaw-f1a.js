export const meta = {
  name: 'fill-conlaw-f1a',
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
const cfg = {"subject": "conlaw", "subjectName": "宪法", "caRequired": false, "files": [{"name": "A-1", "codes": ["A.1", "A.2", "A.3", "A.4"], "title": "联邦法院管辖权的宪法限制", "next": "A.5"}, {"name": "B-1", "codes": ["B.1", "B.1(a)", "B.1(b)", "B.2", "B.2(a)", "B.3"], "title": "可诉性", "next": "B.4"}, {"name": "C-1", "codes": ["C.1", "C.2", "C.3", "C.4", "C.5", "C.6"], "title": "国会的权力", "next": "C.7"}, {"name": "D-1", "codes": ["D.1", "D.2", "D.3", "D.4"], "title": "总统的权力", "next": "D.5"}, {"name": "E-1", "codes": ["E.1", "E.2", "E.3", "E.4"], "title": "联邦各分支之间的关系", "next": "E.5"}, {"name": "F-1", "codes": ["F.1", "F.2"], "title": "政府间豁免", "next": "F.3"}, {"name": "G-1", "codes": ["G.1", "G.1(a)", "G.1(b)", "G.2"], "title": "联邦制对州权力的限制", "next": ""}, {"name": "G-2", "codes": ["G.3", "G.4"], "title": "联邦制对州权力的限制", "next": "G.5"}, {"name": "H-1", "codes": ["H.1"], "title": "纳入原则", "next": "H.2"}, {"name": "I-1", "codes": ["I.1"], "title": "州行为要件", "next": "I.2"}, {"name": "J-1", "codes": ["J.1", "J.1(a)", "J.2", "J.3"], "title": "正当程序（第五与第十四修正案）", "next": "J.4"}, {"name": "K-1", "codes": ["K.1", "K.2", "K.3"], "title": "平等保护（第五与第十四修正案）", "next": "K.4"}, {"name": "L-1", "codes": ["L.1", "L.1(a)", "L.1(b)"], "title": "征收（第五修正案）", "next": "L.2"}, {"name": "M-1", "codes": ["M.1", "M.2", "M.3", "M.4", "M.4(a)", "M.4(b)", "M.5", "M.6"], "title": "其他保护", "next": "M.7"}, {"name": "N-1", "codes": ["N.1", "N.2"], "title": "宗教自由（第一修正案）", "next": "N.3"}, {"name": "O-1", "codes": ["O.1", "O.2", "O.3", "O.4", "O.4(a)", "O.4(b)"], "title": "言论自由（第一修正案）", "next": ""}, {"name": "O-2", "codes": ["O.5", "O.6", "O.7", "O.8", "O.9", "O.10", "O.11", "O.12"], "title": "言论自由（第一修正案）", "next": ""}, {"name": "O-3", "codes": ["O.13", "O.14", "O.14(a)", "O.15"], "title": "言论自由（第一修正案）", "next": "O.16"}, {"name": "P-1", "codes": ["P.1", "P.1(a)", "P.2", "P.3"], "title": "新闻自由（第一修正案）", "next": "P.4"}, {"name": "Q-1", "codes": ["Q.1", "Q.2"], "title": "结社自由（第一修正案）", "next": "Q.3"}], "fillOnly": true}
const units = [{"subject": "conlaw", "subjectName": "宪法", "name": "J-1", "chapter": "J", "code": "J", "title": "正当程序（第五与第十四修正案）", "en": "Due Process (Fifth and Fourteenth Amendments)", "part": 1, "parts": 1, "codes": ["J.1", "J.1(a)", "J.2", "J.3"], "next": "J.4", "overview": false}, {"subject": "conlaw", "subjectName": "宪法", "name": "M-1", "chapter": "M", "code": "M", "title": "其他保护", "en": "Other Constitutional Protections", "part": 1, "parts": 1, "codes": ["M.1", "M.2", "M.3", "M.4", "M.4(a)", "M.4(b)", "M.5", "M.6"], "next": "M.7", "overview": false}, {"subject": "conlaw", "subjectName": "宪法", "name": "B-1", "chapter": "B", "code": "B", "title": "可诉性", "en": "Justiciability", "part": 1, "parts": 1, "codes": ["B.1", "B.1(a)", "B.1(b)", "B.2", "B.2(a)", "B.3"], "next": "B.4", "overview": false}, {"subject": "conlaw", "subjectName": "宪法", "name": "I-1", "chapter": "I", "code": "I", "title": "州行为要件", "en": "State Action Requirement", "part": 1, "parts": 1, "codes": ["I.1"], "next": "I.2", "overview": false}, {"subject": "conlaw", "subjectName": "宪法", "name": "O-3", "chapter": "O", "code": "O", "title": "言论自由（第一修正案）", "en": "Freedom of Speech (First Amendment)", "part": 3, "parts": 3, "codes": ["O.13", "O.14", "O.14(a)", "O.15"], "next": "O.16", "overview": false}]
const GAPS = {"M-1": [{"file": "M-1", "code": "M.2", "topic": "第十四修正案公民身份条款（官方提纲 VII.D.1）只有一句，且缺 2026 年 6 月 30 日的 Trump v. Barbara", "kind": "thin", "severity": "high", "detail": "教材只在 C.5 讲归化权时有一句（C-1 第 968 行：在美国出生或归化并受其管辖的人是公民，非自愿不得取消国籍，Afroyim）。讲第十四修正案的 J、K、M 各章都没有这一条款，M.2 列举「美国公民身份的权利」之前也没有说明谁是公民。建议在 M.2 正文「美国公民身份的权利」之前加一小节「公民身份条款」，C.5 那一句改为指向这里。应写入：\n（1）条文与目的。第十四修正案第 1 款第一句：凡在合众国出生或归化、并受其管辖的人，都是合众国公民和其居住州的公民。它推翻了 Dred Scott v. Sandford（非洲人后裔不能成为公民），把公民身份的取得写进宪法，国会立法、总统命令和州法都不能改变。\n（2）出生取得的两个要件：在美国境内出生；出生时受美国管辖。United States v. Wong Kim Ark (1898)：父母是中国臣民、在美国有住所且不是外交人员的，其在旧金山出生的子女是美国公民。「受其管辖」排除的只有：外国外交官的子女、外国公船上出生的人、敌国占领军在占领区内所生的子女，以及历史上效忠部落的印第安人（Elk v. Wilkins, 1884；1924 年以后印第安人一律依法律取得公民身份，8 U.S.C. § 1401(b)）。\n（3）新判例（教材未收）。Trump v. Barbara（2026 年 6 月 30 日）认定第 14160 号行政命令无效。该命令试图否认两类在美出生子女的公民身份：母亲非法居留，或者母亲合法但临时居留，而父亲又不是公民或永久居民。法院沿用 Wong Kim Ark，认定公民身份条款及于父母临时居留或非法居留者在美国出生的子女。据检索到的报道，首席大法官 Roberts 执笔，Thomas、Alito、Gorsuch 反对，Kavanaugh 另以联邦法律（8 U.S.C. § 1401）为依据发表意见；各家对票数的说法不一（6:3 或 5:1:3）。我没能打开判决原文，落笔前请按判决书核对票数、各意见的依据和对「受其管辖」的表述。\n（4）州公民身份。美国公民在哪个州居住就是哪个州的公民，州不能拒绝承认，也不能按居住时间长短把公民分等（与本节 Saenz v. Roe 衔接）。\n（5）公民身份的丧失。国会不能违背本人意愿剥夺依本条款取得的公民身份（Afroyim v. Rusk, 1967：在外国选举中投票不丧失国籍）；政府须证明本人自愿实施了放弃国籍的行为并且有放弃的意图，证明标准可以是优势证据（Vance v. Terrazas, 1980）。以剥夺国籍作为对逃兵的刑罚违反第八修正案（Trop v. Dulles, 1958，相对多数意见）。\n（6）归化公民。与出生公民权利相同，国会不能只对归化公民规定回原籍国连续居住三年即丧失国籍（Schneider v. Rusk, 1964）；宪法上唯一的差别是总统须为生来就是公民的人（Art. II, § 1, cl. 5）。归化是以欺诈、隐瞒重要事实取得或者不符合法定条件的，可以撤销（8 U.S.C. § 1451(a)；Fedorenko v. United States, 1981），政府须以清楚、明确且令人信服的证据证明（Schneiderman v. United States, 1943）；以归化程序中的虚假陈述定罪并撤销归化的，该陈述须对取得公民身份起了作用（Maslenjak v. United States, 2017）。\n（7）在国外出生的人不在本条款之内。美国公民在国外所生的子女只依国会立法取得公民身份，国会可以附加居住等条件，条件不成就的可以丧失（Rogers v. Bellei, 1971）；这类法律不得作性别区分（Sessions v. Morales-Santana，K.1 已收）。\n（8）例题两个、易错点一个。例题一：州法规定父母无合法身份者在本州出生的子女不视为本州公民、不发出生证明——违反公民身份条款。例题二：国会规定加入外国军队者自动丧失国籍——须证明本人有放弃国籍的意图（Afroyim、Terrazas）。易错点：公民身份条款回答谁是公民；特权或豁免条款回答公民有什么权利；平等保护和正当程序条款保护一切「人」，不限公民。", "evidence": "在 content/conlaw 检索「公民身份条款|Citizenship Clause|Wong Kim Ark|Dred Scott|出生公民|Afroyim|Terrazas|Bellei|Barbara|国籍|公民身份」：关于这一条款全科只有 C-1 第 968 行一句；M-1 第 262–300 行（M.2）没有；K-1 第 514 行只在性别分类处提到 Morales-Santana。Trump v. Barbara 的结论来自网络检索，只看到新闻和摘要：[SCOTUSblog 案件页](https://www.scotusblog.com/case-files/cases/trump-v-barbara/)、[JURIST](https://www.jurist.org/news/2026/06/us-supreme-court-rejects-trump-executive-order-limiting-birthright-citizenship/)、[Brookings](https://brookings.edu/articles/supreme-court-upholds-birthright-citizenship-rejects-trump-order)、[CRS Legal Sidebar LSB11468](https://www.everycrsreport.com/files/2026-08-13_LSB11468_c57ee30e88cca795806da1b1f2e11bc6bd7035fe.html)。CRS 简报所在的 www.everycrsreport.com 不在本会话允许访问的网络范围内，要核对原文须在会话的网络设置里放行该主机，或由编辑另行核对。同一轮检索确认 D-1 第 248–284 行对 Trump v. Slaughter、Trump v. Cook（2026 年 6 月 29 日）的表述与报道一致（[Paul Weiss](https://www.paulweiss.com/insights/client-memos/supreme-court-overrules-humphrey-s-executor-but-preserves-the-fed-s-independence)、[NPR](https://www.npr.org/2026/06/29/nx-s1-5816232)），教材收到 6 月 29 日，缺的正是次日这一件。", "lens": "scope"}, {"file": "M-1", "code": "M.5", "topic": "溯及既往的刑事法律：量刑中的强制赔偿是刑罚（Ellingburg v. United States, 2026）", "kind": "outdated", "severity": "medium", "detail": "M.5「刑罚的加重」和「不在禁止之列的法律」所列判例止于 *Peugh*、*Smith v. Doe*，没有 2026 年的 *Ellingburg v. United States*（No. 24-482，2026 年 1 月 20 日，全体一致，Kavanaugh 执笔）。应补：（1）规则：依《强制被害人赔偿法》（Mandatory Victims Restitution Act of 1996，`18 U.S.C. § 3663A`）在量刑时判令被告向被害人支付的赔偿（restitution）是刑罚，受溯及既往的刑事法律禁令约束。第八巡回法院认为这种赔偿是民事救济、不在禁令之内，被撤销。对该法生效（1996 年 4 月 24 日）以前实施的犯罪适用该法，是否确实使被告的负担比行为时的法律更重，发回下级法院审理。（2）判断方法：一项制裁是刑罚还是民事措施，首先是制定法解释问题，看条文和结构（*Smith v. Doe*）。本案的依据：法律把赔偿称为对“犯罪”的“刑罚”（penalty）；只能对被定罪的被告、在量刑时判处，与监禁、罚金并处，轻罪案件中还可以代替其他刑罚；量刑程序中与被告对立的是政府，不是被害人；条文编在美国法典第 18 编的量刑章节，适用刑事程序规则；不履行的，法院可以变更缓刑或监督释放的条件，直至监禁；被害人不能自行启动或和解。（3）双重目的不改变定性：立法既为惩罚又为补偿被害人的，只要条文和结构表明立法机关至少意在惩罚，分析到此为止；只有立法机关意在设立民事制度时，才进入第二步，由挑战者以最清楚的证据证明其目的或效果具有惩罚性（*Kansas v. Hendricks*）。（4）界限：判决没有说一切赔偿立法都是刑罚，也没有说量刑时作出的一切决定都属于刑罚。（5）对照：性犯罪者登记采用明显的民事程序，是民事措施（*Smith v. Doe*）；定罪之后作为刑事程序一部分的没收是刑罚（*United States v. Bajakajian*），独立的对物没收程序是民事制裁。建议在本节“违宪／不违宪”对照图或例题中加一个“事后提高量刑中的强制赔偿”的情形。", "evidence": "检索 Ellingburg、restitution、MVRA、赔偿令、退赔、被害人赔偿 在 content/conlaw/*.md 及其他各科均无命中；content/conlaw/M-1.md 第 1034–1052 行所列判例为 Lindsey、Weaver、Lynce、Peugh、Morales、Garner、Carlton、Galvan、Hendricks、Smith v. Doe、Hopt、Dobbert、Hawker、Gryger。判决核对自 Cornell LII /supremecourt/text/24-482（要旨与判决正文）。", "lens": "mbe"}, {"file": "M-1", "code": "M.5", "topic": "溯及既往的刑事法律：未收 2026 年的 Ellingburg v. United States（赔偿令是刑罚）", "kind": "outdated", "severity": "low", "detail": "M.5 已收 *Peugh*、*Stogner*、*Smith v. Doe*，未收 2026 年 1 月 20 日的 *Ellingburg v. United States*（一致意见）。在“刑罚的加重”列举处或“不在禁止之列的法律”中“性质上属于民事的管制措施”之后加一项：\n刑事判决中依《强制被害人赔偿法》（MVRA，`18 U.S.C. § 3663A`）判处的赔偿令是刑事处罚，受溯及既往条款约束。理由在法律的文字和结构：该法把赔偿称为对犯罪的 penalty；只能对被定罪的被告、在量刑时与监禁和罚金一并判处；对方当事人是政府而不是被害人，被害人不能自行启动或和解。最高法院只认定它是刑罚，把行为之后制定的赔偿规定适用于此前的犯罪是否违宪，发回下级法院判断。判断某项制裁是刑罚还是民事措施，仍从法律的文字和结构入手（*Smith v. Doe*）。\n英文：Restitution imposed under the Mandatory Victims Restitution Act is criminal punishment for purposes of the Ex Post Facto Clause.", "evidence": "grep “Ellingburg” 在 conlaw、civpro、criminal 三科均 0 次；M-1.md:982–1110（M.5 的类型、刑罚的加重、不在禁止之列的法律）读过。在 LII（/supremecourt/text/24-482）读了判决提要并核对日期和要旨。", "lens": "essay"}, {"file": "M-1", "code": "M.1", "topic": "“公共关切的事项”与术语表的“公共关切事项”不一致", "kind": "contradiction", "severity": "low", "detail": "M.1 例题“被辞退的州雇员”写“向联邦机关举报违法涉及公共关切的事项（见 [[O.12]]）”，M.6 表“违宪条件原则在各领域的体现”写“不得因雇员就公共关切的事项发言”。术语表为“Matter of Public Concern 公共关切事项”，O.12 和 P 章 54 处都写“公共关切事项”。应把这两处改为“公共关切事项”。", "evidence": "M-1.md 第135、1243行；glossary/conlaw.tsv 第161行；O-2.md 20 处、P-1.md 33 处、O-1.md 1 处“公共关切事项”。", "lens": "consistency"}, {"file": "M-1", "code": "", "topic": "全书术语译名统一（总编决定）", "kind": "contradiction", "severity": "medium", "lens": "terms", "detail": "全书七科的术语译名已经统一，下列术语在本文件里还有旧的译法，请改为统一的译名：指这一法律概念的地方都改（标题、规则框、正文、例题、图表、表格），第一次出现处写成“**译名**（English）”；作普通词语使用的不改；改后读一遍上下文，句子要通顺。术语表 content/glossary/conlaw.tsv 已按决定更新，以它为准。\n- subpoena（conlaw 正文）：全书统一译作“传唤令”。本文件 第 526 行“传票”。理由：civpro、evidence 术语表以“传唤令”译 subpoena，“传票”留给 summons。conlaw 正文 70 余处“传票”除一处外都指 subpoena（国会调查、大陪审团、州检察长的 subpoena），改“传唤令”，subpoena duces tecum 作“文件传唤令”。例外：M-1“收到传票后没有出庭”指 summons，不改。\n- mortgage：全书统一译作“按揭”。本文件 第 722 行“抵押合同”、第 721 行“农地抵押”、第 722 行“农地抵押”、第 724 行“抵押延期法”、第 830 行“抵押延期法”、第 697 行“抵押物拍卖”、第 713 行“抵押物拍卖”。理由：property 全科以“按揭”译 mortgage（按揭权人、按揭人、止赎）；它在产权理论州移转产权，止赎、衡平赎回权等制度也与中国法的“抵押权”不同，所以不用“抵押”。其他各科提到不动产 mortgage 的地方一并改：抵押（权）改“按揭”，抵押权人改“按揭权人”，抵押贷款改“按揭贷款”，“抵押权的实现”“实现抵押权”改“止赎”，“抵押物拍卖”改“止赎出售”。不改的：contracts F-1 机器、车辆上的动产担保，criminal C-1“卖掉、花掉、送人、抵押”，以及 property J-1、J-2、J-3 讲中国法抵押权的对照段落（所以 property 不在查找范围内）。\n- penalty（合同法）：全书统一译作“惩罚性违约金”。本文件 第 547 行“罚金”、第 1023 行“罚金”、第 1119 行“罚金”。理由：采纳审稿人的意见。“罚金”在中国法里是刑罚，用来译合同里不可执行的 penalty 会混淆；它相对于 liquidated damages“约定违约金”，指数额过高、意在惩罚的违约金，译“惩罚性违约金”。contracts 28 处、property C-2、H-2 的“罚金”改从之；property J-2、J-3 的 prepayment penalty 改“提前还款违约金”（简称处写“违约金”）。合同条款自己写明“罚金”字样的例题（contracts H-2）可保留引号里的原文。例外：property J-2“第八修正案的过度罚金条款”是 fines，不改；conlaw、criminal、civpro 的“罚金”指刑事或法定罚金，不在此列。contracts、property 术语表 Penalty 相应改，property 新增 Prepayment Penalty；标题 contracts H.10 同步。\n- civil commitment：全书统一译作“民事收治”。本文件 第 1109 行“民事收容”。理由：采纳审稿人的意见。civil commitment 是把精神病人或有性侵危险的人送入医疗机构，“收容”使人想到中国已经废止的收容制度，conlaw J-1 的“民事收治”更贴切；两种写法各约 10 处，统一为“民事收治”。“强制收治”是对措施的描述，可以保留。\n- venue：全书统一译作“地区管辖”。本文件 第 453 行“审判地”、第 1111 行“审判地”。理由：采纳审稿人的意见。civpro 以“地区管辖”译 venue（地区不当、地区移转，正文约 200 处），其他科还有 17 处“审判地”“审判地点”：conlaw M-1“审判地不当”改“地区不当”；civpro O-1、T-1、conlaw O-3、P-1、M-1、criminal L-1“变更/改变审判地点”改“地区移转”（必要时补一句“把案件移到别的地区审理”）；criminal A-2、M-1 和 conlaw H-1 的“审判地（点）”改“地区管辖”。"}, {"file": "M-1", "code": "", "topic": "术语与术语表不一致（检查工具发现）", "kind": "contradiction", "severity": "low", "lens": "terms", "detail": "检查工具发现本文件里下列“中文（English）”的中文与术语表或全科其他地方不一致。逐条判断：确实是同一概念的两种译法，就改成术语表的译名；只是句子里碰巧出现在括号前面的别的词，或者有意换一种说法解释这个术语，就不改，写明理由。\n- penalty：全科有几种译法（…罚款 / …对犯罪的处罚），本文件第 1118 行作“…称为对犯罪的处罚”。请用 Grep 看全科的用法，定一个并在本文件统一；别的文件要改的写进 other_files。"}], "J-1": [{"file": "J-1", "code": "J.1", "topic": "第九修正案（官方提纲 VI.I：未列举的人民权利）", "kind": "thin", "severity": "medium", "detail": "全科只有 H.1 纳入表后的半句话（「前者是一条解释规则，列举某些权利不得解释为否定人民保留的其他权利」）；J.1 讲未列举权利的认定时没有提它。建议在 J.1「新权利的认定」开头加一段，并加一个易错点：\n（1）条文。宪法列举某些权利，不得解释为否定或贬低人民保留的其他权利。\n（2）性质。这是一条解释规则，说明《权利法案》的列举不是穷尽的；它本身不创设可以据以起诉的权利，也不说明哪些未列举的权利受保护。最高法院从未单独依据第九修正案宣告法律无效。\n（3）与实质正当程序的关系。未列举的权利是在第五、第十四修正案正当程序条款的「自由」之下认定的，标准是是否深深植根于本国的历史和传统、为有序自由的概念所蕴含（Glucksberg；Dobbs）。Griswold v. Connecticut (1965) 的多数意见把第九修正案与第一、第三、第四、第五修正案并列，作为隐私「晕影」（penumbra）的来源；Goldberg 大法官的协同意见用它说明「自由」不限于前八条修正案列举的权利，同时明言它不是独立的权利来源，也不是经第十四修正案适用于各州。Roe v. Wade 提到下级法院以第九修正案为据，最高法院自己仍把权利放在第十四修正案之下。\n（4）不限制已授予的权力。国会行使的是宪法授予的权力时，以第九、第十修正案为由的抗辩不成立（United Public Workers v. Mitchell, 1947）。\n（5）与第十修正案的区别。第九条讲人民保留的权利，第十条讲未授予联邦的权力保留给各州或人民（F.1）；两者都不发生纳入问题（H.1）。\n（6）易错点。选择题里「该法违反第九修正案」几乎总是错误选项，正确的依据是正当程序条款（实质正当程序）或平等保护条款的基本权利分析。论述题可以用一句话交代第九修正案说明未列举权利的存在，然后转入实质正当程序。", "evidence": "在 content/conlaw 检索「第九修正案|Ninth|未列举|晕影|penumbra|Griswold」：只有 H-1 第 192 行半句；H-1 第 159 行提到未列举的基本权利见 J.1；J-1 第 188、206 行的 Griswold 只作避孕权的判例，没有提第九修正案。", "lens": "scope"}, {"file": "J-1", "code": "J.3", "topic": "民事没收扣押动产之后的程序：及时的没收听证即可，不必另设初步听证（Culley v. Marshall, 2024）", "kind": "outdated", "severity": "low", "detail": "J.3「债权人的临时救济与财产没收」的表格在民事没收部分只有 *James Daniel Good*（不动产须事先通知和听证）和 *Calero-Toledo*（动产可以先扣押），没有回答“动产先扣押之后要给什么程序”。应补 *Culley v. Marshall*（2024）：（1）规则：民事没收中扣押动产之后（该案是警察在毒品案中扣下的汽车，车主本人并非被捕的驾驶人），正当程序要求及时举行没收听证（timely forfeiture hearing），但不要求在此之前另行举行一次初步听证（preliminary hearing 或 retention hearing）来决定政府在没收程序终结前能否继续扣留财产。（2）是否及时，按 *United States v. $8,850*（1983）的四项因素判断，这些因素借自迅速审判的 *Barker v. Wingo*：拖延的长短、拖延的理由、财产所有人是否主张过权利、所有人受到的损害（*United States v. Von Neumann*, 1986 同旨）。（3）与表中两行的关系：不动产不会被转移、藏匿，扣押前须通知和听证；动产可能被转移、毁损或藏匿，可以先扣押，事后及时的没收听证本身就是宪法要求的程序。各州可以用立法提供更快的救济（交保取回、无辜所有人的快速听证等），但这不是宪法的要求。建议在表格中加一行：“扣押动产之后的程序（*Culley v. Marshall*）| ✓ 及时的没收听证即可，不必另设初步听证 | 是否及时按四项因素判断”。", "evidence": "检索 Culley、Von Neumann、8,850 在 content/conlaw/*.md 及其他各科无命中；content/conlaw/J-1.md 第 1145–1158 行的表格只有六行，止于 Calero-Toledo；H-1.md「过度罚金条款与民事没收」只讲第八修正案。判决要旨核对自 Cornell LII /supremecourt/text/22-585、/supremecourt/text/474/242。", "lens": "mbe"}, {"file": "J-1", "code": "J.1(a)", "topic": "溯及既往的刑事法律：J.1(a) 表中列的四类与 M.5 的四类不同", "kind": "contradiction", "severity": "low", "detail": "J.1(a) 表“涉及溯及既往的四个条款”中“禁止溯及既往的刑事法律”一行写“只限刑事法律：事后入罪，事后加重刑罚，事后取消行为时可以主张的抗辩，事后降低定罪所需的证据”，并注明“见 [[M.5]]”。M.5 的规则框和图按 *Calder v. Bull* 列的四类是“事后入罪、加重罪行、加重刑罚、降低定罪所需证据”，取消行为时法律承认的抗辩不单列，而是说明“效果等于事后入罪，同样在禁止之列（*Collins v. Youngblood*）”。两处各列四项而内容不同：J 缺“事后加重罪行”，又把取消抗辩单列。两种列法在判例上都有出处（*Calder* 的四类；*Collins* 引用的 *Beazell* 表述把取消抗辩单列），但读者会得到两套“四类”。应以主节 M.5 为准，把这一格改为“只限刑事法律：事后入罪，事后加重罪行，事后加重刑罚，事后降低定罪所需的证据；事后取消行为时可以主张的抗辩视同事后入罪”。", "evidence": "J-1.md 第625行；M-1.md 第900行规则框、第984–998行（图中四类及 *Collins* 一句）、第1062行；Cornell /supremecourt/text/3/386（*Calder* 的四类原文）、/supremecourt/text/497/37（*Collins* 引 *Beazell*）。", "lens": "consistency"}, {"file": "J-1", "code": "J.1", "topic": "同一概念在 J-1 写“举证责任”，术语表和 K、L 章写“说服责任”", "kind": "contradiction", "severity": "low", "detail": "J-1 用“举证责任”指各档审查之下由哪一方负责说服法院，共 8 行 9 处：J.1 表“实质正当程序的两档审查”的行名“举证责任”、其下一段“严格审查下，举证责任在政府”、陷阱“严格审查的措辞”（“再看举证责任是不是在政府”）；J.1(a) 小标题“审查的内容与举证责任”、例题“房东的合规成本”（“举证责任在房东协会”）、“不成立的几种主张”（“政府不负举证责任”）、陷阱“合理依据审查下的举证责任”（标题和正文共 3 处）。同一节的规则框和正文却写“说服责任在挑战者”“**说服责任**（burden of persuasion）在挑战者”，小标题和它下面的第一句用了两个名称。本科术语表只有“Burden of Persuasion 说服责任”；K 章 23 处（K.1 表的栏名即“说服责任”）、L.1(b) 5 处都用“说服责任”；“举证责任”不在任何一科的术语表里。应把上述各处改为“说服责任”（表的行名、小标题“审查的内容与说服责任”、陷阱标题“合理依据审查下的说服责任”等）。另有两处指程序中的证明负担：J.2 小标题“举证责任与救济”、J.3 例题“没有解雇前回应的解雇”中的“听证中由市政府负举证责任”，宜改为全书术语表的“证明责任”（Burden of Proof）。“政府可以不举证”“由被羁押者举证反驳”中的动词“举证”不必改。", "evidence": "J-1.md 第162、165、486、528、572、589、653、654、949、1054行；J-1.md 第508、532行“说服责任”；K-1.md 第62、340行等 23 处；L-1.md 第736–780行；glossary/conlaw.tsv 第25行，evidence.tsv 第14–16行，civpro.tsv 第62行。", "lens": "consistency"}, {"file": "J-1", "code": "J.3", "topic": "*Hamdi* 的程序要求：J.3 称“两项”，C.6 的图列三项", "kind": "contradiction", "severity": "low", "detail": "J.3“被认定为敌方战斗人员的美国公民”写“正当程序要求两项：告知认定所依据的事实；给他在中立的裁决者面前反驳政府事实主张的公平机会（*Hamdi v. Rumsfeld*）”。C.6 同名小节的图“羁押美国公民的程序要求”把同一规则列为三项：告知事实依据、公平的反驳机会、中立的裁决者。内容相同，项数不同。判决原文是一句话：“notice of the factual basis for his classification, and a fair opportunity to rebut the Government's factual assertions before a neutral decisionmaker”。建议 J.3 去掉“两项”的计数，写成“正当程序要求：告知认定所依据的事实，并给他在中立的裁决者面前反驳政府事实主张的公平机会”；或者与 C.6 一样分三项列出。两章取同一种列法即可，不需要两边都改。", "evidence": "J-1.md 第1209、1219行；C-1.md C.6 图“羁押美国公民的程序要求”（三个 items）；D-1.md 第869行（不计数）；Cornell /supremecourt/text/542/507 判决原文。", "lens": "consistency"}, {"file": "J-1", "code": "", "topic": "全书术语译名统一（总编决定）", "kind": "contradiction", "severity": "medium", "lens": "terms", "detail": "全书七科的术语译名已经统一，下列术语在本文件里还有旧的译法，请改为统一的译名：指这一法律概念的地方都改（标题、规则框、正文、例题、图表、表格），第一次出现处写成“**译名**（English）”；作普通词语使用的不改；改后读一遍上下文，句子要通顺。术语表 content/glossary/conlaw.tsv 已按决定更新，以它为准。\n- penalty（合同法）：全书统一译作“惩罚性违约金”。本文件 第 962 行“罚金”、第 967 行“罚金”、第 969 行“罚金”。理由：采纳审稿人的意见。“罚金”在中国法里是刑罚，用来译合同里不可执行的 penalty 会混淆；它相对于 liquidated damages“约定违约金”，指数额过高、意在惩罚的违约金，译“惩罚性违约金”。contracts 28 处、property C-2、H-2 的“罚金”改从之；property J-2、J-3 的 prepayment penalty 改“提前还款违约金”（简称处写“违约金”）。合同条款自己写明“罚金”字样的例题（contracts H-2）可保留引号里的原文。例外：property J-2“第八修正案的过度罚金条款”是 fines，不改；conlaw、criminal、civpro 的“罚金”指刑事或法定罚金，不在此列。contracts、property 术语表 Penalty 相应改，property 新增 Prepayment Penalty；标题 contracts H.10 同步。\n- executor：全书统一译作“遗嘱执行人”。本文件 第 636 行“遗产执行人”。理由：executor 是遗嘱指定的执行人，contracts、property 作“遗嘱执行人”（17 处）；civpro A-2、E-1 和 conlaw J-1 的“遗产执行人”改从之。“遗产管理人”只用来译 administrator（contracts E-2 原来的“遗产管理人（executor）”核对时已经改掉）。"}], "B-1": [{"file": "B-1", "code": "B.3", "topic": "“原审管辖权”应为“初审管辖权”", "kind": "contradiction", "severity": "low", "detail": "B.3 例题“两个自称合法的政府”的分析写“最高法院对涉及大使的案件确有原审管辖权……即使有原审管辖，法院也不能审理政治问题”。术语表为“Original Jurisdiction 初审管辖”，应改为“确有初审管辖权……即使有初审管辖”，与 A.2 的改动同步（见 A-1 条）。", "evidence": "B-1.md 第1105行；glossary/conlaw.tsv 第184行；TODO-final.md 第7行。", "lens": "consistency"}, {"file": "B-1", "code": "B.2", "topic": "成人场所分区（*Renton*）的规则只引到 [[O.13]]，该节没有这一内容", "kind": "wrong", "severity": "low", "detail": "B.2 例题“市民团体的游说”的分析写“政府为防止附带效应而对成人场所分区（*City of Renton v. Playtime Theatres, Inc.*）或者禁止全裸（*City of Erie v. Pap's A.M.*）的，按内容中立的规制适用中度审查，针对表演内容一概禁止的则推定违宪（见 [[O.13]]）”。O.13 讲裸体舞蹈和普遍禁止公共场所裸露（*Barnes*、*Pap's A.M.*），没有 *Renton*，也不讲成人场所分区；分区和附带效应理论在 O.2 的“附带效应”小节。应改为“（见 [[O.2]]、[[O.13]]）”。", "evidence": "B-1.md 第756行；O-1.md 第649–690行“附带效应”（*Renton* 在第668–669行）；O-3.md 全文无 Renton，O.13 只在讲 *Barnes*、*Pap's A.M.* 时提到附带效应（第126、151行）。", "lens": "consistency"}, {"file": "B-1", "code": "B.1", "topic": "小标题“举证责任与判断时点”的用语不在术语表内", "kind": "contradiction", "severity": "low", "detail": "B.1 小标题写“举证责任与判断时点”。“举证责任”不在任何一科的术语表里；全书术语表对 burden of proof 的译名是“证明责任”（民诉、刑法、证据三科），本章 B.2(a) 也写“被告同样承担沉重的证明责任”。应改为“证明责任与判断时点”。", "evidence": "B-1.md 第310行、第1018行；glossary/civpro.tsv 第62行、criminal.tsv 第47行、evidence.tsv 第16行。", "lens": "consistency"}, {"file": "B-1", "code": "", "topic": "全书术语译名统一（总编决定）", "kind": "contradiction", "severity": "medium", "lens": "terms", "detail": "全书七科的术语译名已经统一，下列术语在本文件里还有旧的译法，请改为统一的译名：指这一法律概念的地方都改（标题、规则框、正文、例题、图表、表格），第一次出现处写成“**译名**（English）”；作普通词语使用的不改；改后读一遍上下文，句子要通顺。术语表 content/glossary/conlaw.tsv 已按决定更新，以它为准。\n- original jurisdiction：全书统一译作“初审管辖”。本文件 第 1226 行“原审管辖”。理由：既定译名。conlaw A-1、B-1、E-1 还留有旧写法“原审管辖”，全部改为“初审管辖”。\n- subpoena（conlaw 正文）：全书统一译作“传唤令”。本文件 第 349 行“传票”、第 419 行“传票”。理由：civpro、evidence 术语表以“传唤令”译 subpoena，“传票”留给 summons。conlaw 正文 70 余处“传票”除一处外都指 subpoena（国会调查、大陪审团、州检察长的 subpoena），改“传唤令”，subpoena duces tecum 作“文件传唤令”。例外：M-1“收到传票后没有出庭”指 summons，不改。\n- subpoena（criminal 正文）：全书统一译作“传唤令”。本文件 第 349 行“发出传票”。理由：同上。criminal 里指 subpoena 的“传票”改“传唤令”（G-1、G-2、H-1、I-1，所列写法已覆盖全部）。G-1、K-1“开传票”是 citation，L-1“送达传票”是 summons，不改，所以只列具体写法。\n- burden of proof（conlaw、contracts、property、torts 正文）：全书统一译作“证明责任”。本文件 第 353 行“举证责任”。理由：各科术语表和绝大多数正文用“证明责任”；它包括提出证据的责任和说服责任两层，“举证责任”只相当于前者。这四科里的“举证责任”都在讲美国法，直接替换。\n- seller / vendor：全书统一译作“卖方”。本文件 第 491 行“出卖人”。理由：采纳审稿人的意见。全书讲美国法时用“卖方”“买方”（3000 余处），torts C-3 土地出卖人责任一节等处却写“出卖人”，统一为“卖方”；torts C-3 同一节的“买受人（buyer or vendee）”及其后的“买受人”相应改“买方”。例外：讲中国法的对照段落照《民法典》用“出卖人”“买受人”，保留（contracts D-2、E-1、F-1、H-3，property H-1、H-2、I-1、I-2、J-2、M-1，torts J-2）；property 里作 purchaser 译名的“买受人”（善意买受人等）不动。\n- personal representative：全书统一译作“遗产代理人”。本文件 第 773 行“遗产代表人”、第 775 行“遗产代表人”。理由：property、torts 术语表和多数正文作“遗产代理人”（executor 与 administrator 的统称）；civpro D-1、conlaw B-1 的“遗产代表人”改从之。专指 administrator 的“遗产管理人”不动。"}], "I-1": [{"file": "I-1", "code": "I.1", "topic": "三处译名与他章不一致：badges and incidents、Title II、restrictive covenant", "kind": "contradiction", "severity": "low", "detail": "（1）“第十三修正案与国会立法”写“奴隶制的标记和附带后果（badges and incidents of slavery）”；C.2 的术语是“奴隶制的**标记与残余**（badges and incidents of slavery）”，规则框、表和图共 6 处都用“标记与残余”，而 I.1 此处注明“执行权见 [[C.2]]”。应改为“奴隶制的标记与残余”。（2）同一小节写“1964 年《民权法》第二编（`42 U.S.C. § 2000a`）”；C.1 写“1964 年《民权法》第二章”，全科其余各处 Title 一律译“章”（《民权法》第六章、第七章，《美国残疾人法》第一章、第二章）。应改为“第二章”。（3）“法院执行私人安排”写“**种族限制性约定**（racially restrictive covenant）”，图“代表判例对照”写“法院执行种族限制性约定”；B.1(a) 和 P 章都写“种族限制性契约”，不动产术语表为“Restrictive Covenant 限制性契约”。应改为“**种族限制性契约**（racially restrictive covenant）”“法院执行种族限制性契约”，同句“约定本身和当事人的自愿遵守都不是州行为”改为“契约本身……”。", "evidence": "I-1.md 第151、158、468、688行；C-1.md C.1“私人歧视与商业条款”、C.2 规则框和“第十三修正案”；B-1.md 第401行；P-1.md 第101行；glossary/property.tsv 第340行；A-1:607、K-1:594 等“《民权法》第七章/第六章”11 处。", "lens": "consistency"}, {"file": "I-1", "code": "", "topic": "全书术语译名统一（总编决定）", "kind": "contradiction", "severity": "medium", "lens": "terms", "detail": "全书七科的术语译名已经统一，下列术语在本文件里还有旧的译法，请改为统一的译名：指这一法律概念的地方都改（标题、规则框、正文、例题、图表、表格），第一次出现处写成“**译名**（English）”；作普通词语使用的不改；改后读一遍上下文，句子要通顺。术语表 content/glossary/conlaw.tsv 已按决定更新，以它为准。\n- actual authority：全书统一译作“实际权限”。本文件 第 227 行“实际权力”、第 251 行“实际权力”。理由：与 criminal 术语表“实际权限”统一。conlaw I-1（Lindke 案：官员有无代表政府发言的 actual authority）两处“实际权力”改“实际权限”。\n- national origin（conlaw 正文）：全书统一译作“原国籍”。本文件 第 140 行“原籍国”、第 928 行“原籍国”。理由：property 术语表和 conlaw C-1、M-1 作“原国籍”，是民权立法中译的通行写法；conlaw I-1、K-1 的“原籍国”指的是一国而不是个人的出身，改“原国籍”，并请在 K-1 首次出现处说明它指本人或祖先来自的国家。conlaw 术语表新增 National Origin。criminal I-1 的“原籍国”指遣返的目的国，不属此项。"}], "O-3": [{"file": "O-3", "code": "O.13", "topic": "*Chiles v. Salazar* 的用语与 O.2 不一致（“持证咨询师”“转变疗法”）", "kind": "contradiction", "severity": "low", "detail": "O.13“与压制表达有关的规制”写“*Chiles v. Salazar*（2026 年）重申了这一点。州法禁止持证咨询师对未成年人实施‘转变疗法’”。O.2“执业者的言论”讲同一判决时写“科罗拉多州禁止持照咨询师对未成年人实施**扭转治疗**（conversion therapy）”。同一判决、同一事实在本章两节用了两套词。O.2 先出现并给出了术语，O.13 应改为“州法禁止持照咨询师对未成年人实施扭转治疗”。", "evidence": "O-3.md 第91行；O-1.md 第534、537、539行；全科“转变疗法”“持证咨询师”只此一处。", "lens": "consistency"}, {"file": "O-3", "code": "", "topic": "全书术语译名统一（总编决定）", "kind": "contradiction", "severity": "medium", "lens": "terms", "detail": "全书七科的术语译名已经统一，下列术语在本文件里还有旧的译法，请改为统一的译名：指这一法律概念的地方都改（标题、规则框、正文、例题、图表、表格），第一次出现处写成“**译名**（English）”；作普通词语使用的不改；改后读一遍上下文，句子要通顺。术语表 content/glossary/conlaw.tsv 已按决定更新，以它为准。\n- preliminary hearing (preliminary examination)：全书统一译作“预审听证”。本文件 第 485 行“开预审”、第 519 行“预审（”。理由：采纳两位审稿人的意见。“预审”在中国刑事诉讼里指公安机关对犯罪嫌疑人的预审讯问，与法官主持的 preliminary hearing 不是一回事；criminal、conlaw 已有 42 处“预审听证”。evidence（37 处）、conlaw H-1 和 O-3、criminal M-1 里单用的“预审”改“预审听证”，加州的 preliminary examination 同此；evidence 术语表相应改。查找串是带前后文的片段，只匹配后面不跟“听证”的“预审”，civpro B-1“贷款预审申请表”不在其内。\n- venue：全书统一译作“地区管辖”。本文件 第 410 行“审判地”、第 454 行“审判地”、第 467 行“审判地”、第 476 行“审判地”。理由：采纳审稿人的意见。civpro 以“地区管辖”译 venue（地区不当、地区移转，正文约 200 处），其他科还有 17 处“审判地”“审判地点”：conlaw M-1“审判地不当”改“地区不当”；civpro O-1、T-1、conlaw O-3、P-1、M-1、criminal L-1“变更/改变审判地点”改“地区移转”（必要时补一句“把案件移到别的地区审理”）；criminal A-2、M-1 和 conlaw H-1 的“审判地（点）”改“地区管辖”。"}]}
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
