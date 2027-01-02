export const meta = {
  name: 'complete-civpro-r4b',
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
const cfg = {"subject": "civpro", "subjectName": "民事诉讼法", "caRequired": true, "files": [{"name": "A-1", "codes": ["A.1", "A.2", "A.3"], "title": "联邦事物管辖", "next": ""}, {"name": "A-2", "codes": ["A.4", "A.5", "A.5(a)", "A.6", "A.6(a)", "A.7", "A.8"], "title": "联邦事物管辖", "next": ""}, {"name": "A-3", "codes": ["A.9", "A.10"], "title": "联邦事物管辖", "next": "A.11"}, {"name": "B-1", "codes": ["B.1", "B.1(a)", "B.1(b)", "B.2"], "title": "对人管辖", "next": "B.3"}, {"name": "C-1", "codes": ["C.1", "C.1(a)", "C.2"], "title": "送达与通知", "next": "C.3"}, {"name": "D-1", "codes": ["D.1", "D.1(a)", "D.2"], "title": "地区管辖与移转", "next": "D.3"}, {"name": "E-1", "codes": ["E.1", "E.1(a)", "E.2"], "title": "联邦法院适用的法律", "next": "E.3"}, {"name": "F-1", "codes": ["F.1", "F.2", "F.2(a)", "F.3", "F.4"], "title": "禁令与临时限制令", "next": "F.5"}, {"name": "G-1", "codes": ["G.1", "G.2", "G.3", "G.4", "G.5", "G.5(a)", "G.5(b)", "G.5(c)"], "title": "诉状", "next": ""}, {"name": "G-2", "codes": ["G.6", "G.7", "G.7(a)", "G.8"], "title": "诉状", "next": "G.9"}, {"name": "H-1", "codes": ["H.1", "H.2", "H.3"], "title": "向法院所作的证明与制裁", "next": "H.4"}, {"name": "I-1", "codes": ["I.1", "I.2", "I.3", "I.3(a)", "I.3(b)", "I.4", "I.5"], "title": "当事人与请求的合并", "next": ""}, {"name": "I-2", "codes": ["I.6", "I.7", "I.7(a)", "I.8"], "title": "当事人与请求的合并", "next": "I.9"}, {"name": "J-1", "codes": ["J.1", "J.2", "J.3", "J.3(a)", "J.4"], "title": "发现程序", "next": ""}, {"name": "J-2", "codes": ["J.5", "J.6", "J.6(a)", "J.7", "J.7(a)", "J.8", "J.9"], "title": "发现程序", "next": ""}, {"name": "J-3", "codes": ["J.10", "J.11", "J.11(a)", "J.12"], "title": "发现程序", "next": "J.13"}, {"name": "K-1", "codes": ["K.1", "K.1(a)", "K.1(b)", "K.2", "K.3"], "title": "审前会议与审前令", "next": "K.4"}, {"name": "L-1", "codes": ["L.1", "L.1(a)", "L.1(b)", "L.2", "L.3"], "title": "动议", "next": ""}, {"name": "L-2", "codes": ["L.4", "L.4(a)", "L.5", "L.5(a)"], "title": "动议", "next": ""}, {"name": "L-3", "codes": ["L.6"], "title": "动议", "next": "L.7"}, {"name": "M-1", "codes": ["M.1", "M.2", "M.3", "M.4"], "title": "裁决与判决", "next": "M.5"}, {"name": "N-1", "codes": ["N.1", "N.2"], "title": "请求排除与争点排除", "next": "N.3"}, {"name": "O-1", "codes": ["O.1", "O.1(a)", "O.1(b)", "O.1(c)", "O.1(d)", "O.1(e)", "O.1(f)", "O.1(g)", "O.1(h)"], "title": "上诉", "next": ""}, {"name": "O-2", "codes": ["O.2"], "title": "上诉", "next": "O.3"}]}
const units = [{"subject": "civpro", "subjectName": "民事诉讼法", "name": "I-2", "chapter": "I", "code": "I", "title": "当事人与请求的合并", "en": "Joinder & Class Actions", "part": 2, "parts": 2, "codes": ["I.6", "I.7", "I.7(a)", "I.8"], "next": "I.9", "overview": false}, {"subject": "civpro", "subjectName": "民事诉讼法", "name": "N-1", "chapter": "N", "code": "N", "title": "请求排除与争点排除", "en": "Preclusion / Res Judicata & Collateral Estoppel", "part": 1, "parts": 1, "codes": ["N.1", "N.2"], "next": "N.3", "overview": false}]
const GAPS = {"I-2": [{"file": "I-2", "code": "I.9", "topic": "股东派生诉讼与非法人团体的代表诉讼（Rule 23.1、Rule 23.2）", "kind": "missing", "severity": "medium", "detail": "教材没有任何一节讲派生诉讼本身的规则，只在三处顺带提到：H.1（起诉状须宣誓，Rule 23.1(b)）、M.3（撤诉须经法院批准，Rule 23.1(c)、Rule 23.2）、E.1(a)（Cohen 案的费用担保）。Rule 23.1 属于大纲“当事人与请求的合并（含集团诉讼）”一项，与 I.7、I.8 相邻，现有各节都放不进去，需要在 I 章末尾新增一节 I.9（可与下一条 Rule 17、Rule 25 合写为“当事人适格、替换与派生诉讼”）。应写入的内容（条文已对照 LII 现行文本，2007 年文体修订后未再修改）：\n1. 性质。公司或非法人团体的一名或数名股东、成员，为执行公司本可主张而没有主张的权利起诉；请求属于公司，胜诉所得归公司（Rule 23.1(a)）。与集团诉讼的区别：集团成员主张的是各自的请求；派生诉讼不适用 Rule 23(a) 的四项前提，也没有退出权。\n2. 代表充分。原告看来不能公平、充分地代表处境相似的其他股东或成员执行公司权利的，诉讼不得维持（Rule 23.1(a)）。\n3. 起诉状必须经宣誓核实，并且必须（Rule 23.1(b)）：(1) 主张原告在所诉交易发生时是股东或成员，或者其股份、成员资格是此后依法律的运作（例如继承）转移给他的，即同时持股规则（contemporaneous ownership）；(2) 主张本诉不是为使法院取得本来没有的管辖而串通提起的（与 28 U.S.C. § 1359 呼应，见 A.3）；(3) 具体陈述（with particularity）原告为促使董事或类似机关、必要时还有股东或成员采取所希望的行动而作的努力，以及没有取得该行动或者没有作此努力的理由。\n4. 请求前置及其豁免由实体法决定。Rule 23.1 只规定诉答要写到多具体；是否必须先向董事会提出请求、什么情形下请求属于徒劳而可以免除（demand futility），依公司设立州的法律，请求依联邦法产生时也是如此（Kamen v. Kemper Financial Services, Inc., 500 U.S. 90 (1991)）。\n5. 和解、自愿撤诉、妥协必须经法院批准，并按法院指定的方式通知股东或成员（Rule 23.1(c)）；原告不能依 Rule 41(a)(1) 单方撤诉。\n6. 管辖与地区。公司是必要当事人。公司的管理层与原告股东对立（拒绝起诉、反对诉讼）的，判断分散管辖时公司列为被告（Smith v. Sperling, 354 U.S. 91 (1957)），原告须与公司及其他被告都不同州。争议金额按公司主张所受的损害计算，不按原告个人的利害计算（Koster v. (American) Lumbermens Mutual Casualty Co., 330 U.S. 518 (1947)）。地区：公司本来可以起诉同一批被告的任何司法区都可以（28 U.S.C. § 1401）。\n7. 交叉引用：陪审权按公司请求的性质逐个争点判断（Ross v. Bernhard，见 K.2）；州法要求原告提供费用担保的，分散管辖案件适用州法（Cohen v. Beneficial，见 E.1(a)）。\n8. Rule 23.2。以若干成员为代表人、代表非法人团体及其成员起诉或应诉的，只有代表人看来能公平、充分地保护团体及其成员的利益才可以维持；法院可以作出相当于 Rule 23(d) 的命令，和解、自愿撤诉、妥协的程序比照 Rule 23(e)。", "evidence": "在 content/civpro 全部 24 个文件中 grep：“Rule 23.1”只命中 H-1:104 和 M-1:566（均为一句带过）；“derivative|派生诉讼|股东代表”其余命中是 Rule 14 的派生责任、G-1:291、E-1 的 Cohen、B-1 的 Shaffer 事实；“同时持股|contemporaneous|Kamen|demand futility|Smith v. Sperling|§ 1401”零命中。digest.txt 与 outline/civpro.txt 中 I 章只有 I.1–I.8，没有派生诉讼的小节。条文和判例已在 LII 核对：/rules/frcp/rule_23.1、/rules/frcp/rule_23.2、/uscode/text/28/1401、/supremecourt/text/500/90、/supremecourt/text/354/91、/supremecourt/text/330/518。", "lens": "mbe"}, {"file": "I-2", "code": "I.9", "topic": "真正利害关系人、诉讼能力、未成年人的代表与当事人替换（Rule 17、Rule 25）", "kind": "missing", "severity": "low", "detail": "全书没有 Rule 17 的内容；Rule 25 只在 A.3 讲分散管辖时提到 (c) 款（Freeport-McMoRan）。G.2 已讲 Rule 9(a)（诉讼能力不必主张、异议须具体否认），但“诉讼能力依哪里的法”“谁的名义起诉”“当事人死亡后怎么办”都没有讲。现有各节放不进去，建议写进 I 章末尾的新节 I.9（与 Rule 23.1 同节）。应写入的内容（条文已对照 LII 现行文本）：\nA. 真正利害关系人（Rule 17(a)）\n1. 诉讼必须以真正利害关系人（real party in interest）的名义进行，即依实体法享有所主张权利的人。下列人可以以自己的名义起诉，不必把受益人列为当事人：遗嘱执行人、遗产管理人、监护人、受托保管人（bailee）、明示信托的受托人、为他人利益而以自己名义订立合同的人、成文法授权的人。\n2. 典型适用：保险人赔付全部损失后代位的，保险人是唯一的真正利害关系人，必须以自己的名义起诉；只赔付一部分的，被保险人和保险人都是真正利害关系人（United States v. Aetna Casualty & Surety Co., 338 U.S. 366 (1949)）。债权全部转让后，受让人是真正利害关系人。\n3. 先补救、后驳回：法院不得因为没有以真正利害关系人的名义起诉而驳回，须在对方提出异议之后给予合理时间，让真正利害关系人追认、加入或者替换进来；此后诉讼视为自始由真正利害关系人提起（Rule 17(a)(3)），时效不重新计算。\n4. 三个概念要分开：真正利害关系人（谁享有实体权利）、诉讼能力（能否以自己的名义进行诉讼）、起诉资格（宪法第三条）。分散管辖看真正有利害关系的当事人的公民身份（A.3 已讲 Navarro 和 § 1332(c)(2)，加交叉引用即可）。\nB. 诉讼能力（Rule 17(b)）\n- 不以代表身份行事的自然人：依其住所地法；\n- 公司：依其设立所依据的法律；\n- 其他当事人：依法院所在州的法律；但合伙或其他非法人团体依该州法没有诉讼能力的，仍然可以用共同名称起诉或被诉，以执行依美国宪法或联邦法律存在的实体权利（Rule 17(b)(3)(A)）。\n- 对诉讼能力的异议须以具体否认提出（Rule 9(a)(2)，见 G.2）；多数法院认为不及时提出即放弃。\nC. 未成年人与无行为能力人（Rule 17(c)）\n- 有一般监护人、保佐人等代表人的，由代表人起诉或应诉；\n- 没有正式指定的代表人的，可以由 next friend 或 guardian ad litem 代为起诉；对诉讼中没有代表人的未成年人或无行为能力人，法院必须指定 guardian ad litem 或者作出其他适当的命令保护其利益。与 M.2 衔接：对这类被告，书记官不得作出缺席判决，法院作出缺席判决也以其代表人已经出庭为前提（Rule 55(b)）。\nD. 公职人员（Rule 17(d)）：以公务身份起诉或被诉的，可以只写职务名称，法院可以命令加上姓名。\nE. 当事人替换（Rule 25）\n1. 死亡（Rule 25(a)）：当事人死亡而请求不因此消灭的（是否消灭依实体法），法院可以命令由适当的人替换；任何当事人或者死者的继承人、代表人都可以提出动议。载明死亡事实的声明（statement noting the death）送达后 ==90 天==内没有提出替换动议的，由死者提起或针对死者的诉讼必须驳回；这 90 天可以依 Rule 6(b) 延长（1963 年修订说明）。替换动议和死亡声明，对当事人依 Rule 5 送达，对非当事人依 Rule 4 送达。数名原告或被告之一死亡、权利只对其余当事人存续的，诉讼在其余当事人之间继续。\n2. 丧失行为能力（Rule 25(b)）：法院可以依动议准许由代表人继续诉讼。\n3. 利益转让（Rule 25(c)）：诉讼可以由原当事人继续进行，除非法院依动议命令受让人替换或者与原当事人一并列为当事人（对分散管辖的影响 A.3 已述）。\n4. 公职人员（Rule 25(d)）：以公务身份为当事人的官员死亡、辞职或离任的，诉讼不中断，继任者自动替换；法院可以随时命令替换，没有命令不影响替换的效力。", "evidence": "在 content/civpro 全部文件中 grep：“Rule 17|17(a)|17(b)|17(c)|real party in interest|真正利害关系人|实际利害关系人|guardian ad litem|next friend|诉讼监护”零命中；“诉讼能力|capacity”只命中 G-1 的 Rule 9(a) 和 L-1 的加州比较；“Rule 25|25(a)|25(c)|25(d)|substitution|替换当事人|承继”只命中 A-1:929（Rule 25(c) 与分散管辖）；“死亡声明|statement noting”零命中。digest.txt 中也没有相应标题。条文在 LII 核对：/rules/frcp/rule_17、/rules/frcp/rule_25（含 1963 年修订说明）；Aetna 案在 /supremecourt/text/338/366 核对。", "lens": "mbe"}, {"file": "I-2", "code": "I.7", "topic": "加州框缺英文规则行（5 个框）：互争权利诉讼、交叉起诉状、集团诉讼要件、不划分三种类型、通知与和解", "kind": "missing", "severity": "medium", "detail": "5 个加州框都没有英文。建议补：\n(1) I.6「加州的互争权利诉讼」\n> Under `CCP § 386`, a stakeholder facing conflicting claims that may give rise to double or multiple liability may bring an action in interpleader or, if already sued, may interplead by cross-complaint. Because the superior court has general jurisdiction, neither diversity nor a minimum amount is required, but there is no nationwide service of process.\n(2) I.6「加州统一使用交叉起诉状」\n> California uses a single pleading, the cross-complaint, in place of the federal counterclaim, crossclaim, and third-party complaint (`CCP § 428.10`).\n(3) I.7「加州的集团诉讼」\n> Under `CCP § 382`, a California class action requires an ascertainable and sufficiently numerous class, a well-defined community of interest (predominant common questions of law or fact, class representatives with typical claims, and adequate representation), and substantial benefits that make class treatment superior to the alternatives. An order denying certification entirely is immediately appealable under the death knell doctrine.\n(4) I.7(a)「加州不划分三种类型」\n> California does not divide class actions into the Rule 23(b) categories: every class must show that common questions predominate and that class treatment offers substantial benefits. Notice and the right to opt out are determined by the court as due process and the nature of the case require.\n(5) I.8「加州：通知、费用、和解与上诉」\n> In California, the court decides whether and how class notice is given and may allocate its cost to either party; a class action may be settled or dismissed only with court approval. An unnamed class member must become a party of record, by intervening or moving to vacate the judgment, before appealing (*Hernandez v. Restoration Hardware, Inc.*).", "evidence": "I-2.md 的 5 个加州框（第 244、255、531、695、894 行）均无 `> ` 行。中文内容（Brinker、Sav-On、Noel、Linder、Daar、Hernandez、§ 386 各款）已核对无误。", "lens": "essay"}, {"file": "I-2", "code": "I.7", "topic": "Allapattah 的交叉引用指向 A.6，内容在 A.6(a)", "kind": "wrong", "severity": "low", "detail": "I.7 写「成员金额不足的请求可以依补充管辖并入（*Exxon Mobil Corp. v. Allapattah Services, Inc.*，见 [[A.6]]）」。A.6 本节没有提到 Allapattah，也没有讲集团成员金额不足时的补充管辖；这部分内容在子节 A.6(a)（「金额不足的请求可以依补充管辖留在案中（Exxon Mobil Corp. v. Allapattah Services, Inc.）。集团诉讼中缺席集团成员…」）。A.5 引同一内容时写的就是「见 [[A.6(a)]]」。应改为「见 [[A.6(a)]]」。", "evidence": "Grep「Allapattah」：A-2 中只在 A.5（引 [[A.6(a)]]）和 A.6(a) 出现，A.6 本节没有；I-2 I.7 在 06:53 UTC 仍为 [[A.6]]。", "lens": "consistency"}], "N-1": [{"file": "N-1", "code": "N.2", "topic": "司法禁反言的判断因素与 Keathley v. Buddy Ayers Construction（2026 年）", "kind": "thin", "severity": "low", "detail": "N.2 的“争点排除与相邻制度”表里司法禁反言只有一行（New Hampshire v. Maine），没有判断因素，也没有反映最高法院 2026 年的判决。建议在表后加一小段（判决已在 LII 核对）：\n1. 判断因素（New Hampshire v. Maine, 532 U.S. 742 (2001)）：后一主张与先前的主张明显不一致；当事人已经说服法院采纳了先前的主张，以致接受后一主张会让人觉得前后两个法院之一受了误导；不加禁止，主张者会取得不公平的利益或者使对方承受不公平的不利。这些因素不是僵硬的要件，也没有穷尽。\n2. 性质：衡平法上的原则，由法院裁量适用，目的是维护司法程序的诚信；先前的主张出于疏忽或错误的，通常不适用。\n3. Keathley v. Buddy Ayers Construction, Inc.（2026 年 6 月 11 日，全体一致）：债务人在第 13 章破产程序进行期间遭遇车祸，没有向破产法院申报这项人身损害请求，随后在联邦地区法院起诉；被告以司法禁反言为由取得简易判决。最高法院撤销原判：在假定（而未决定）司法禁反言可以适用于破产中未申报请求的情形、并且疏忽或错误可以构成例外的前提下，遗漏是否出于疏忽或错误，要看围绕遗漏的全部情况；第五巡回上诉法院只问债务人是否知道有关事实、是否有隐瞒的潜在动机，这一规则过于僵硬，又过于宽泛，不符合衡平原则个案判断的要求。", "evidence": "在 content/civpro 全部文件中 grep：“judicial estoppel|司法禁反言|New Hampshire v. Maine”只命中 N-1:976（比较表中的一行）；“Keathley”零命中。Keathley 判决提要在 LII /supremecourt/text/25-6 核对；New Hampshire v. Maine 的三项因素在 /supremecourt/text/532/742 核对。", "lens": "mbe"}, {"file": "N-1", "code": "N.1", "topic": "加州框缺英文规则行（5 个框）：首要权利理论、终局性、实体裁判的范围、争点排除、对照表；非相互争点排除只有中文", "kind": "missing", "severity": "high", "detail": "首要权利理论是加州既判力题必写的区别，5 个加州框都没有英文。建议补：\n(1) N.1「首要权利理论」\n> California defines a cause of action by the primary right invaded rather than by the transaction: a cause of action consists of the plaintiff's primary right, the defendant's corresponding duty, and a breach of that duty. A single injury gives rise to one cause of action however many legal theories or remedies are asserted, but one accident that causes both personal injury and property damage invades two primary rights and supports two causes of action.\n(2) N.1「判决的终局性与另案待决」\n> In California, a judgment is not final for purposes of preclusion while an appeal is pending or the time to appeal has not expired (`CCP § 1049`). A second action on the same cause of action between the same parties may instead be met by a demurrer or answer pleading that another action is pending (`CCP § 430.10(c)`).\n(3) N.1「实体裁判的范围」\n> In California, a dismissal for delay in prosecution and a voluntary dismissal before trial are without prejudice, there is no two-dismissal rule, and a judgment based on the statute of limitations is not on the merits. A judgment entered after a general demurrer is sustained bars only a later action on the same facts.\n(4) N.2「加州的争点排除」\n> In California, issue preclusion requires that the issue be identical, actually litigated, and necessarily decided in a prior proceeding that ended in a final judgment on the merits, and that it be asserted against a party to that proceeding or one in privity with a party (*Lucido v. Superior Court*). Mutuality is not required (*Bernhard v. Bank of America*); unlike the federal rule, a judgment is not final while an appeal is pending, and a default judgment is preclusive as to allegations essential to the judgment.\n(5) N.2「联邦规则与加州规则的对照」\n> California differs from the federal law of preclusion in three main respects: it defines the claim by primary rights rather than by transaction, it treats a judgment as final only when the appeal is concluded or the time to appeal has expired, and it gives issue-preclusive effect to default judgments.\n\n另外，N.2 的 `####` 相互性及其废除、防御性和进攻性的非相互援用（第 796–908 行）只有中文，N.2 规则框的英文也没有写，而案外人援用前诉认定是论述题最常见的问法。建议在「进攻性的非相互援用」一段后加：\n> Mutuality is no longer required. A nonparty to the first action may invoke issue preclusion defensively against a party who lost on the issue; offensive use is within the trial court's discretion and should be denied if the plaintiff could easily have joined the earlier action or if preclusion would be unfair to the defendant (*Parklane Hosiery Co. v. Shore*).", "evidence": "N-1.md 的 5 个加州框（第 521、553、557、1018、1029 行）均无 `> ` 行；全文件只有第 73、582 行两条英文（N.1、N.2 的规则框），没有非相互援用的英文。中文内容（Crowley、Mycogen、Boeken、§ 1049、Lucido、Bernhard 等）已核对无误。", "lens": "essay"}]}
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
