export const meta = {
  name: 'complete-civpro-r3a',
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
const units = [{"subject": "civpro", "subjectName": "民事诉讼法", "name": "G-1", "chapter": "G", "code": "G", "title": "诉状", "en": "Pleadings", "part": 1, "parts": 2, "codes": ["G.1", "G.2", "G.3", "G.4", "G.5", "G.5(a)", "G.5(b)", "G.5(c)"], "next": "", "overview": false}, {"subject": "civpro", "subjectName": "民事诉讼法", "name": "L-1", "chapter": "L", "code": "L", "title": "动议", "en": "Motions", "part": 1, "parts": 3, "codes": ["L.1", "L.1(a)", "L.1(b)", "L.2", "L.3"], "next": "", "overview": false}, {"subject": "civpro", "subjectName": "民事诉讼法", "name": "J-3", "chapter": "J", "code": "J", "title": "发现程序", "en": "Discovery", "part": 3, "parts": 3, "codes": ["J.10", "J.11", "J.11(a)", "J.12"], "next": "J.13", "overview": false}]
const GAPS = {"L-1": [{"file": "L-1", "code": "L.3", "topic": "提纲 VIII.C 简易判决：加州动议通知期中电子送达的 2 个法院工作日延长已取消（AB 540）", "kind": "outdated", "severity": "low", "detail": "L.3 加州框“送达方式对通知期的影响”一行写“适用电子送达延长期的，增加 2 个法院工作日”，其上的时间线图注写“邮寄或电子送达动议通知的，通知期相应延长”。AB 540（Stats. 2026, ch. 263）自 2027 年 1 月 1 日起删除了 `CCP § 1010.6` 中电子送达加 2 个法院日的规定，并在 `§ 437c(a)(2)` 的隔夜递送一项中写明“不包括电子送达”。应改为：听证前 ==81 天==的通知期不变；以邮寄送达的，寄往加州境内、美国其他州、美国境外分别增加 5 天、10 天、20 天；以传真、快递或其他隔夜递送方式送达的，增加 2 个法院日；电子送达自 2027 年起不再增加时间。图注改为“邮寄、传真或隔夜递送的，通知期相应延长；电子送达不延长”。该法没有过渡条款，2026 年 12 月以电子方式送达、期限落在 2027 年的文书如何计算，来源中未见定论，不必写入。", "evidence": "L-1.md:1297、1314；全科 grep “法院工作日|1010.6” 只有这两处相关。联网检索：[JD Supra：AB 540 Ends the Two-Court Day Extension for E-Service](https://www.jdsupra.com/legalnews/ab-540-ends-the-two-court-day-extension-2494460/)、[Blackletter：California Summary Judgment Deadlines 2027](https://blackletterapc.com/insights/california-summary-judgment-deadlines-2027-ab-540/)。该法 2026 年通过，在我的知识截止日期之后，只有检索结果为据，原文未能打开核对。", "lens": "scope"}, {"file": "L-1", "code": "L.2", "topic": "提纲 V.D 反SLAPP动议：不适用的情形、审理时间和上诉期间的程序中止", "kind": "thin", "severity": "low", "detail": "L.2 的两个反SLAPP加州框已经写清两步审查、四类受保护行为、60 天、发现中止、律师费、可以立即上诉和 `§ 425.17` 的豁免。缺下列几条，其中前两条是主要的例外：\n（1）公诉机关的执法诉讼不适用：以加州人民的名义、由州检察长、地区检察官或市检察官作为公诉人提起的执法诉讼，不得对其提出反SLAPP动议（`CCP § 425.16(d)`）。\n（2）违法行为例外：被告承认，或者证据确定无疑地表明，所主张的言论或请愿行为本身在法律上是违法的（例如敲诈勒索），该行为不受保护，动议在第一步即不成立（*Flatley v. Mauro* (2006) 39 Cal.4th 299）。行为是否违法仍有争议的，留到第二步处理。\n（3）“公共利益”的判断：适用兜底类别 `§ 425.16(e)(4)` 时，法院先确定言论涉及什么公共议题，再看言论与该议题的公共讨论之间的功能联系，要结合发言人、受众和目的等语境（*FilmOn.com Inc. v. DoubleVerify Inc.* (2019) 7 Cal.5th 133）；私下向付费客户提供的商业报告不因话题重要就受保护。\n（4）审理时间：动议送达后 ==30 天==内排期听证，法院日程不允许的除外（`§ 425.16(f)`）。\n（5）上诉期间：对不准许动议的裁定提起上诉的，初审法院就受动议影响的诉因的实体程序自动中止（*Varian Medical Systems, Inc. v. Delfino* (2005) 35 Cal.4th 180）。\n（6）原告不能在动议提出后靠修改起诉状躲开动议（*Simmons v. Allstate Insurance Co.* (2001) 92 Cal.App.4th 1068）；原告自愿撤诉的，法院仍可就被告的律师费作出裁定。", "evidence": "L-1.md:934–994；全科 grep “Flatley|Varian|FilmOn|425.16(d)|425.16(f)|Simmons” 均无结果，只有 O-1.md:372、950 提到该裁定可以上诉。联网检索未发现 2025、2026 年对 § 425.16 的实质修正（最近一次是 Stats. 2024, ch. 444）。", "lens": "scope"}, {"file": "L-1", "code": "L.1", "topic": "加州框缺英文规则行（9 个框）：一般抗辩书、各项异议的提出方式、诉答判决动议、特别抗辩书、删除动议、反SLAPP动议及两步审查、简易判决", "kind": "missing", "severity": "high", "detail": "抗辩书、反SLAPP动议和 `CCP § 437c` 是本章导语点名的加州论述题重点，9 个加州框都没有英文。建议在各框末尾补：\n(1) L.1「加州：一般抗辩书的审查」\n> A general demurrer tests the legal sufficiency of the complaint on its face and on matters subject to judicial notice; the court assumes the truth of properly pleaded facts but not of contentions, deductions, or conclusions of law (*Blank v. Kirwan*). It is an abuse of discretion to sustain a demurrer without leave to amend if there is a reasonable possibility that the defect can be cured by amendment.\n(2) L.1(a)「加州：各项异议的提出方式」\n> In California, lack of personal jurisdiction and defective service are raised by a motion to quash, improper venue by a motion to transfer, and forum non conveniens by a motion to stay or dismiss. Grounds for special demurrer are waived unless raised by demurrer or answer, but failure to state a cause of action and lack of subject-matter jurisdiction are never waived (`CCP § 430.80`).\n(3) L.1(b)「加州：审前质疑诉状的程序」\n> A demurrer must be filed within 30 days after service of the complaint, and before filing a demurrer or a motion for judgment on the pleadings the moving party must meet and confer in person, by telephone, or by video conference (`CCP §§ 430.40, 430.41, 439`). After answering, a defendant may move for judgment on the pleadings on the ground that the complaint does not state a cause of action or that the court lacks subject-matter jurisdiction (`CCP § 438`).\n(4) L.2「加州：以特别抗辩书指出诉状含糊」\n> California has no motion for a more definite statement; a defendant attacks an uncertain, ambiguous, or unintelligible pleading by special demurrer (`CCP § 430.10(f)`). The objection is waived unless raised by demurrer or answer and is not available in a limited civil case.\n(5) L.2「加州：普通删除动议」\n> A California motion to strike reaches irrelevant, false, or improper matter and any part of a pleading not drawn or filed in conformity with law, a court rule, or a court order (`CCP § 436`). It is the usual means of striking a prayer for punitive damages that is not supported by facts showing malice, oppression, or fraud.\n(6) L.2「加州：反SLAPP特别删除动议」\n> Under `CCP § 425.16`, a defendant may file a special motion to strike a cause of action arising from protected speech or petitioning activity within 60 days after service of the complaint, and filing the motion stays discovery. A prevailing defendant is entitled to attorney's fees and costs, and an order granting or denying the motion is immediately appealable.\n(7) L.2「加州：反SLAPP动议的两步审查」\n> The court applies a two-step test. The defendant must first show that the claim arises from an act in furtherance of the right of petition or free speech in connection with a public issue (`CCP § 425.16(e)`); the burden then shifts to the plaintiff to establish a probability of prevailing, that is, a legally sufficient claim supported by a prima facie showing of facts. If the plaintiff fails, the claim is stricken.\n(8) L.3「加州：被告不能只指出原告没有证据」\n> Unlike a federal defendant under *Celotex*, a California defendant moving for summary judgment may not simply point out the absence of evidence: it must present evidence that negates an element of the cause of action or shows that the plaintiff does not possess, and cannot reasonably obtain, needed evidence (*Aguilar v. Atlantic Richfield Co.*). The burden then shifts to the plaintiff to show a triable issue of material fact (`CCP § 437c(p)(2)`).\n(9) L.3「加州：简易判决与简易裁决」\n> Under `CCP § 437c`, a summary judgment motion must be served at least 81 days before the hearing, the hearing must be held at least 30 days before trial, and each side must file a separate statement of material facts. Summary adjudication is proper only if it completely disposes of a cause of action, an affirmative defense, a claim for punitive damages, or an issue of duty.", "evidence": "L-1.md 的 9 个加州框（第 324、579、760、917、921、934、981、1276、1309 行）逐框扫描均无 `> ` 行；本文件的 `> ` 行都在联邦规则的 `:::rule` 框里。中文内容已读全文并核对（60 天、发现中止、§ 425.16(e) 四类、Aguilar、81/20/11/30 天等无误）。", "lens": "essay"}, {"file": "L-1", "code": "L.2", "topic": "反SLAPP动议：听证期限、违法行为例外、原告事后修改或撤诉的后果没有写", "kind": "thin", "severity": "low", "detail": "L.2 的两个反SLAPP加州框、流程图和例题（L-1 第 934–993 行）已经写了两步审查、四类受保护行为、60 天、发现中止、律师费、上诉和法定豁免，足够写论述题的主干。下面三点是反SLAPP题里常见的追问，建议在「反SLAPP动议的两步审查」框里各加一句：\n(1) 听证。书记官应当把动议排在动议送达后 30 天内听证，法院日程确有需要的除外（`CCP § 425.16(f)`）。\n(2) 违法行为例外。被告承认、或者证据无可争辩地表明其言论或请愿行为在法律上属于违法（例如敲诈勒索）的，该行为不受保护，第一步即不成立（*Flatley v. Mauro*）。\n(3) 原告不能用修改或撤诉回避动议。动议提出之后，原告不能通过修改起诉状删去有关主张使动议落空（*Simmons v. Allstate Ins. Co.*）；原告在动议审理前自愿撤诉的，法院仍然可以审查动议本应如何裁定，并据此判给被告律师费（*Liu v. Moore*）。\n可以再带一句：动议被准许之后，原来的被告就前诉提起恶意诉讼或滥用程序之诉的，称为 SLAPPback，适用 `CCP § 425.18` 的特别规则。\n英文：\n> The special motion to strike must be set for hearing within 30 days after service of the motion unless the court's docket requires a later hearing (`CCP § 425.16(f)`). Speech or petitioning activity that is conceded or conclusively shown to be illegal as a matter of law is not protected (*Flatley v. Mauro*), and a plaintiff may not avoid the motion or the fee award by amending or dismissing the complaint after the motion is filed.", "evidence": "L-1.md 第 934–993 行全文已读；grep “Flatley”“425.18”“SLAPPback”“30 天内听证” 在 L-1 中均为 0；E-1 新增的加州框只讲该动议在联邦法院的适用。", "lens": "essay"}, {"file": "L-1", "code": "", "topic": "术语与术语表不一致（检查工具发现）", "kind": "contradiction", "severity": "low", "lens": "terms", "detail": "检查工具发现本文件里下列“中文（English）”的中文与术语表或全科其他地方不一致。逐条判断：确实是同一概念的两种译法，就改成术语表的译名；只是句子里碰巧出现在括号前面的别的词，或者有意换一种说法解释这个术语，就不改，写明理由。\n- lack of personal jurisdiction：全科有几种译法（…对人管辖欠缺 / …欠缺对人管辖），本文件第 427 行作“…欠缺对人管辖”。请用 Grep 看全科的用法，定一个并在本文件统一；别的文件要改的写进 other_files。"}], "G-1": [{"file": "G-1", "code": "G.1", "topic": "加州框缺英文规则行（9 个框）：事实诉答、起诉状金额、抗辩书、欺诈与惩罚性赔偿、概括否认、答辩期限、修改诉状、撤销传票送达动议、无名氏被告", "kind": "missing", "severity": "high", "detail": "全科情况先说明一次：122 个加州框的中文内容我逐个读过，法条、期限、金额基本准确，问题集中在英文。只有 A-2 的 6 个框和 H-1 的 1 个框有 ENGLISH.md 要求的 `> ` 英文规则行，其余 115 个框都没有；除 A-2 外各文件的 `####` 小标题也没有英文名和英文规则句（`:::rule` 框的英文是齐的）。加州论述题要用英文写出加州规则并点明与联邦规则的区别，现在读者只能自己翻译。以下按文件分条给出应补的英文行，放在各框最后一行。\n\n本文件 9 个框：\n(1) G.1「加州：事实诉答」\n> Unlike federal notice pleading, California requires fact pleading: the complaint must state the ultimate facts constituting each element of each cause of action (`CCP § 425.10(a)(1)`). Properly pleaded facts are assumed to be true and are tested only for legal sufficiency; there is no plausibility inquiry.\n(2) G.1「加州：起诉状中的金额」\n> A California complaint for money or damages must state the amount demanded, but a personal injury or wrongful death complaint may not state an amount, and no complaint may state the amount of punitive damages sought. In those cases the plaintiff must serve a statement of damages within 15 days after a request and, in any event, before a default may be entered (`CCP §§ 425.10, 425.11`).\n(3) G.1「加州：抗辩书、删除动议与善意协商」（中文先按本报告另一条改正“这两项理由”的指代）\n> California has no Rule 12(b)(6) motion. A general demurrer asserts that the complaint does not state facts sufficient to constitute a cause of action or that the court lacks subject-matter jurisdiction, and these two objections are never waived; a special demurrer attacks defects of form, such as uncertainty, and is waived unless raised by demurrer or answer (`CCP §§ 430.10, 430.80`). A demurrer must be filed within 30 days after service of the complaint, after the parties meet and confer (`CCP §§ 430.40, 430.41`).\n(4) G.2「加州：欺诈与惩罚性赔偿的陈述」\n> In California, fraud must be pleaded with specificity: how, when, where, to whom, and by what means the representations were made. A claim for punitive damages must allege ultimate facts showing malice, oppression, or fraud (`Civ. Code § 3294`) and may not state an amount; a deficient claim is subject to a motion to strike.\n(5) G.3「加州：概括否认与答辩状的核实」\n> In California, a general denial suffices when the complaint is unverified or the action is a limited civil case. If the complaint in an unlimited civil case is verified, the answer must also be verified and must deny the allegations specifically; new matter constituting a defense must be stated separately, and no reply is filed (`CCP §§ 431.20, 431.30, 446`).\n(6) G.4「加州：诉状种类与答辩期限」\n> The pleadings allowed in California are complaints, demurrers, answers, and cross-complaints (`CCP § 422.10`); there is no reply. A California defendant has 30 days after service is complete, rather than the 21 days allowed by Rule 12(a), to answer, demur, move to strike, or move to quash (`CCP § 412.20`).\n(7) G.5「加州：修改诉状」\n> In California, a party may amend once without leave before the answer, demurrer, or motion to strike is filed, or after a demurrer or motion to strike is filed if the amended pleading is filed and served by the date the opposition is due (`CCP § 472`). After that, amendment requires a stipulation or leave of court, which may be granted in furtherance of justice at any stage (`CCP §§ 473(a)(1), 576`).\n(8) G.5(b)「加州：撤销传票送达动议与一般出庭」\n> Unlike Rule 12(h), California requires objections to personal jurisdiction and service to be raised by a motion to quash (`CCP § 418.10`) and improper venue by a motion to transfer (`CCP § 396b`), each made at or before the time to plead. Failure to state a cause of action and lack of subject-matter jurisdiction are not waived (`CCP § 430.80`).\n(9) G.5(c)「加州：溯及与无名氏被告」\n> Under `CCP § 474`, a plaintiff who is genuinely ignorant of a defendant's identity, or of the facts giving rise to that defendant's liability, may sue the defendant by a fictitious name; an amendment substituting the true name relates back to the filing of the original complaint if that complaint stated a cause of action against the Doe defendant and the defendant is served within 3 years. An amendment adding a cause of action against an existing defendant relates back if it rests on the same general set of facts, involves the same injury, and refers to the same instrumentality (*Norgart v. Upjohn Co.*).", "evidence": "用脚本逐框扫描各文件 `:::ca` 到结束标记之间有无以 `> ` 开头的行（2027-01-02 06:29 UTC 的文件状态）：全科 122 个框，A-2 6/6，H-1 1/5，其余 22 个文件 0；G-1 的 9 个框在第 349、363、415、608、833、1043、1269、1492、1746 行，均无英文行。`grep -c '^#### .* | '` 只有 A-2 是 44/44，其余文件为 0。依据 content/ENGLISH.md 第一部分第 7 点（`:::ca` 最后必须有一行 `> `）。各框中文已对照 CCP 条文内容逐项核过，英文与中文对应。", "lens": "essay"}, {"file": "G-1", "code": "G.1", "topic": "一般抗辩书的放弃规则：“这两项理由”指代不清，读起来是时效抗辩不放弃", "kind": "wrong", "severity": "medium", "detail": "G.1 加州框「抗辩书、删除动议与善意协商」第一段（G-1 第 416 行）：“诉状表面已经显示时效届满或被告享有绝对特权的，也可以用一般抗辩书提出。这两项理由不因没有在抗辩书或答辩状中提出而放弃（`CCP § 430.80`）。”“这两项理由”紧接在时效和绝对特权之后，读者会理解成时效抗辩、特权抗辩不放弃，这是错的。`CCP § 430.80(a)` 保留的只有两项：法院对诉因的标的没有管辖权，诉状的事实不足以构成诉因。时效是积极抗辩（新事项），既没有用抗辩书提出、也没有写进答辩状的，即告放弃（`CCP §§ 431.30(b), 458`）。\n\n建议改为：“一般抗辩书的两项理由，即事实不足以构成诉因和法院没有事物管辖，不因没有在抗辩书或答辩状中提出而放弃（`CCP § 430.80(a)`），此后仍可以用诉答判决动议或者在庭审中提出。诉状表面已经显示时效届满或被告享有绝对特权的，也可以用一般抗辩书提出；但时效是积极抗辩，既没有用抗辩书提出、也没有写进答辩状的，视为放弃。”\n\n英文：\n> Only two objections survive a failure to demur or answer: that the complaint does not state facts sufficient to constitute a cause of action and that the court lacks subject-matter jurisdiction (`CCP § 430.80(a)`). A statute of limitations defense that appears on the face of the complaint may be raised by general demurrer, but it is waived if it is neither raised by demurrer nor pleaded in the answer.", "evidence": "G-1.md 第 416 行原文。对照 L-1.md 第 587 行（L.1(a) 加州框表格：事实不足以构成诉因、欠缺事物管辖……不放弃）、G-1.md 第 1499 行和 A-1 的 A.1 加州框「欠缺事物管辖的提出与后果」，三处表述正确，只有这一句的指代会读出错误的规则。", "lens": "essay"}, {"file": "G-1", "code": "G.4", "topic": "“附回执的邮寄送达在回执签署之日完成”与 C.1(a) 的用语冲突", "kind": "contradiction", "severity": "low", "detail": "G.4 加州框表格“期限的起算”一行（G-1 第 1049 行）写“替代送达和向州外的邮寄送达在邮寄后第 10 天完成，附回执的邮寄送达在回执签署之日完成”。在 C-1 的 C.1(a)、C.2 加州框里，“回执”指的是 `CCP § 415.40` 向州外的人寄送的“要求回执的一等邮件”（邮寄后第 10 天完成），在签署之日完成的是 `CCP § 415.30` 的“通知与收件确认书”。两处对照，读者会以为 § 415.40 的回执邮件在回执签署时完成，答辩期限的起算就错了。建议把后半句改成：“依 `CCP § 415.30` 邮寄并附通知与收件确认书（notice and acknowledgment of receipt）的，在被告签署确认书之日完成”。英文：\n> Service by mail with a notice and acknowledgment of receipt is complete on the date the defendant signs the acknowledgment (`CCP § 415.30`); substituted service and mail service on a person outside California are complete on the 10th day after mailing (`CCP §§ 415.20, 415.40`).", "evidence": "G-1.md 第 1049 行原文；C-1.md 的 C.1(a) 加州框「送达方式」表格“邮寄并由被告签回”“向州外的人邮寄”两行和 C.2 加州框「通知与收件确认书」。", "lens": "essay"}, {"file": "G-1", "code": "G.4", "topic": "加州送达完成时间的表述与 C.1(a)、C.2 矛盾", "kind": "contradiction", "severity": "medium", "detail": "G.4 加州表「期限的起算」一行写：「送达完成之日：亲自送达当日完成，替代送达和向州外的邮寄送达在邮寄后第 10 天完成，附回执的邮寄送达在回执签署之日完成（见 [[C.1(a)]]）」。C.1(a) 的加州表是：当面送达交付时完成（CCP § 415.10）；替代送达在补寄后第 10 天完成（§ 415.20）；向州外的人邮寄用「要求回执的一等邮件，邮寄后第 10 天完成」（§ 415.40）；「通知与收件确认书（CCP § 415.30）：签署之日完成」。也就是说，附回执的邮寄正是 § 415.40 的州外邮寄，在邮寄后第 10 天完成；在签署之日完成的是 § 415.30 的通知与收件确认书，不是回执。G.4 把两者混在一起，后半句又与前半句自相矛盾。应改为：「送达完成之日：当面送达在交付时完成；替代送达和向州外的人邮寄送达（要求回执）在邮寄后第 10 天完成；以通知与收件确认书邮寄送达的，在确认书签署之日完成（见 [[C.1(a)]]、[[C.2]]）」。同一行的「亲自送达」应改为术语表的「当面送达」。另外 G.4 联邦答辩期限表和正文两处「联邦机关」，C.1(a) 等八个文件约 30 处写「联邦机构」，建议一并统一。", "evidence": "06:53 UTC 核对：G-1 G.4 该行原文如上（Grep「亲自送达」「回执签署之日」各 1 处）。C-1 C.1(a) 加州对照表四行分别引 CCP §§ 415.10、415.20、415.30、415.40，C.2 有「加州：通知与收件确认书（CCP § 415.30）」。glossary/civpro.tsv 第 407 行 Personal Service 当面送达。Grep「联邦机关」G-1 G.4×2，「联邦机构」见 C-1、D-1、E-1、F-1、I-2、L-2、N-1、O-1。G-1 此刻正被其他编辑自上而下修改（G.1、G.2 已改），G.4 这一行尚未动。", "lens": "consistency"}, {"file": "G-1", "code": "G.5(b)", "topic": "CCP § 396b 的交叉引用指向 D.1，内容在 D.1(a)", "kind": "wrong", "severity": "low", "detail": "G.5(b) 加州表写「提出移转动议，须在答辩或提出抗辩书之时或之前提出（CCP § 396b，见 [[D.1]]）」。§ 396b 移转申请的提出时间、后果和费用规定在 D.1(a) 的「加州：县与县之间的移转」；D.1 的加州部分讲的是适当的县。应改为「见 [[D.1(a)]]」。", "evidence": "Grep「396b」：D-1 的规则性表述都在 D.1(a)（§ 396b(a)、(b)、(d) 和表中「提出的时间」一行），D.1 只有一个例题顺带引到 § 396b(d)；G-1 G.5(b) 在 06:53 UTC 仍为 [[D.1]]。", "lens": "consistency"}, {"file": "G-1", "code": "G.5(c)", "topic": "Erie 的交叉引用指向 E.1，内容在 E.1(a)", "kind": "wrong", "severity": "low", "detail": "G.5(c) 写「联邦规则已经直接规定了这个问题，以联邦规则为准（见 [[E.1]]）」。联邦规则直接适用时的分析和 Rule 15(c) 溯及的例题都在 E.1(a)「联邦规定直接适用的情形」；E.1 本节讲请求的来源和冲突法规则，图中自注「判断方法见 E.1(a)」。应改为「见 [[E.1(a)]]」。同一文件 G.3 和 G.5(c) 的另一处已经写 [[E.1(a)]]；G.1、G.2 原来的同类引用在 06:50 前后已被其他编辑改正，只剩这一处。", "evidence": "Grep：E-1 中「Rule 15(c)」「溯及」全部在 E.1(a)；G-1 G.5(c) 在 06:53 UTC 仍有一处 [[E.1]]。", "lens": "consistency"}, {"file": "G-1", "code": "", "topic": "术语与术语表不一致（检查工具发现）", "kind": "contradiction", "severity": "low", "lens": "terms", "detail": "检查工具发现本文件里下列“中文（English）”的中文与术语表或全科其他地方不一致。逐条判断：确实是同一概念的两种译法，就改成术语表的译名；只是句子里碰巧出现在括号前面的别的词，或者有意换一种说法解释这个术语，就不改，写明理由。\n- 第 300 行：“…原则（Erie Doctrine）”，术语表作“联邦法院适用的法律”。原文：一条有效的联邦规则已经回答了争议的问题，州法上相反的规定即被取代。这是 **Erie 原则**（Erie doctrine）之下两步分析的第一步，不必再问州法是实体法还是程序法（*\n- lack of personal jurisdiction：全科有几种译法（…对人管辖欠缺 / …欠缺对人管辖），本文件第 1394 行作“…对人管辖欠缺”。请用 Grep 看全科的用法，定一个并在本文件统一；别的文件要改的写进 other_files。"}], "J-3": [{"file": "J-3", "code": "J.11", "topic": "加州框缺英文规则行（4 个框）：律师工作成果、误交文件、专家信息交换与补充义务、专家证言录取与排除", "kind": "missing", "severity": "high", "detail": "工作成果的绝对保护与有条件保护是加州发现题最常写的区别，4 个加州框都没有英文。建议补：\n(1) J.10「专家信息的交换与答复的补充」\n> In California, expert disclosure occurs only on demand: after the initial trial date is set, any party may demand a simultaneous exchange of expert witness information, which takes place 50 days before trial or 20 days after service of the demand, whichever is closer to the trial date (`CCP §§ 2034.210–2034.230`). Unlike Rule 26(e), California imposes no continuing duty to supplement discovery responses; the propounding party must serve supplemental interrogatories or inspection demands.\n(2) J.11「加州的律师工作成果」\n> In California, a writing that reflects an attorney's impressions, conclusions, opinions, or legal research or theories is not discoverable under any circumstances (`CCP § 2018.030(a)`). Other attorney work product is discoverable only if the court determines that denial of discovery will unfairly prejudice the party seeking it in preparing its claim or defense or will result in an injustice (`CCP § 2018.030(b)`); the protection belongs to the attorney and is not limited to material prepared in anticipation of litigation.\n(3) J.11(a)「加州的特权日志与误交文件」\n> California has no counterpart to `FRE 502`: waiver requires a voluntary disclosure by the holder of the privilege (`Evid. Code § 912`), so inadvertent production by counsel ordinarily does not waive it. An attorney who receives materials that obviously appear to be privileged and inadvertently produced may examine them no more than necessary to determine their nature and must immediately notify the sender (*Rico v. Mitsubishi Motors Corp.*).\n(4) J.12「加州的专家证言录取与排除」\n> In California, after the exchange of expert witness information any party may depose a listed expert, and the party noticing the deposition pays the expert's reasonable and customary fee (`CCP §§ 2034.410–2034.430`). On objection by a party that has fully complied with the exchange requirements, the court must exclude the opinion of an expert whom the offering party unreasonably failed to list, support with a declaration, or make available for deposition (`CCP § 2034.300`).", "evidence": "J-3.md 的 4 个加州框（第 320、590、751、999 行）均无 `> ` 行；全文件英文只有第 12、338、613、765 行四个联邦 `:::rule` 框。中文内容（§ 2018.030、Coito、§ 2031.285 的 30 天、§ 2034 各条）已核对无误。", "lens": "essay"}, {"file": "J-3", "code": "J.10", "topic": "hearing 写作「听审」，burden of proof 写作「举证责任」", "kind": "contradiction", "severity": "low", "detail": "(1) J.10「该方不得在动议、听审或庭审中使用未披露的证人或信息」（Rule 37(c)(1)）：应改为「听证」，与 J.3、G.1、F 章等一致。J.10 时间线「有关动议听审」和 J.12「有关动议最迟在开庭前 10 天听审」是动词用法，可以改成「有关动议的听证」以求一致。(2) J.10「在某一争点上负举证责任的一方往往被要求先披露」：术语表 Burden of Proof 译「证明责任」，应改为「负证明责任的一方」。", "evidence": "06:52 UTC Grep：J-3「听审」J.10×2、J.12×1；「举证责任」J.10×1；术语表第 62 行 Burden of Proof 证明责任。", "lens": "consistency"}, {"file": "J-3", "code": "", "topic": "术语与术语表不一致（检查工具发现）", "kind": "contradiction", "severity": "low", "lens": "terms", "detail": "检查工具发现本文件里下列“中文（English）”的中文与术语表或全科其他地方不一致。逐条判断：确实是同一概念的两种译法，就改成术语表的译名；只是句子里碰巧出现在括号前面的别的词，或者有意换一种说法解释这个术语，就不改，写明理由。\n- impracticable：全科有几种译法（…事人不切实际 / …它实际上无法），本文件第 987 行作“…它实际上无法”。请用 Grep 看全科的用法，定一个并在本文件统一；别的文件要改的写进 other_files。"}]}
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
