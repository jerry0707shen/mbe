export const meta = {
  name: 'fill-conlaw-f3',
  description: 'Finish units of the bar notes: fill the gaps found by the subject audit, recheck, then add English with independent review and verification',
  phases: [
    { title: 'Fill', detail: 'one editor per file adds confirmed gaps' },
    { title: 'Recheck', detail: 'independent law check of every changed file' },
    { title: 'Overview', detail: 'write, review and finalize the subject overview' },
    { title: 'Inventory', detail: 'list every rule, exception and number that must survive the condensation' },
    { title: 'Condense', detail: 'cut repetition and secondary examples down to the target length' },
    { title: 'Check', detail: 'independent check against the inventory; restore anything lost' },
    { title: 'Enrich', detail: 'one editor per unit adds English rule sentences, glosses and labels' },
    { title: 'Review', detail: 'independent checks: accuracy of the English; nothing lost and coverage; every figure as rendered' },
    { title: 'Fix', detail: 'one editor per unit applies the findings' },
    { title: 'Verify', detail: 'final independent read of every English sentence' },
  ],
}

const ROOT = '/home/user/mbe/bar-study-notes'
const cfg = {"subject": "conlaw", "subjectName": "宪法", "caRequired": false, "files": [{"name": "A-1", "codes": ["A.1", "A.2", "A.3", "A.4"], "title": "联邦法院管辖权的宪法限制", "next": "A.5"}, {"name": "B-1", "codes": ["B.1", "B.1(a)", "B.1(b)", "B.2", "B.2(a)", "B.3"], "title": "可诉性", "next": "B.4"}, {"name": "C-1", "codes": ["C.1", "C.2", "C.3", "C.4", "C.5", "C.6"], "title": "国会的权力", "next": "C.7"}, {"name": "D-1", "codes": ["D.1", "D.2", "D.3", "D.4"], "title": "总统的权力", "next": "D.5"}, {"name": "E-1", "codes": ["E.1", "E.2", "E.3", "E.4"], "title": "联邦各分支之间的关系", "next": "E.5"}, {"name": "F-1", "codes": ["F.1", "F.2"], "title": "政府间豁免", "next": "F.3"}, {"name": "G-1", "codes": ["G.1", "G.1(a)", "G.1(b)", "G.2"], "title": "联邦制对州权力的限制", "next": ""}, {"name": "G-2", "codes": ["G.3", "G.4"], "title": "联邦制对州权力的限制", "next": "G.5"}, {"name": "H-1", "codes": ["H.1"], "title": "纳入原则", "next": "H.2"}, {"name": "I-1", "codes": ["I.1"], "title": "州行为要件", "next": "I.2"}, {"name": "J-1", "codes": ["J.1", "J.1(a)", "J.2", "J.3"], "title": "正当程序（第五与第十四修正案）", "next": "J.4"}, {"name": "K-1", "codes": ["K.1", "K.2", "K.3"], "title": "平等保护（第五与第十四修正案）", "next": "K.4"}, {"name": "L-1", "codes": ["L.1", "L.1(a)", "L.1(b)"], "title": "征收（第五修正案）", "next": "L.2"}, {"name": "M-1", "codes": ["M.1", "M.2", "M.3", "M.4", "M.4(a)", "M.4(b)", "M.5", "M.6"], "title": "其他保护", "next": "M.7"}, {"name": "N-1", "codes": ["N.1", "N.2"], "title": "宗教自由（第一修正案）", "next": "N.3"}, {"name": "O-1", "codes": ["O.1", "O.2", "O.3", "O.4", "O.4(a)", "O.4(b)"], "title": "言论自由（第一修正案）", "next": ""}, {"name": "O-2", "codes": ["O.5", "O.6", "O.7", "O.8", "O.9", "O.10", "O.11", "O.12"], "title": "言论自由（第一修正案）", "next": ""}, {"name": "O-3", "codes": ["O.13", "O.14", "O.14(a)", "O.15"], "title": "言论自由（第一修正案）", "next": "O.16"}, {"name": "P-1", "codes": ["P.1", "P.1(a)", "P.2", "P.3"], "title": "新闻自由（第一修正案）", "next": "P.4"}, {"name": "Q-1", "codes": ["Q.1", "Q.2"], "title": "结社自由（第一修正案）", "next": "Q.3"}], "fillOnly": true}
const units = [{"subject": "conlaw", "subjectName": "宪法", "name": "O-2", "chapter": "O", "code": "O", "title": "言论自由（第一修正案）", "en": "Freedom of Speech (First Amendment)", "part": 2, "parts": 3, "codes": ["O.5", "O.6", "O.7", "O.8", "O.9", "O.10", "O.11", "O.12"], "next": "", "overview": false}]
const GAPS = {"O-2": [{"file": "O-2", "code": "O.5", "topic": "欺诈与伪证（官方提纲 VI.A.2.j(5) Fraud and perjury）", "kind": "thin", "severity": "medium", "detail": "官方提纲把欺诈与伪证单列为不受保护的一类。教材里它只是 O.5 分类树上的一片叶子（全树唯一没有节号指引的叶子），另有 Alvarez 的几处一句话提及；伪证的规则全书没有。建议在 O.5「各类别共同适用的规则」之后加一小节「虚假陈述、欺诈与伪证」，树上那片叶子改为指向它（也可以在 O-3 末尾另立 O.16，但放在 O.5 与现有的诽谤提要并列更顺）。应写入：\n（1）总则。虚假陈述本身不是不受保护的类别。United States v. Alvarez (2012) 宣告处罚谎称获得军功勋章的《窃取荣誉法》违宪：四位大法官的相对多数意见适用最严格的审查，Breyer 大法官的协同意见（两票）适用中度审查，都认为有限制更少的手段（公开的获奖者数据库、反驳言论）。此后国会把该法改为：以取得金钱、财产或其他有形利益为目的谎称获勋的才处罚（18 U.S.C. § 704(b)），这就落入欺诈。\n（2）不受保护的虚假陈述有一个共同点：陈述与法律上可以认定的损害或者说谎者取得的实际利益相联系，并且通常要求明知虚假。\n- 欺诈（fraud）：明知虚假而就重要事实作出陈述，意在使对方信赖，对方因此交付金钱或财产。州可以追究募捐人就捐款用途故意作出的虚假陈述（Illinois ex rel. Madigan v. Telemarketing Associates, 2003）。但慈善募捐本身受完全保护，州不能用「募捐成本超过某一比例即推定欺诈」之类的预防性规则代替逐案证明（Village of Schaumburg v. Citizens for a Better Environment, 1980；Secretary of State of Maryland v. Joseph H. Munson Co., 1984；Riley v. National Federation of the Blind, 1988）。\n- 伪证（perjury）：宣誓之后就重要事项故意作出自己不相信为真的陈述（18 U.S.C. § 1621）。可以处罚，理由是它破坏司法程序认定事实的功能，Alvarez 的各份意见都承认这一点。记错、表达意见不构成；字面真实但答非所问的回答也不构成（Bronston v. United States）。\n- 向政府机关作虚假陈述（18 U.S.C. § 1001）、冒充政府官员（18 U.S.C. § 912）。\n- 诽谤（P.1）和虚假的商业广告（O.10，不要求过错）。\n（3）审查方式。法律处罚的虚假陈述不在上述范围之内、又不要求损害或利益的，例如一概处罚竞选中的不实之词，是基于内容的限制，适用严格审查；条文写成「任何虚假陈述」的，还要想到过宽（O.15）。\n（4）例题。州法规定谎称自己有大学学位的构成轻罪，不问场合和目的。甲在酒吧里向朋友吹嘘自己是名校毕业，被起诉——违宪（Alvarez）。甲在求职申请中谎报学历并因此获得职位的，州可以按欺诈处罚。\n（5）易错点。把「虚假」等同于「不受保护」。", "evidence": "在 content/conlaw 检索「伪证|perjury|Madigan|Telemarketing|Riley v. National|Schaumburg|Munson|Stolen Valor|Alvarez」：O-2 第 31 行树叶「欺诈和构成犯罪组成部分的言论」；Alvarez 在 O-1 第 78 行、O-2 第 52 行、O-2 第 798 行（O.10 表末行）、P-1 第 169 行各一句；C-1 第 991 行例题里一句「以虚假陈述骗取钱财属于诈骗，不受保护」。「伪证」只出现在 P-1 第 263 行和 Q-1 第 580、633、635 行的例题事实里，没有规则。Madigan 和慈善募捐三案全科没有。", "lens": "scope"}, {"file": "O-2", "code": "O.6", "topic": "构成犯罪行为组成部分的言论（官方提纲 VI.A.2.j(6)）", "kind": "thin", "severity": "low", "detail": "O.6「与相邻规则的区别」里只有一条，规则本身写对了（教唆、共谋、买卖违禁品的要约不受保护，也不适用 Brandenburg；抽象鼓吹与教唆帮助的区别）。作为官方提纲单列的一类，缺出处、范围和界限。建议把这一条扩成一小段（也可以并入 O.5 新增的「虚假陈述、欺诈与伪证」小节，此处留指引），O.5 分类树上那片叶子加上节号：\n（1）出处和表述。以言论为手段实施一项本来就可以处罚的犯罪行为的，言论是犯罪行为的组成部分，不受保护（Giboney v. Empire Storage & Ice Co., 1949：工会设置纠察线，迫使批发商参加违反州反垄断法的协议，可以禁止；行为不因为是用语言发起、证明或完成的，就成为受保护的言论）。\n（2）范围。教唆、共谋、帮助他人实施特定犯罪（Williams；Hansen），行贿受贿的约定，敲诈勒索，串通定价的协议；雇主张贴「只招白人」的告示可以依禁止就业歧视的法律禁止（Rumsfeld v. FAIR 举的例子）。儿童色情不受保护的理由之一，也是它的制作和流通与虐待儿童的犯罪不可分（New York v. Ferber，见 O.9）。\n（3）两条界限。其一，须有一项独立于言论内容的犯罪行为：政府不能先把受保护的言论规定为犯罪，再说它是犯罪行为的组成部分；处罚的理由只是言论传达的信息有害的，仍按内容限制审查。其二，抽象地鼓吹违法不在此列，适用 Brandenburg；只有针对特定的人、特定的犯罪，并有促成犯罪的故意的，才是教唆或帮助。\n（4）例题。甲在网上发文论证逃税是正当的——鼓吹，受保护。乙替客户填写虚假的报税单，并教他如何隐瞒收入——帮助犯罪，不受保护。\n（5）指引。条文把抽象鼓吹一并覆盖的，是过宽问题，见 O.15（Hansen 的限缩解释）。", "evidence": "在 content/conlaw 检索「Giboney|犯罪行为组成部分|integral to criminal|犯罪组成部分|Hansen|United States v. Williams」：O-2 第 296 行一条、第 31 行树叶、第 584 行（Williams，兜售儿童色情的要约）；O-3 第 792、821 行的 Hansen 只讲过宽和限缩解释。Giboney 全科没有，也没有例题。", "lens": "scope"}, {"file": "O-2", "code": "O.5", "topic": "伪证等可以处罚的虚假陈述（加州范围“Fraud and perjury”）", "kind": "thin", "severity": "low", "detail": "加州官方范围在不受保护的言论之下列有 Fraud and perjury。教材 O.5 的类别树和「各类别共同适用的规则」有“欺诈”，也引了 *Alvarez*（单纯的谎言受保护），但没有写伪证及同类的虚假陈述。建议在 O.5 引 *Alvarez* 的那一条之后补：虚假本身不使言论失去保护，但虚假陈述与法律上可以认定的损害或政府程序的公正相联系时可以处罚。*Alvarez* 的相对多数意见自己列举了这几类：欺诈（以虚假陈述骗取财物或其他有价值的利益）；诽谤；伪证（perjury，在官方程序中宣誓后故意作虚假陈述，损害裁判的公正）；就联邦机关管辖的事项向政府官员作虚假陈述（`18 U.S.C. § 1001`）；冒充政府官员或谎称代表政府发言。《窃取荣誉法》被宣告违宪，是因为它不问场合、不问有无损害或获利，一律处罚谎称获得军功勋章的言论，而公开受勋名册、由他人反驳等限制更少的办法足以保护勋章的声誉；国会随后把该法改为只处罚意图骗取金钱、财产或其他有形利益的谎称，即欺诈。同时在类别树“欺诈和构成犯罪组成部分的言论”一项的注里加上“伪证”。", "evidence": "content/scope/conlaw.txt 第 73 行列有 Fraud and perjury。检索 伪证、perjury 在 O-1.md、O-2.md、O-3.md 无命中（只见于 Q-1.md 第 580 行誓词处和 P-1.md 第 263 行例题）；检索 Stolen Valor、§ 1001、冒充 无相关命中；O-2.md 第 31、41、52、798 行只有“欺诈”和 Alvarez 的结论。", "lens": "mbe"}, {"file": "O-2", "code": "O.10", "topic": "慈善募捐：按筹款成本比例设限和强制披露比例违宪（Schaumburg、Munson、Riley）", "kind": "thin", "severity": "low", "detail": "O.10「商业言论的范围」只有一句“慈善募捐是请人出钱的……享有完全的保护”，O.4 有场所方面的募捐规则（*Heffron*、*Kokinda*、*Lee*），但没有“按比例限制募捐”这一组判例。应在该句之后补：（1）慈善募捐（上门或街头）与传播信息、倡导主张交织在一起，不是商业言论，对它的直接限制须精确剪裁（*Village of Schaumburg v. Citizens for a Better Environment*, 1980）。（2）以筹款成本比例为标准的限制无效：条例规定所得款项用于慈善目的不足 75% 的组织不得募捐，因过宽而表面违宪，因为成本高的组织可能正是以宣传、倡导为主业，比例高低与欺诈没有必然联系（*Schaumburg*）；把筹款费用限定在所得的 25% 以内，即使设有豁免程序也无效（*Secretary of State of Maryland v. Joseph H. Munson Co.*, 1984）；按职业筹款人收费的比例推定收费不合理，同样无效（*Riley v. National Federation of the Blind of North Carolina*, 1988）。（3）强制披露：要求职业筹款人在开口募捐之前先说明过去一年实际交给慈善机构的比例，是强制言论，违宪（*Riley*）；州可以自己公布筹款人向州申报的财务报告。（4）州可以用的手段：事后追究欺诈，筹款人就善款用途作出明知虚假的陈述的，可以提起欺诈诉讼（*Illinois ex rel. Madigan v. Telemarketing Associates*, 2003）；要求登记并向州申报；内容中立的时间、地点、方式限制。", "evidence": "检索 Schaumburg、Munson、Riley v. National Federation、Madigan、Telemarketing 在 content/conlaw/*.md 无命中；募捐一词只出现在 O-2.md 第 771 行的一句和 O-1.md 关于 Heffron、Kokinda、Cornelius、Lee 的场所规则（第 639、939、1143、1151 行）。判决要旨核对自 Cornell LII /supremecourt/text/444/620、/supremecourt/text/467/947、/supremecourt/text/487/781。", "lens": "mbe"}, {"file": "O-2", "code": "O.12", "topic": "官员因言论报复普通公民：报复性逮捕须证明没有合理根据（Nieves、Gonzalez v. Trevino）", "kind": "missing", "severity": "low", "detail": "教材讲了政府雇主因言论报复雇员（O.12，*Pickering*、*Mt. Healthy*）和官员胁迫第三方（I.1，*Vullo*），没有讲官员因言论报复普通公民，尤其是报复性逮捕。这不是 MBE 的高频考点，但近年最高法院连续有判决，建议在 O.12 末尾以“相邻规则”的形式补一小段：（1）一般要件：原告从事了受保护的言论；官员采取了足以使普通人不敢再发言的不利行动；报复动机是该行动的若非原因（but-for cause）。政府证明即使没有该言论也会采取同样行动的，不承担责任（*Mt. Healthy*）。（2）报复性起诉和报复性逮捕：原告一般还须主张并证明起诉或逮捕没有合理根据（probable cause）；有合理根据的，请求原则上不成立（*Hartman v. Moore*, 2006，起诉；*Nieves v. Bartlett*, 2019，逮捕）。（3）例外：原告提出客观证据，证明处境相同但没有发表同类言论的人通常不会因同样的行为被逮捕的，有合理根据也不妨碍请求（*Nieves*）。客观证据不限于找出几乎完全相同的具体对照人；证明当地从未有人因这类行为被捕，也可以（*Gonzalez v. Trevino*, 2024）。（4）针对市政府的请求：主张逮捕出自市政府正式的报复政策的，不适用“无合理根据”的要求，按 *Mt. Healthy* 判断（*Lozman v. City of Riviera Beach*, 2018）。（5）界限：民选机构对本机构成员作出的纯粹口头的谴责（censure），不构成可诉的报复（*Houston Community College System v. Wilson*, 2022）。", "evidence": "检索 Nieves、Gonzalez v. Trevino、Lozman、Hartman、Reichle、Houston Community College、报复性逮捕 在 content/ 各科的 .md 文件中均无命中；“报复”在 O 章只出现于雇员言论（O-2.md 第 1080–1204 行）和匿名、披露部分。规则核对自 Cornell LII /supremecourt/text/17-1174（Nieves v. Bartlett 要旨）、/supremecourt/text/22-1025（Gonzalez v. Trevino）。", "lens": "mbe"}, {"file": "O-2", "code": "O.5", "topic": "虚假陈述：欺诈与伪证（Content Map 列为不受保护的类别，教材只有图中一个节点）", "kind": "thin", "severity": "medium", "detail": "现状：Content Map 把 Fraud and perjury 列为不受保护言论的一类（VI.A.2.j(5)）。教材只在 O-2.md:31 的类别图里有“欺诈和构成犯罪组成部分的言论”一个节点，在 O-1.md:78、O-2.md:52 各有一句、O-2.md:798 有一格表提到 *Alvarez*；欺诈没有定义，伪证作为言论类别没有出现，*Alvarez* 的规则没有展开。处罚虚假陈述的法律（虚假竞选言论、谎报资历）是现成的论述题题材。建议在 O.5“各类别共同适用的规则”之后加小标题“虚假陈述：欺诈与伪证”，写入：\n（1）基本规则：虚假的事实陈述本身不是一个不受保护的类别。《窃取荣誉法》（Stolen Valor Act）处罚谎称获得军功勋章，不问有无损害、是否图利，违宪（*United States v. Alvarez*，2012）。该案没有多数意见：四人的相对多数意见适用严格审查；Breyer、Kagan 的协同意见适用中度审查，认为有限制更少的办法，例如公开的授勋数据库，或者把法律限于造成具体损害的情形。\n（2）可以处罚的虚假陈述，共同点是明知虚假，并且造成法律上可认定的损害或者妨害政府职能：欺诈（为取得金钱或其他利益明知地作虚假陈述，使对方信赖而受损）；伪证（宣誓后就重要事项故意作虚假陈述，`18 U.S.C. § 1621`）；就联邦机关职权内的事项向政府作重要的虚假陈述（`18 U.S.C. § 1001`）；冒充政府官员（`18 U.S.C. § 912`）；诽谤（[[P.1]]）；虚假的商业广告（[[O.10]]）。募捐人明知地谎称善款用途的，州可以依反欺诈法追究（*Illinois ex rel. Madigan v. Telemarketing Associates*，2003）。\n（3）*Alvarez* 之后国会把该法改为只处罚意图取得金钱、财产或其他有形利益而谎称获勋（`18 U.S.C. § 704(b)`），也就是欺诈。\n（4）答题顺序：法律处罚“虚假陈述”时，先看它是否限于上述传统类别（明知，加上具体损害或图利）；超出的部分是按内容规制，须通过严格审查（至少中度审查），通常因为可以用反驳言论（counterspeech）等限制更少的办法而违宪；再查过宽和模糊（[[O.15]]）。执法前能否起诉见 B.2 的 *Susan B. Anthony List v. Driehaus*（B-1.md:797 已有）。\n英文规则：False statements of fact are not categorically unprotected. The government may punish fraud, perjury, defamation, knowingly false statements to government officials, and similar knowing falsehoods that cause a legally cognizable harm or secure a material gain; but a law that punishes falsity as such is a content-based restriction subject to heightened scrutiny (United States v. Alvarez).", "evidence": "grep “伪证|perjury” 在 O-1/O-2/O-3 为 0 次（Q-1.md 的 3 处是效忠誓词以伪证罪为后盾，P-1.md:263 是诽谤例题）。grep “欺诈” 在 O-2.md 只有第 31 行图节点和第 798 行表格；grep “Alvarez” 只有 O-1.md:78、O-2.md:52、O-2.md:798 三处；“Stolen Valor|窃取荣誉|Madigan” 0 次。O.6“与相邻规则的区别”（O-2.md:296）只讲了构成犯罪组成部分的言论。scope/conlaw.txt 第 73 行列有 Fraud and perjury。", "lens": "essay"}, {"file": "O-2", "code": "O.10", "topic": "户外广告牌：缺 Metromedia v. City of San Diego 和 Linmark", "kind": "missing", "severity": "low", "detail": "现状：标志规制已有 *Reed*、*City of Austin*（O-1.md:434）、*Taxpayers for Vincent*（O-1.md:621）、*Ladue*、*Lorillard*（O-2.md:839），但没有 *Metromedia, Inc. v. City of San Diego* (1981) 和 *Linmark Associates v. Township of Willingboro* (1977)；P-1.md:449 的 Metromedia 是诽谤案 *Rosenbloom v. Metromedia*。广告牌条例同时涉及商业和非商业言论，是论述题里两套标准并用的典型事实。建议在 O.10“Central Hudson检验”之后加一段“户外广告牌”：\n（1）市可以为交通安全和市容禁止场外（off-site）商业广告牌：两项利益是实质的，法院尊重立法机关关于广告牌妨碍安全和市容的判断，禁令直接促进利益，也没有超出必要限度，通过 Central Hudson 检验（*Metromedia*）。\n（2）条例不得优待商业言论而压制非商业言论：允许场内（on-site）商业广告牌，却不许在同一位置设置非商业内容的广告牌，违宪；也不得在非商业信息之间按主题设例外（只许宗教标志、纪念牌、临时竞选牌等），那是按内容区别对待（*Metromedia* 相对多数意见；与 *Reed* 一致）。\n（3）按场内、场外的位置区分本身内容中立，适用中度审查（*City of Austin*，O.2 已有），加交叉引用。\n（4）*Linmark*：镇为阻止白人居民迁离，禁止在住宅前竖立“出售”“已售”牌，违宪。信息真实、合法，政府不能因为担心居民知道后作出它不乐见的选择而压制信息，其他渠道也不足以替代。\n（5）答题顺序：先把条例覆盖的标志分成商业和非商业两部分；商业部分走 Central Hudson 检验；非商业部分看条例是内容中立（时间、地点、方式）还是按内容（严格审查）；最后查条例对商业言论是否比对非商业言论更宽。\n英文规则：A city may ban off-site commercial billboards to promote traffic safety and aesthetics, but it may not allow commercial messages where it forbids noncommercial ones, or choose among noncommercial messages by subject matter.", "evidence": "grep “Metromedia” 全科只有 P-1.md:449（Rosenbloom v. Metromedia）；grep “Linmark” 0 次；grep “广告牌|户外广告|场外|on-premises|off-premises” 只有 O-1.md:434、618–621 和 O-2.md:839。O.10 全节（O-2.md:736–926）读过，没有广告牌的内容。Metromedia 的判决提要在 LII（/supremecourt/text/453/490）核对过。", "lens": "essay"}, {"file": "O-2", "code": "O.11", "topic": "学校图书馆下架图书：缺 Board of Education v. Pico", "kind": "missing", "severity": "low", "detail": "O.11 没有学校图书馆下架图书的规则，*Board of Education, Island Trees Union Free School District No. 26 v. Pico* (1982) 全科 0 次出现。下架图书是近年常见的事实，出现时需要与 *Hazelwood* 区分。在 O.11“三条较宽松的规则”之后加一段：\n学校董事会对课程和学校主办的表达有广泛的决定权（*Hazelwood*），对图书馆的藏书也有很大的裁量。但图书馆是学生自愿阅读的地方，董事会不得仅仅因为不喜欢书中的思想、意在规定政治、宗教等问题上什么是正统，就把书从学校图书馆下架；因内容粗俗下流，或者在教育上不适合该年龄的学生而下架，则可以。决定结论的是下架的动机。该案只有相对多数意见（Brennan 执笔，Marshall、Stevens 加入），范围限于已有藏书的下架，不涉及购书和必修课程；下级法院对它的效力看法不一，答题时写明这一点，再按动机分析。\n英文规则：Under the Pico plurality, a school board may not remove books from a school library simply because it dislikes the ideas they contain and seeks to prescribe what shall be orthodox; removal based on pervasive vulgarity or educational unsuitability is permissible. The board's motivation is decisive.", "evidence": "grep “Pico” 全科 0 次；grep “图书馆|下架|藏书|教科书” 在 O 章只有 O-2.md:624（图书馆过滤软件的拨款条件）和 O-3.md:291（Bantam Books）。O.11 全节（O-2.md:928–1073）读过。Pico 的判决提要在 LII（/supremecourt/text/457/853）核对过。", "lens": "essay"}, {"file": "O-2", "code": "O.12", "topic": "subpoena 写作“传票”（3 处）", "kind": "contradiction", "severity": "low", "detail": "O.12 写“雇员在通常职责之外，应传票出庭如实作证，是以公民身份发言（*Lane*）”，例题标题“应传票出庭作证”，例题正文“后来丙收到传票”。民诉、证据术语表为“Subpoena 传唤令”，“传票”在民诉术语表里是 Summons；本科 P.2 用的是“传唤令”。应改为“应传唤令出庭如实作证”“应传唤令出庭作证”“后来丙收到传唤令”，与 C.5、D.4、E-1、Q-1 同步（理由和替代方案见 D-1、Q-1 条）。", "evidence": "O-2.md 第1120、1137、1138行；glossary/civpro.tsv 第551、560行，glossary/evidence.tsv 第197行；P-1.md 第795行。", "lens": "consistency"}, {"file": "O-2", "code": "", "topic": "全书术语译名统一（总编决定）", "kind": "contradiction", "severity": "medium", "lens": "terms", "detail": "全书七科的术语译名已经统一，下列术语在本文件里还有旧的译法，请改为统一的译名：指这一法律概念的地方都改（标题、规则框、正文、例题、图表、表格），第一次出现处写成“**译名**（English）”；作普通词语使用的不改；改后读一遍上下文，句子要通顺。术语表 content/glossary/conlaw.tsv 已按决定更新，以它为准。\n- recklessness / recklessly：全书统一译作“鲁莽”。本文件 第 104 行“轻率”、第 410 行“轻率”、第 1291 行“轻率”。理由：既定译名。criminal 正文里的“轻率”经逐章抽查都是 reckless 义（包括 Franks 案的“轻率地不顾真相”），统一改“鲁莽”；术语表 Recklessly、Reckless Crime 两行相应改。只在 criminal 里查找：civpro 的“轻率”是 frivolous，torts C-4“轻率、鲁莽的程度”是普通用语，都不改。\n- reckless disregard (for the truth)：全书统一译作“鲁莽漠视”。本文件 第 104 行“轻率漠视”、第 410 行“轻率漠视”、第 1291 行“轻率漠视”。理由：reckless 既定为“鲁莽”，actual malice 里的 reckless disregard 随之改“鲁莽漠视”（“对真假的鲁莽漠视”）；“只有轻率的人才会传播”改“只有鲁莽的人才会传播”。conlaw 术语表 Reckless Disregard for the Truth 一行相应改。\n- subpoena（conlaw 正文）：全书统一译作“传唤令”。本文件 第 1219 行“传票”、第 1233 行“传票”、第 1253 行“传票”、第 1254 行“传票”。理由：civpro、evidence 术语表以“传唤令”译 subpoena，“传票”留给 summons。conlaw 正文 70 余处“传票”除一处外都指 subpoena（国会调查、大陪审团、州检察长的 subpoena），改“传唤令”，subpoena duces tecum 作“文件传唤令”。例外：M-1“收到传票后没有出庭”指 summons，不改。\n- independent contractor：全书统一译作“独立承揽人”。本文件 第 1208 行“独立承包人”、第 1352 行“独立承包人”、第 1363 行“独立承包人”、第 1381 行“独立承包人”。理由：torts 术语表和正文 48 处作“独立承揽人”；conlaw F-1、O-2 和 evidence B-1 的“独立承包商”“独立承包人”改从之。\n- arson：全书统一译作“放火罪”。本文件 第 167 行“纵火”、第 315 行“纵火”。理由：criminal 术语表 Arson“放火罪”，正文 165 处“放火”，与中国刑法的罪名相同；另有 28 处“纵火”（纵火案、纵火罪、有人纵火），统一改“放火”。\n- breach of the peace：全书统一译作“扰乱治安”。本文件 第 33 行“破坏治安”、第 180 行“破坏治安”。理由：conlaw、criminal、evidence 作“扰乱治安”（17 处，criminal F-1 带英文注），torts B-1、H-3 和 conlaw O-2 另有 16 处“破坏治安”。两者都说得通，“扰乱治安”与中文里“扰乱公共秩序”的说法相近，用得也略多，统一为“扰乱治安”。torts 术语表相应改。"}]}
const ADDING = [] // every gap of the subject being filled in this round: [{ file, code, topic }]
const detail = false
const EN2 = !!cfg.en2 // English sentences only in rule boxes (content/ENGLISH2.md)
const CONDENSE = !!cfg.condense // run the condensation stages
const CONDENSE_ONLY = !!cfg.condenseOnly // … and stop after them (units that already have their English)
const CDIR = '/tmp/claude-0/s/947319725202/scratchpad/condense'
const HANZI = 'python3 /tmp/claude-0/s/947319725202/scratchpad/wf/hanzi.py'
const ENDOC = EN2 ? 'content/ENGLISH2.md' : 'content/ENGLISH.md'
const ENREAD = EN2 ? 'content/ENGLISH2.md 和它所修订的 content/ENGLISH.md' : 'content/ENGLISH.md'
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
  const check = `node tools/check.mjs ${file}` + (u.codes.length ? ` --codes "${u.codes.join(',')}"` : '') + (EN2 ? ' --en2' : ' --english')
  const diff = `node content/_source/_scripts/zhdiff.mjs ${backup} ${file}`
  const figs = `node tools/figshots.mjs ${u.subject} ${u.name} --out ${FIGS}/${u.subject}/${u.name}`
  const what = overview ? `《${u.subjectName}》的科目导读` : `《${u.subjectName}》第 ${u.code} 章「${u.title}」（${u.en}）的第 ${u.part} 部分（共 ${u.parts} 部分），包含编号 ${u.codes.join('、') || '（本章不分节）'}`
  return { file, backup, overview, check, diff, what, figs }
}

const INTRO = EN2 ? `这是一本中文的加州律师考试（California Bar Exam）七科笔记，读者是以中文为母语的考生。笔记用中文讲解，但考试用英文出题、用英文作答，所以讲规则的地方要带英文：每个规则框里有一句可以直接写进答卷的英文规则，术语和判断标准在中文后面的括号里注出英文，标题、图和表里有英文名称。读者明确要求：除了规则框里的那一句，不要单独成段的英文句。

工作目录：${ROOT}（下面的路径都相对于它）
英文写在哪里、怎么写，由 content/ENGLISH2.md 规定。它修订了 content/ENGLISH.md：两者不一致时以 ENGLISH2.md 为准；ENGLISH.md 里讲标题、规则框、术语、图、表格和英文质量的部分仍然有效。样章是 content/exemplar-en2.md。文件格式见 content/AUTHORING.md，其中与 ENGLISH2.md 不一致的地方以 ENGLISH2.md 为准。` : `这是一本中文的加州律师考试（California Bar Exam）七科笔记，读者是以中文为母语的考生。笔记用中文讲解，但考试用英文出题、用英文作答，所以每一条规则都要在讲解它的地方同时给出英文：读者要认得选择题里的英文术语和说法，论述题里要能直接写出英文的规则表述。

工作目录：${ROOT}（下面的路径都相对于它）
英文写在哪里、写多少、怎么写，由 content/ENGLISH.md 规定；样章是 content/exemplar-en.md（对照 content/exemplar.md 可以看出加了什么）。文件格式见 content/AUTHORING.md，其中与 ENGLISH.md 不一致的地方以 ENGLISH.md 为准。`

const enrichPrompt = (u) => {
  const h = head(u)
  if (EN2) return `${INTRO}

你的任务：给 ${h.file} 补上英文。这个文件是${h.what}。中文内容已经过多轮审校，并且刚刚压缩过篇幅，是定稿；你只加英文，不改写中文。

先做这几件事：
1. 通读 content/ENGLISH2.md、content/ENGLISH.md 和 content/exemplar-en2.md，再看 content/AUTHORING.md 里关于文件格式和图表长度限制的部分。
2. 备份：如果 ${h.backup} 还不存在，运行 mkdir -p 建好目录后 cp ${h.file} ${h.backup}；已经存在就不要覆盖。
3. 通读 ${h.file} 全文和术语表 content/glossary/${u.subject}.tsv。

然后从文件开头到结尾，把下面几个位置的英文补全：
(1) 每个 #### 小标题加英文名（“#### 中文 | English Name”）。
(2) 每个 ## 和 ### 标题后面的 :::rule：已有的，逐条核对英文是否准确、要件是否齐全，不够好的重写；### 后面还没有规则框的，补一个（用一两句中文概括这个小节的规则，再用一行 “> ” 写英文规则）。规则框里的这一句是读者在这一节能看到的唯一一句完整的英文规则，要写到可以背下来直接写进答卷：要件齐全，主要的例外点到。${h.overview ? '科目导读不分节，没有规则框，这一项跳过。' : ''}
(3) 术语：每个 ## 节里第一次出现的术语、判断标准、证明标准、法条用语，都写成“中文（English）”。要件、例外和判断标准的名称尤其不能漏：读者要靠括号里的英文认出题目里的说法。${h.overview ? '科目导读按每个 #### 小标题为单位处理。' : ''}
(4) 图：表示法律概念的节点补英文术语，注意长度限制。
(5) 表格：表头、行名和单元格里的法律概念补英文。
(6) 提示框：每个 :::trap 把错误选项常见的英文说法写在相应中文后面的括号里；:::example 的关键事实和术语按 ENGLISH.md 的要求标英文。
(7) 规则框以外不写 “> ” 开头的英文行：正文、易错点、加州框、注里都不写。文件里已有的删掉（它带着中文里没有的英文术语时，先把术语写进中文的括号里）。

要求：
- 只加不减。中文里的每一条规则、例外、数字、判例、例题、易错点、加州规定、图和表都原样保留，不要删改、合并、缩写或改写中文句子，也不要调整内容的顺序。允许的改动只有：在中文里插入“（English）”；为了给图表腾出地方而精简图表里的说明文字；改正你确认的错误（中英文一起改，并在报告里逐条列出）。
- 不要扩写。这个文件刚压缩过篇幅：不添加新的讲解、例题或易错点，不把压缩时删掉的内容写回来。
- 英文必须准确，并且是英美法里通行的说法，达到可以直接写进论述题答卷的水平（见 ENGLISH.md 第二部分）。每句英文都要和它对应的中文说同一件事，条件和例外一个不多、一个不少。不要按中文语序硬译。
- 拿不准的规则表述、法条用语和数字，先核对再写。${NET} 加引号的条文必须与原文一字不差；没有核对过的，用自己的话转述，不加引号。
- 文件很长，按 ## 节（科目导读按 #### 小标题）一节一节地做，做完一节再做下一节，直到文件末尾。最后几节要和前几节一样仔细。
- 只修改 ${h.file} 这一个文件（以及建立备份）。不要运行 tools/build.mjs。

全部做完后：
1. 运行：${h.check}
   把“错误”全部改正；“提示”逐条看，应当补英文的都补上。
2. 运行：${h.diff}
   它会列出改之前的中文里现在找不到原样文字的地方。逐条确认：除了图表说明的精简和你改正的错误，其他都按备份恢复原文。
3. 把文件里所有的英文从头到尾再读一遍，对照上下文的中文，改掉不准确、不自然或者与中文不一致的地方。

最后按要求的结构回复：规则框里的英文规则句一共多少句（填在 enLines）、其中你重写或新补了几句；你改正的中文错误（逐条写明原文、改后和理由）；精简过说明文字的图表；仍然没有把握、需要复核的英文表述。`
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

先读 ${ENREAD}，再通读 ${h.file}。

假定其中有错误，逐句审查文件里的每一处英文：规则框里的 “> ” 行，${EN2 ? '' : '正文里的 “> ” 行，易错点、加州框和注里的 “> ” 行，'}#### 小标题的英文名，括号里的英文术语和短语，图和表里的英文。对每一句问：
1. 法律上对不对。要件是否齐全；说的是多数规则还是少数规则，是否点明；是不是现行法（联邦规则近年的修订）；数字、期限、票数、金额、主体、举证责任的分配是否正确；规则的范围有没有说得过宽或过窄。
2. 与它对应的中文是不是说同一件事。英文多出了条件、漏掉了条件或例外、把“可以”写成了“必须”，都算错。
3. 术语是不是通行的 term of art，与 content/glossary/${u.subject}.tsv 是否一致；同一概念在文件里的英文前后是否一致。
4. 加引号的条文和判例用语是否与原文一字不差。
5. 英文本身是否正确、自然，可以直接写进答卷：语法、冠词、时态、搭配；有没有按中文语序硬译的句子。

拿不准的一律核对原始资料，不要凭印象判断。${NET}

另外报告这两类问题：
- 审查中发现的中文法律错误（kind 写 zh-error）。
${EN2 ? '- 明显应当注英文而没有注的地方：要件、例外、判断标准、证明标准的名称在所在的 ## 节里第一次出现时，后面没有括号里的英文（kind 写 missing）。\n- 规则框以外的 “> ” 行（kind 写 missing，fix 写“删除这一行”；它带着中文里没有的英文术语时，fix 里写明把术语移到中文的哪个括号里）。\n- 规则框里的英文规则不完整：读者只能看到这一句英文规则，它漏了要件或者主要的例外（kind 写 mismatch）。' : '- 明显应当有英文规则句而没有的地方：一个要件、例外或判断标准用中文讲完了，后面没有 “> ” 行（kind 写 missing）。'}

每条意见写明：行号；kind（wrong-law 法律错误 / mismatch 与中文不一致 / term 术语 / quote 引文 / language 英文表达 / missing 缺英文 / zh-error 中文错误）；原文（照录有问题的那句英文或中文）；问题是什么，依据是什么；改成什么（给出可以直接替换的完整句子）；严重程度（high：法律错误或与中文矛盾；medium：不完整、不精确、术语不当；low：表达可以更好）。
没有问题的句子不要报告，不要为了凑数而提意见；但真有问题的一条都不要放过，文件后半部分要和前半部分审得一样细。`
}

const integrityPrompt = (u) => {
  const h = head(u)
  return `${INTRO}

你是这本书的责任编辑。${h.file}（${h.what}）刚由一位编辑补上了英文，改之前的版本保存在 ${h.backup}。你的任务有两项：确认原有的中文内容没有被删改；确认英文按 ${ENDOC} 规定的位置${EN2 ? '' : '和分量'}补全了。只报告，不要修改任何文件。

步骤：
1. 读 ${ENREAD}，以及 ${EN2 ? 'content/exemplar-en2.md' : 'content/exemplar-en.md'}。
2. 运行：${h.diff}
   对它列出的每一处，打开两个版本对照，作出判断：为了放英文而精简了图表说明、或者改正了错误，属于可以接受（但要看改得对不对）；规则、例外、数字、例题的事实或分析、易错点、加州规定被删掉、缩写或改变了意思，属于内容丢失（kind 写 lost 或 altered，fix 里给出应当恢复的原文）。数量变化（图、表、例题、提示框的个数）也要逐项解释。
3. 运行：${h.check}
   错误逐条报告（kind 写 check）；提示逐条判断，有道理的也报告。
4. 通读改之后的文件，按 ${EN2 ? 'ENGLISH2.md “保留的”各项' : 'ENGLISH.md 第一部分的七个位置'}逐项检查有没有遗漏（kind 写 missing-english），具体到行号和应当补什么：
   - #### 小标题的英文名是否是通行的叫法；
   - 每个 ## 和 ### 是否有带英文的规则框；
${EN2 ? '' : '   - 每个要件、定义、判断标准、例外、限制、举证责任、效果或救济的中文讲解后面，是否有一行英文规则句；\n'}   - 每个 ## 节里术语、判断标准、证明标准、法条用语第一次出现时是否有英文；
   - 图里表示法律概念的节点、表格的表头和行名是否有英文；
${EN2 ? '   - 每个易错点是否在括号里写出了错误选项常见的英文说法，例题的关键事实是否标了英文；\n   - 规则框以外是否还有 “> ” 开头的英文行（应当删除）。\n5. 版式（kind 写 placement 或 figure）：图加了英文之后节点是否仍然是短语而不是句子；表格是否因为加英文而过宽；括号里的英文是否过长、打断了中文句子；全文加粗是否超过一成。\n6. 篇幅：这个文件刚压缩过。补英文的编辑有没有借机添加讲解、例题或易错点（kind 写 altered，fix 写“删去新增的内容”）。' : '   - 每个易错点是否有英文说法和 “> ” 行，每个加州框是否有 “> ” 行，例题的关键事实是否标了英文。\n5. 版式（kind 写 placement 或 figure）：英文行是否紧跟它对应的中文、放在例题之前；有没有连着两条英文行、直接放在标题下面的英文行、与规则框完全重复的英文行、没有内容的空话；图加了英文之后节点是否仍然是短语而不是句子；表格是否因为加英文而过宽；全文加粗是否超过一成。\n6. 分量：与样章相比是否明显偏少，文件后半部分是否比前半部分稀。偏少的节逐一点名。'}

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

先读 ${ENREAD}，再通读 ${h.file}，然后处理下面的每一条意见：
- 先核实意见本身对不对。涉及法律对错的，自己判断并在必要时核对原始资料，不要照单全收。${NET}
- 意见成立的，按它的建议改；你有更准确、更自然的改法就用你的。意见不成立的不改，在报告里写明理由。
- lost / altered：对照备份把原文恢复回来（保留已经加上的英文）。
- missing / missing-english：按 ${ENDOC} 补上英文，质量要求与别处相同。${EN2 ? '规则框以外不写 “> ” 行。' : ''}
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

1. 先读 ${ENREAD}，再通读 ${h.file}。
2. 独立地把文件里的每一句英文再审一遍，不要因为前面有人审过就放松：规则框里的英文、${EN2 ? '' : '正文和提示框里的 “> ” 行、'}#### 英文名、括号里的术语、图表里的英文。${EN2 ? '规则框以外不应当再有 “> ” 行，见到就删。' : ''}对照中文逐句看：法律上是否准确（要件、例外、数字、主体、多数规则与少数规则）；是否与中文说同一件事；术语是否通行、前后一致；引文是否与原文一致；英文是否自然。假定还有错误没有被发现。拿不准的核对原始资料。${NET}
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

// ---- Condensation (whole book from about 3.17 to about 2.0 million characters) ----
const chead = (u) => {
  const file = `content/${u.subject}/${u.name}.md`
  const dir = `${CDIR}/${u.subject}`
  const inv = `${dir}/${u.name}.inv.md`
  const backup = `${dir}/${u.name}.before.md`
  const check = `node tools/check.mjs ${file}` + (u.codes.length ? ` --codes "${u.codes.join(',')}"` : '') + (CONDENSE_ONLY ? ' --en2' : '')
  const count = `${HANZI} ${file} --target ${u.target}`
  const what = `《${u.subjectName}》第 ${u.code} 章「${u.title}」的第 ${u.part} 部分（共 ${u.parts} 部分），包含编号 ${u.codes.join('、') || '（本章不分节）'}`
  return { file, dir, inv, backup, check, count, what }
}

const CINTRO = `这是一本写给中文读者的加州律师考试（California Bar Exam）教材，共七科，读者把它当唯一的教材，用来备考。全书各章已经写完并经过多轮审校，法律内容是可靠的，但篇幅太大：七科正文约 317 万字。读者要求压到约 200 万字，同时一条规则都不能丢。读者的原话：“规则、例外、数字、图全部保留；删掉同一条规则在正文、图、例题、易错点里反复讲的部分；低频考点的次要例题和背景材料压缩。”他还要求版面紧凑、层级分明，每个知识点一眼能找到。

工作目录：${ROOT}（下面的路径都相对于它）。编写规范：content/AUTHORING.md。`

const invPrompt = (u) => {
  const h = chead(u)
  return `${CINTRO}

你是这本书的责任编辑。${h.file}（${h.what}）即将压缩：现有约 ${u.cur} 字，目标约 ${u.target} 字（${u.lo} 到 ${u.hi} 之间）。字数的口径是正文的汉字数，不含图的 JSON 和英文行，用这个命令数：${h.count}
压缩之前需要一份“必须保留的内容清单”：下一位编辑按它删改，再下一位审稿人按它逐项核对。你的任务是写这份清单。只写清单，不要修改 ${h.file}。

先读：content/AUTHORING.md；${h.file} 全文；这一单元的旧笔记 content/_source/${u.subject}/${u.name}.old.txt 和刷题要点 content/_source/${u.subject}/${u.name}.drills.txt（读者原来的材料，看得出他看重什么、题目考什么；文件不存在就跳过）；官方范围提纲 content/scope/${u.subject}.txt 里与本单元有关的部分。

清单写到 ${h.inv}（先 mkdir -p ${h.dir}），用 Markdown，按文件里 ##、### 的顺序，每一节写下面几部分（章首在最前面单列）：

1. 考试权重：高、中、低，加一句理由。依据是 MBE 各部分的比重、加州论述题里出现的多少、这一节在刷题要点和旧笔记里的分量${u.subject === 'civpro' ? '，以及标题上的 freq 标记（H 高、M 中、L 低）' : ''}。
2. 必须保留的条目。逐条编号（如 ${u.codes[0] || u.code}-01、-02……），一条一行，格式：编号｜类型｜内容｜主讲位置（哪个 #### 小标题下）。
   - 类型：规则、要件、例外、标准、数字或期限、举证责任、效果或救济、判例、加州规定、定义、易错点。
   - 内容用一句话写，要具体到可以拿来核对：数字、条文号、案名，以及“多数州”“除非”“仅在……时”这样的限定，都写出来。不要写成“讲了某某规则”这样的标题。
   - 文件里讲到的每一条规则、要件、例外、判断标准、数字、期限、法条编号、最高法院判例及其结论、加州与联邦规则或多数规则的差别，都要列入，一条不漏。只出现在图或表里、正文没有的内容也要列入（注明在哪张图表里）。
   - 同一条规则在几处重复出现的只列一次，在“主讲位置”后面加注“重复于：……”。
   - 易错点只列真正的陷阱（考生常选的错误选项和它错在哪里）。只是把规则再说一遍的易错点不列，归到第 5 部分。
3. 例题。每个例题一行：标题｜说明哪一条（条目编号）｜评级｜理由。
   - A：应当保留。这条规则不举例就难懂；或者它是刷题要点、旧笔记里的典型题型；或者它演示了容易出错的适用。
   - B：可并可删。与另一个例题说明同一点，或者可以压成正文里的一句话。
   - C：可以删。只是规则的直接套用，删去不影响理解。
   同一条规则有几个例题的，最多一个评 A（确实演示不同适用情形的除外）。
4. 图和表。每张一行：标题｜类型｜表达什么。两张表达同一内容的，注明“与……重复”，并说明哪一张更好。
5. 可以删或压缩的内容，逐项指出位置（小标题加开头几个字）：重复讲解的段落；只复述规则的易错点；沿革、学说争论和背景介绍；罗列的次要判例和案情细节；过长的中国法对照；与本科目其他文件重复的内容（用 Grep 在 content/${u.subject}/ 里核实哪个文件是主讲；别处主讲的，本文件只需要留一句结论加交叉引用 [[编号]]，写明引用哪个编号）。
6. 小标题的整理建议：哪些 #### 不是独立的知识点（“概述”“小结”“其他问题”，或者下面只有一两句话），应当并入哪一个。

清单的最后是“字数分配”：一张表，列出每一节现有的字数（来自上面的命令）和建议压缩后的字数。各节建议字数之和应当在 ${u.lo} 到 ${u.hi} 之间。权重高的节多留，权重低的节压得多；但每一节的建议字数必须容得下它的全部必须保留条目（每条按 40 到 80 字估算，再加上保留的例题，每个约 150 到 250 字）。如果这样算下来全文最少也要超过 ${u.hi} 字，如实写出你估计的最低字数和原因，不要为了凑目标而少列条目。

清单要写全。文件很长，后半部分要和前半部分一样细。写完后自己核一遍：在文件的前、中、后各挑几个段落，确认其中的规则都在清单里。

按要求的结构回复：条目数；例题 A、B、C 各几个；图、表各几张；每一节的权重、现有字数和建议字数；你估计的全文最低字数；需要提醒下一位编辑的事。`
}

const condPrompt = (u, inv) => {
  const h = chead(u)
  return `${CINTRO}

你是这本书的定稿编辑。任务：把 ${h.file}（${h.what}）从现在的约 ${u.cur} 字压到约 ${u.target} 字（${u.lo} 到 ${u.hi} 之间都可以），一条规则都不丢。字数的口径是正文的汉字数，不含图的 JSON 和英文行，用这个命令数：${h.count}

先做：
1. 读 content/AUTHORING.md 全文（文风和格式都以它为准）。
2. 读“必须保留的内容清单” ${h.inv}。它由另一位编辑刚刚写成，列出了每一节必须保留的条目、每个例题的评级（A 保留、B 可并可删、C 可删）、可以删的内容和各节的字数分配建议。${inv ? `清单的概况：${JSON.stringify(inv)}` : '清单这一步没有返回概况：如果这个文件不存在或者明显不完整，你先自己按同样的办法列出每一节必须保留的规则，再动手。'}
3. 备份：mkdir -p ${h.dir}；如果 ${h.backup} 还不存在，cp ${h.file} ${h.backup}；已经存在就不要覆盖。
4. 通读 ${h.file}。

怎么压。按下面的顺序做，前面的做完还超出上限，再做后面的：
1. 删重复。一条规则只在一处讲清楚，就是清单里的“主讲位置”。规则框下面的正文不再把规则框复述一遍，直接展开要件。图前面只用一句话引出这张图回答什么问题；图后面不再用文字把图重讲一遍。例题的分析不重讲规则，只写这条规则用在这组事实上的结论和关键理由。只复述规则的易错点删去，其中如果有别处没有的信息，并进正文。
2. 例题。评 C 的删去；评 B 的并入相邻的例题或者删去；评 A 的保留并压缩：事实不超过三句，分析先给结论、再用一两句说理由。你对评级有不同判断时按你的判断办，在报告里写明。
3. 背景。沿革、学说争论、判例的案情细节、罗列的下级法院判例，删去或压成一句。最高法院的里程碑判例保留案名和结论。与中国法的对照只在差别容易导致做错题时保留，一两句。
4. 权重低的节：规则框、要件或例外的列表、已有的图表、一个例题，其余从简。
5. 文字。删去预告、过渡和总结的句子（“下面分别说明”“如前所述”“综上”），删去同义反复；并列的内容能用列表或表格说清的，不写成大段文字。

不能动的：
- 清单里必须保留的每一条都要还在。表述可以更短，法律含义不能变：条件、例外、数字、条文号、案名和限定词（“多数州”“通常”“除非”“仅在……时”）一个都不能丢。拿不准删掉一句话会不会丢掉一条规则，就留着。
- 所有 ## 和 ### 标题、编号和先后顺序不变。每个规则框都保留：中文规则，加一行 “> ” 开头的英文规则。
- 图和表全部保留，这是读者明确要求的。只有两张图表表达完全相同的内容时，才删去较差的一张，并在报告里写明。图里的文字可以改短，不要重画，不要换类型。每张图前面仍然要有一句引出它的话。
- 不添加新的法律内容。不为了省字把几条规则糅成一句含糊的话。保留下来的规则不改变实质。
- 术语的英文：每个 ## 节里术语第一次出现时写成“中文（English）”。原来带英文的那一处被删了，就把英文移到现在第一次出现的地方。加粗只用于术语第一次出现。
- 交叉引用：[[编号]] 指向的内容如果在本文件里被你删了，改掉这个引用。清单建议改为引用其他文件的，引用那个编号。
- 规则框以外不写 “> ” 开头的英文行；见到就删（它带着中文里没有的英文术语时，先把术语写进中文的括号里）。

顺手做两件与版式有关的事。新的版式里，每个 #### 小标题在页面左侧自动编号 1、2、3……，列表项开头的小标题会加下划线突出：
(a) 整理 #### 小标题，让每一个都是一个独立的知识点。“概述”“小结”“其他问题”这类并入相邻的知识点；下面只有一两句话的并入相邻的；标题用名词短语点明这个知识点是什么，不写成句子，不自己加序号。格式是“#### 中文 | English Name”${CONDENSE_ONLY ? '，合并或改名后的标题也要有英文名' : '；原来没有英文名的不用补，下一步会统一补'}。
(b) 列表项或段落以一个名称开头、后面再展开的（例如“车主。任何人经车主许可开车时有过失的……”），把这个名称用一对双下划线标出来：“__车主__。任何人……”。句号或冒号写在下划线外面；名称后面有英文注释的写成“__车主__（owner）。”；名称同时是第一次出现的术语的写成“__**善意买受人**__（bona fide purchaser）。”。名称不超过 20 个字，里面不能有句号。同一个列表里要么每一项都这样写，要么都不写；开头是一个完整的句子而不是名称的，不要标。

做完以后：
1. 运行：${h.check}　把错误全部改正。
2. 运行：${h.count}　看各节和全文的字数。超过 ${u.hi} 就继续按上面的顺序压；低于 ${u.lo} 说明删多了，对照清单和备份，把删掉的例题或说明挑重要的补回来。清单估计的最低字数高于上限时，以不丢条目为准，压到那个最低字数附近即可，并在报告里说明。
3. 对照清单从头到尾核一遍：每一条必须保留的条目在现在的文件里都找得到。
4. 把压缩后的文件通读一遍。读起来应当是一本编辑过的教科书：句子通顺，前后衔接，没有删改留下的断头句，没有指代不明的“上述”“该规则”。

只修改 ${h.file} 这一个文件（以及建立备份）。不要运行 tools/build.mjs，不要提交。

按要求的结构回复：压缩前后的字数；删去的例题（标题）；删去或合并的图表和理由；合并或改名的小标题；你没有把握的删改（位置、原文、现在的写法），供核对的人重点看。`
}

const cchkPrompt = (u, inv, cond) => {
  const h = chead(u)
  return `${CINTRO}

你是一位严格的美国法审稿人，负责核对压缩有没有伤到内容。${h.file}（${h.what}）刚由一位编辑从约 ${u.cur} 字压缩到目标 ${u.target} 字左右。压缩前的版本保存在 ${h.backup}；另一位编辑在压缩之前写的“必须保留的内容清单”在 ${h.inv}。假定压缩过程中丢了规则、改变了一些句子的法律含义，你的任务是把它们找出来并直接改正。${cond ? '' : `
注意：压缩这一步没有返回报告，文件可能只压了一部分，也可能还没有备份（没有备份就先 mkdir -p ${h.dir} 再用 git show HEAD:bar-study-notes/${h.file} > ${h.backup} 取得压缩前的版本；如果 git diff 显示这个文件没有改动，说明压缩根本没有做）。没有压完的部分，由你按清单和“读者的原话”压完：删重复讲解、删评 C 的例题、压缩背景，规则一条不丢，图表全部保留；然后再做下面的核对。`}

先读 content/AUTHORING.md、清单、压缩后的文件全文，再用 diff ${h.backup} ${h.file} 逐节对照两个版本。${inv ? '' : '清单这一步可能没有完成：如果清单文件不存在或者明显不完整，就以备份为准，逐段对照。'}

核对：
1. 清单逐条核对。清单里每一条必须保留的条目，在压缩后的文件里原来那一节之内找到它，确认内容完整准确：数字、期限、条文号、案名、条件、例外和限定词都在。缺的、只剩半句的、含义变了的，都改正。
2. 清单之外。清单可能有遗漏。逐节对照备份和现稿的小标题、列表项、表格的行、图的节点：备份里有、现稿里没有的规则性内容（规则、要件、例外、数字、判例结论、加州差别），不管清单有没有列，都要补回。被删的如果只是重复的讲解、例题、背景，不用恢复。
3. 改写过的句子。对每一处不是单纯删除、而是改写或合并过的句子，对照原文确认法律含义没有变：有没有把“可以”压成“必须”，把“多数州”压没了，把两个条件压成一个，把例外并进了规则。
4. 保留的例题：事实是否仍然足以支持结论，分析是否仍然正确，是否还对得上它所说明的规则。
5. 结构：## 和 ### 的标题、编号、顺序与备份相同；每个规则框都在，有中文和一行英文；图和表的数量与备份相符（编辑报告删去的除外；判断删得对不对，删错的恢复）；每张图前面有引出它的一句话；[[…]] 交叉引用有效；每个 ## 节里术语第一次出现时有英文；规则框以外没有 “> ” 行。
6. 双下划线的小标题（“__名称__。”）用得对不对：只用在列表项或段落开头的名称上；同一个列表里要么都有、要么都没有；没有标在完整的句子上。
7. 核对中觉得可疑的规则表述，查原始资料确认。${NET}

发现的问题直接在 ${h.file} 里改正：缺的条目从备份里取回，压到必要的长度，放回原来的位置；含义变了的改回准确的说法。不要借机扩写，也不要改动没有问题的地方。

改完以后：
1. 运行：${h.check}　必须没有错误。
2. 运行：${h.count}　记下最终字数。补回内容后略微超出上限（${u.hi}）没有关系，不要为了字数再删规则；超出一成以上、而文件里还有明显的重复讲解时，可以再删重复。低于下限（${u.lo}）而清单里评 A 的例题被删了的，补回最重要的几个。

只修改 ${h.file} 这一个文件。不要运行 tools/build.mjs，不要提交。

${cond ? `编辑的报告（他没有把握的地方要重点核对）：\n${JSON.stringify(cond, null, 1)}\n\n` : ''}按要求的结构回复：清单条目总数；补回的条目（编号或位置，加内容）；含义被改变而由你改正的句子（位置、压缩后的写法、改正后的写法）；恢复的图表或例题；最终字数；图表在压缩前后的数量；检查是否通过；仍然无法确定的问题；结论（ok：可以进入下一步；needs-work：还有没解决的问题，写明是什么）。`
}

const INV_SCHEMA = {
  type: 'object',
  properties: {
    items: { type: 'number' },
    examples: { type: 'object', properties: { a: { type: 'number' }, b: { type: 'number' }, c: { type: 'number' } } },
    figures: { type: 'number' },
    tables: { type: 'number' },
    sections: { type: 'array', items: { type: 'object', properties: { code: { type: 'string' }, weight: { type: 'string' }, now: { type: 'number' }, target: { type: 'number' } }, required: ['code', 'weight'] } },
    minimum: { type: 'number' },
    notes: { type: 'array', items: { type: 'string' } },
  },
  required: ['items', 'sections'],
}
const COND_SCHEMA = {
  type: 'object',
  properties: {
    before: { type: 'number' },
    after: { type: 'number' },
    checkPassed: { type: 'boolean' },
    removedExamples: { type: 'array', items: { type: 'string' } },
    removedFigures: { type: 'array', items: { type: 'string' } },
    topicChanges: { type: 'array', items: { type: 'string' } },
    unsure: { type: 'array', items: { type: 'object', properties: { where: { type: 'string' }, before: { type: 'string' }, after: { type: 'string' } }, required: ['where'] } },
    notes: { type: 'array', items: { type: 'string' } },
  },
  required: ['before', 'after', 'checkPassed'],
}
const CCHK_SCHEMA = {
  type: 'object',
  properties: {
    items: { type: 'number' },
    restored: { type: 'array', items: { type: 'string' } },
    altered: { type: 'array', items: { type: 'object', properties: { where: { type: 'string' }, was: { type: 'string' }, now: { type: 'string' } }, required: ['where'] } },
    restoredFigures: { type: 'array', items: { type: 'string' } },
    after: { type: 'number' },
    figuresBefore: { type: 'number' },
    figuresAfter: { type: 'number' },
    checkPassed: { type: 'boolean' },
    open: { type: 'array', items: { type: 'string' } },
    verdict: { type: 'string', enum: ['ok', 'needs-work'] },
  },
  required: ['restored', 'altered', 'after', 'checkPassed', 'verdict'],
}

const condenseStage = async (prev, u) => {
  if (cfg.fillOnly || !CONDENSE || u.overview) return prev
  const inv = await agent(invPrompt(u), { label: `inventory:${id(u)}`, phase: 'Inventory', schema: INV_SCHEMA })
  if (!inv) log(`${id(u)}：清单没有返回结果，压缩时由编辑自己列`)
  const cond = await agent(condPrompt(u, inv), { label: `condense:${id(u)}`, phase: 'Condense', schema: COND_SCHEMA })
  if (!cond) log(`${id(u)}：压缩没有返回结果，由核对的人接手`)
  const cchk = await agent(cchkPrompt(u, inv, cond), { label: `ccheck:${id(u)}`, phase: 'Check', schema: CCHK_SCHEMA })
  if (!cchk) log(`${id(u)}：压缩后的核对没有返回结果`)
  if (!cond && !cchk) throw new Error(`condense failed: ${id(u)}`)
  return {
    ...prev,
    condense: {
      target: u.target, before: cond?.before ?? u.cur, after: cchk?.after ?? cond?.after ?? null, items: cchk?.items ?? inv?.items ?? null,
      restored: cchk?.restored || [], altered: cchk?.altered || [], removedExamples: (cond?.removedExamples || []).length, removedFigures: cond?.removedFigures || [], restoredFigures: cchk?.restoredFigures || [],
      figs: cchk ? [cchk.figuresBefore ?? null, cchk.figuresAfter ?? null] : null, checkPassed: cchk?.checkPassed ?? cond?.checkPassed ?? false,
      verdict: cchk?.verdict || 'unchecked', open: cchk?.open || [], minimum: inv?.minimum ?? null, steps: { inventory: !!inv, condense: !!cond, check: !!cchk },
    },
  }
}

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
  // 2b. Condense (inventory → condense → independent check), when asked for.
  condenseStage,
  // 3. Add English.
  async (prev, u) => {
    if (cfg.fillOnly || CONDENSE_ONLY) return prev
    const enrich = await agent(enrichPrompt(u), { label: `enrich:${id(u)}`, phase: 'Enrich', schema: ENRICH_SCHEMA })
    if (!enrich) throw new Error(`enrich failed: ${id(u)}`)
    return { ...prev, enrich }
  },
  async (prev, u) => {
    if (cfg.fillOnly || CONDENSE_ONLY) return prev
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
    if (cfg.fillOnly || CONDENSE_ONLY) return prev
    let fix = null
    if (prev.findings.length) {
      fix = await agent(fixPrompt(u, prev.findings, prev.enrich), { label: `fix:${id(u)}`, phase: 'Fix', schema: FIX_SCHEMA })
      if (!fix) log(`${id(u)}：修改没有返回结果，审稿意见交给最后一道检查处理`)
    }
    return { ...prev, fix }
  },
  async (prev, u) => {
    if (cfg.fillOnly) return { unit: id(u), fillOnly: true, fill: prev.fill ? { applied: prev.fill.applied.length, rejected: prev.fill.rejected, open: prev.fill.open_questions || [], otherFiles: prev.fill.other_files || [] } : null, recheck: prev.recheck ?? null }
    if (CONDENSE_ONLY) return { unit: id(u), condenseOnly: true, condense: prev.condense ?? null }
    const verify = await agent(verifyPrompt(u, prev.findings, prev.fix, prev.reviewMissing + (prev.findings.length && !prev.fix ? '；按审稿意见修改的一步没有完成，下面的意见都还没有处理' : '')), { label: `verify:${id(u)}`, phase: 'Verify', schema: VERIFY_SCHEMA })
    const count = (sev) => prev.findings.filter((f) => f.severity === sev).length
    const out = {
      unit: id(u),
      fill: prev.fill ? { applied: prev.fill.applied.length, rejected: prev.fill.rejected, open: prev.fill.open_questions || [], otherFiles: prev.fill.other_files || [] } : null,
      recheck: prev.recheck ?? null,
      overview: prev.overview ?? null,
      condense: prev.condense ?? null,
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
  needsWork: done.filter((r) => (r.condense && (r.condense.verdict !== 'ok' || !r.condense.checkPassed)) || (!r.fillOnly && !r.condenseOnly && (!r.verify || r.verify.verdict !== 'ok' || !r.verify.checkPassed))).map((r) => r.unit),
  condensed: done.filter((r) => r.condense).map((r) => ({ unit: r.unit, before: r.condense.before, after: r.condense.after, target: r.condense.target, verdict: r.condense.verdict, restored: r.condense.restored.length, altered: r.condense.altered.length })),
  results: done,
}
