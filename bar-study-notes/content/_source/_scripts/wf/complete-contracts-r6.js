export const meta = {
  name: 'complete-contracts-r6',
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
const cfg = {"subject": "contracts", "subjectName": "合同法", "caRequired": false, "files": [{"name": "P1-1", "codes": [], "title": "定义", "next": ""}, {"name": "P2-1", "codes": ["序.1", "序.2", "序.3"], "title": "合同基本分类", "next": "序.4"}, {"name": "A-1", "codes": ["A.1", "A.2"], "title": "适用法律", "next": "A.3"}, {"name": "B-1", "codes": ["B.1"], "title": "合同成立", "next": ""}, {"name": "B-2", "codes": ["B.2", "B.2(a)", "B.2(b)", "B.2(c)", "B.2(d)", "B.2(e)", "B.2(f)"], "title": "合同成立", "next": ""}, {"name": "B-3", "codes": ["B.3", "B.4", "B.4(a)", "B.5", "B.6"], "title": "合同成立", "next": ""}, {"name": "B-4", "codes": ["B.7", "B.7(a)", "B.8", "B.9"], "title": "合同成立", "next": "B.10"}, {"name": "C-1", "codes": ["C.1", "C.2", "C.3", "C.4", "C.4(a)", "C.4(b)", "C.4(c)"], "title": "成立与强制执行的抗辩", "next": ""}, {"name": "C-2", "codes": ["C.5", "C.5(a)", "C.6", "C.7", "C.8", "C.9"], "title": "成立与强制执行的抗辩", "next": ""}, {"name": "C-3", "codes": ["C.10", "C.10(a)", "C.10(b)", "C.10(c)"], "title": "成立与强制执行的抗辩", "next": "C.11"}, {"name": "D-1", "codes": ["D.1", "D.1(a)", "D.2", "D.3", "D.4"], "title": "合同内容与解释", "next": ""}, {"name": "D-2", "codes": ["D.5", "D.5(a)", "D.5(b)", "D.6", "D.7"], "title": "合同内容与解释", "next": "D.8"}, {"name": "E-1", "codes": ["E.1", "E.1(a)", "E.2", "E.2(a)", "E.2(b)", "E.3", "E.3(a)", "E.3(b)", "E.4"], "title": "履行、违约与义务解除", "next": ""}, {"name": "E-2", "codes": ["E.5", "E.6", "E.7", "E.8", "E.8(a)", "E.8(b)", "E.8(c)"], "title": "履行、违约与义务解除", "next": ""}, {"name": "E-3", "codes": ["E.9", "E.10", "E.10(a)", "E.11", "E.12", "E.13"], "title": "履行、违约与义务解除", "next": "E.14"}, {"name": "F-1", "codes": ["F.1", "F.2", "F.3", "F.4", "F.5", "F.6"], "title": "货物买卖中的担保", "next": "F.7"}, {"name": "G-1", "codes": ["G.1", "G.1(a)", "G.1(b)", "G.2", "G.3"], "title": "第三人权利", "next": ""}, {"name": "G-2", "codes": ["G.4", "G.4(a)", "G.4(b)", "G.4(c)", "G.4(d)", "G.5", "G.6", "G.7"], "title": "第三人权利", "next": "G.8"}, {"name": "H-1", "codes": ["H.1", "H.2", "H.3", "H.4", "H.5", "H.6", "H.7"], "title": "救济", "next": ""}, {"name": "H-2", "codes": ["H.8", "H.9", "H.10", "H.11", "H.12", "H.13", "H.14", "H.15"], "title": "救济", "next": ""}, {"name": "H-3", "codes": ["H.16", "H.17", "H.17(a)", "H.18", "H.19", "H.20"], "title": "救济", "next": "H.21"}]}
const units = [{"subject": "contracts", "subjectName": "合同法", "name": "H-2", "chapter": "H", "code": "H", "title": "救济", "en": "Remedies", "part": 2, "parts": 3, "codes": ["H.8", "H.9", "H.10", "H.11", "H.12", "H.13", "H.14", "H.15"], "next": "", "overview": false}, {"subject": "contracts", "subjectName": "合同法", "name": "H-3", "chapter": "H", "code": "H", "title": "救济", "en": "Remedies", "part": 3, "parts": 3, "codes": ["H.16", "H.17", "H.17(a)", "H.18", "H.19", "H.20"], "next": "H.21", "overview": false}, {"subject": "contracts", "subjectName": "合同法", "name": "F-1", "chapter": "F", "code": "F", "title": "货物买卖中的担保", "en": "Warranties in Sales of Goods", "part": 1, "parts": 1, "codes": ["F.1", "F.2", "F.3", "F.4", "F.5", "F.6"], "next": "F.7", "overview": false}, {"subject": "contracts", "subjectName": "合同法", "name": "G-1", "chapter": "G", "code": "G", "title": "第三人权利", "en": "Third-Party Rights", "part": 1, "parts": 2, "codes": ["G.1", "G.1(a)", "G.1(b)", "G.2", "G.3"], "next": "", "overview": false}]
const GAPS = {"H-3": [{"file": "H-3", "code": "H.17", "topic": "UCC 第二编目录中全书未讲到的条文（救济部分）：§ 2-707、§ 2-724、§ 2-701", "kind": "missing", "severity": "low", "detail": "下列条文全书没有出现，考试极少涉及，各一句带过即可：\n① § 2-707 “处于卖方地位的人”（person in the position of a seller）：包括代本人支付了货款或者对货款负责的代理人（相对于其本人而言），以及对货物享有担保权益或类似于卖方权利的其他人；他可以像卖方那样扣留货物、停止交付（§ 2-705）、转售（§ 2-706）并请求附带损害（§ 2-710）。可放在 H.17“适用的情形”小节末尾。\n② § 2-724 市场行情的可采性：货物在既有的商品市场上经常买卖、其现行价格或价值成为争点的，官方出版物、行业刊物或者普遍发行的报刊所载的该市场行情报道可以作为证据采纳；报道的编制情况只影响证明力，不影响可采性。可接在 H.17“市价差额”小节“市价的证明”（§ 2-723(2)）之后。\n③ § 2-701：买卖合同的附属或从属义务（collateral or ancillary obligations）被违反时的救济，不受第二编的影响。", "evidence": "按条文号 Grep 全科：2-707、2-724、2-701 均为 0 次（输出前再次确认）。Grep “person in the position of a seller|处于卖方地位|market quotation” 无命中；H-3:373–374 只讲了 § 2-723(1)、(2)。", "lens": "scope"}, {"file": "H-3", "code": "H.17", "topic": "cancellation 加粗定义为“解除合同”，与 E.13 的“因违约解除”不一致；§ 2-720 的引语各章写法不同", "kind": "wrong", "severity": "low", "detail": "H-3.md 第 276 行：“解除合同（cancellation，加粗）是指一方因对方违约而终止合同……（UCC § 2-106(4)）。”E.13（小标题“终止与因违约解除”）对同一条文的加粗定义是“因违约解除（cancellation）”，并与“终止（termination）”对举：终止专指不是因为对方违约而结束合同。H.12 又把它写作“取消”。同一英文术语三章三个译名，译名表没有收录。建议以 E.13 为准，H-3 改为：“因违约解除（cancellation，加粗；下文简称解除合同）是指一方因对方违约而结束合同：双方尚未履行的义务解除，解除方就违约请求救济的权利保留下来（UCC § 2-106(4)）。”不要用“终止”来解释它。同一行转述 UCC § 2-720（原文 expressions of “cancellation” or “rescission”）写的是“‘解除’‘撤销’之类的字眼”，E.13 写“‘解除’‘取消’”，H.12 写“‘取消’或‘撤销’”，三处应统一为“‘因违约解除’（cancellation）或‘撤销’（rescission）之类的用语”。", "evidence": "H-3.md 第 276 行；E-3.md 第 1180–1182 行（加粗定义 终止 termination／因违约解除 cancellation）、第 1142 行；H-2.md 第 799、819 行。全科 grep“cancellation”只有这三处带英文括注。", "lens": "consistency"}, {"file": "H-3", "code": "H.17(a)", "topic": "buyer in ordinary course of business 写作“正常经营中的买受人”，F.1 和序章作“正常经营过程中的买受人”", "kind": "wrong", "severity": "low", "detail": "H-3.md 第 619 行（规则框）、第 683 行（图）、第 728 行（加粗定义）、第 738 行（图）、第 785 行写“正常经营中的买受人”。F.1 的加粗定义是“正常经营过程中的买受人（buyer in ordinary course of business）”，序章商人规则表的委托占有一行同。同一术语两处加粗定义译名不同，译名表未收录。H-3 这五处统一改为“正常经营过程中的买受人”。", "evidence": "H-3.md 第 619、683、728、738、785 行；F-1.md 第 261、263（加粗定义）、268 行；P1-1.md 第 373 行。", "lens": "consistency"}, {"file": "H-3", "code": "", "topic": "术语与术语表不一致（检查工具发现）", "kind": "contradiction", "severity": "low", "lens": "terms", "detail": "检查工具发现本文件里下列“中文（English）”的中文与术语表或全科其他地方不一致。逐条判断：确实是同一概念的两种译法，就改成术语表的译名；只是句子里碰巧出现在括号前面的别的词，或者有意换一种说法解释这个术语，就不改，写明理由。\n- cancellation：全科有几种译法（…因违约解除 / …解除合同），本文件第 298 行作“…解除合同”。请用 Grep 看全科的用法，定一个并在本文件统一；别的文件要改的写进 other_files。"}], "H-2": [{"file": "H-2", "code": "H.11", "topic": "确认判决（declaratory judgment）作为合同救济：NCBE 大纲 V.F 的第三项，合同法各章完全没有", "kind": "missing", "severity": "medium", "detail": "NCBE 的 MBE Subject Matter Outline 合同法 V.F 一项是 Specific performance; injunction against breach; declaratory judgment。H.11 讲了特定履行和消极禁令，确认判决在合同法全部文件中没有出现；全书只在 [[conlaw:B.2]]、[[civpro:A.2]]、[[civpro:A.10]]、[[civpro:K.2]]、[[civpro:N.1]] 从可诉性、管辖、回避、陪审权、既判力的角度讲过（术语已统一为“确认判决”）。建议在 H.11「抗辩」小节之后、各 trap 之前增设小标题「确认判决」，规则框末尾中英文各加一句，不必改节名。应写入：（1）定义和依据。确认判决（declaratory judgment）由法院宣告当事人在合同下的权利、义务和其他法律关系，不命令任何一方给付或作为。联邦依据是 `28 U.S.C. § 2201(a)`：在其管辖范围内的现实争议案件（a case of actual controversy）中，法院可以宣告请求宣告的利害关系人的权利和其他法律关系，不论是否请求或能否请求进一步的救济；宣告具有终局判决的效力。各州大多采用《统一确认判决法》（Uniform Declaratory Judgments Act），合同可以在违约之前或之后请求法院解释。（2）要点。① 须有现实争议：利益对立的当事人之间有实质的、足够紧迫和现实的争议（*Maryland Casualty Co. v. Pacific Coal & Oil Co.*；*Aetna Life Ins. Co. v. Haworth*）；双方尚无分歧而请法院预先审阅合同的，属于咨询意见（见 [[conlaw:B.2]]）。② 不要求已经违约或已有损害：*MedImmune, Inc. v. Genentech, Inc.*（2007 年）中，被许可人照付许可费，同时请求确认自己不欠许可费，法院认定存在现实争议，当事人不必先违约或先解除合同。③ 不要求普通法救济不足，这与特定履行和禁令不同：`FRCP 57` 规定，另有充分的救济不妨碍作出本来适当的确认判决，法院可以命令尽快开庭。④ 是否宣告由法院裁量（条文用 may；*Wilton v. Seven Falls Co.*，见 [[civpro:A.10]]）；确认判决本身既不是普通法救济也不是衡平法救济，陪审权看基础争议的性质（见 [[civpro:K.2]]）。⑤ 可以单独请求，也可以与损害赔偿、特定履行、禁令一并或择一请求；宣告之后对方仍不履行的，法院可以经合理通知和听审给予进一步的必要或适当的救济（`28 U.S.C. § 2202`）；只请求确认的判决不妨碍日后另行请求赔偿或禁令（见 [[civpro:N.1]]）。（3）合同纠纷中的用途：合同是否成立、有效、可否强制执行（例如竞业禁止条款，见 [[C.8]]）；条款的解释（典型是保险人请求确认保单不承保某一事故、自己没有抗辩义务）；拟采取的行为是否违约，一方是否有权中止履行或解除合同（对方的违约是否重大、条件是否成就、不可抗力条款是否适用）；义务是否已因履行不可行、目的落空或清偿而解除。（4）与本科其他规则的衔接：一方认定对方重大违约或预期违约而自行停止履行，判断错了，自己就成了违约方（见 [[E.1]]、[[E.10]]、[[E.10(a)]]）；确认判决让他一边继续履行，一边取得有拘束力的答案。（5）例题：供货合同订有不可抗力条款，港口罢工后卖方认为可以停止发货，买方来函称停发即索赔；卖方继续发货，同时起诉请求确认罢工属于条款所列事由。分析：双方立场对立，争议现实而紧迫，法院可以受理并宣告；卖方不必先停发货，也不必证明金钱赔偿不足。对照：双方没有任何分歧，一方只想请法院确认合同整体有效的，没有现实争议，法院不受理。（6）trap：选项说对方尚未违约或原告尚未受损所以法院不能受理，是错的，有现实争议即可；说须证明普通法救济不足，也是错的，那是特定履行和禁令的要件；确认判决只宣告权利，本身不命令给付。（7）规则框英文可用：A court may also declare the parties' rights and obligations under a contract when an actual controversy exists, whether or not a breach has occurred or further relief is sought (28 U.S.C. § 2201; Uniform Declaratory Judgments Act). （8）加州框可加一句：`Cal. Code Civ. Proc. § 1060` 允许合同当事人在义务被违反之前请求宣告权利义务，`§ 1061` 允许法院在宣告并非必要或适当时拒绝（加州条文和《统一确认判决法》的条号无法在 LII 核对，补写时请对照原文）。", "evidence": "Grep 合同法全部 21 个文件：declaratory、确认判决、确认之诉、宣告判决、宣告性、确认性救济、§ 2201、Rule 57 均 0 处（2027-01-02 06:27 UTC 复查）。通读 H-2.md 第 438–672 行（H.11），只有特定履行、消极禁令和衡平法抗辩。本书其他科目已有的位置：conlaw/B-1.md 第 674–683 行，civpro/A-1.md 第 542–577 行，civpro/A-3.md 第 701 行，civpro/K-1.md 第 638 行，civpro/N-1.md 第 441 行。已在 Cornell LII 核对：/uscode/text/28/2201、/uscode/text/28/2202、/rules/frcp/rule_57（现行文本为 2007 年 12 月 1 日生效的重述版，此后没有修订；1937 年咨询委员会注释写明书面文件可以在违约之前或之后请求解释）、/supremecourt/text/515/277（Wilton）、/300/227（Aetna）、/312/270（Maryland Casualty）、/supremecourt/text/05-608（MedImmune）。", "lens": "mbe"}, {"file": "H-2", "code": "H.11", "topic": "特定履行：要件没有可以直接写进答卷的英文表述", "kind": "thin", "severity": "medium", "detail": "特定履行是加州 Contracts/Remedies 论述题里最公式化的一段，答卷要逐项过要件。H.11 的内容本身完整（“六项条件”、三类合同、两类抗辩、加州条文都在），但规则框的中英文都只写了一般原则（赔偿充分则不判令；土地、独特货物、个人服务），没有列要件；六项条件只有中文，英文只零星给了 inadequate legal remedy、ready, willing, and able、mutuality of remedy 三个词，feasibility of enforcement、definite and certain terms、undue hardship 这些答卷用语全科都没有。需要补的是英文要件句：\n(1) 在“六项条件”的列表之后加一条（顺序与中文六项一致；规则框的英文也可相应补足）：\n> Specific performance requires that (1) the contract is valid and its terms are definite and certain enough for the court to frame an order; (2) the plaintiff has performed, or is ready, willing, and able to perform, and every condition of the defendant's duty has occurred or been excused; (3) the remedy at law is inadequate; (4) enforcement is feasible; (5) no defense applies; and (6) the defendant's receipt of the agreed exchange can be secured (the modern form of mutuality of remedy). The remedy is discretionary.\n(2) 在相应段落之后各补一句：\n- 确定性：> Specific performance will not be granted unless the terms of the contract are sufficiently certain to provide a basis for an appropriate order (Restatement (Second) § 362).\n- 普通法救济不足：> Damages are inadequate when the loss cannot be proved with reasonable certainty, when a money award could not procure a suitable substitute, or when an award of damages could not be collected (Restatement (Second) § 360). Land is always treated as unique.\n- 执行可行：> A court will refuse specific performance if enforcement or supervision would impose burdens disproportionate to the advantages gained (Restatement (Second) § 366), as with construction or other long-continuing performance; the court must also have jurisdiction over the defendant or over the land.\n- 对待履行有保障：> Under the older rule of mutuality of remedy, a plaintiff could obtain specific performance only if the defendant could have obtained it against the plaintiff. Modern courts ask instead whether the defendant's receipt of the agreed exchange can be secured, as by conditioning the order on the plaintiff's payment (Restatement (Second) § 363).\n- 抗辩：> Unclean hands, laches, and unfairness or undue hardship (Restatement (Second) § 364) bar only equitable relief, so the plaintiff may still recover damages; contract defenses such as the statute of frauds, mistake, or misrepresentation bar any enforcement of the contract.\n(3) 可选：加州框现有 §§ 3387、3390、3391、3423 和 Lab. Code § 2855，可以补上与第 1、2、6 项条件对应的条文，使六项条件都有加州出处：`Cal. Civ. Code § 3390` 所列不得强制履行的情形包括条款不够确定；`§ 3392`（请求方须已充分、公平地履行己方的先决条件，欠缺轻微并且可以补偿的除外）；`§ 3386`（对待履行本身不能强制执行的，只要已经实质履行或者其履行有保障，仍可判令特定履行，即现代的相互性规则）。这三条是按通说转述的，本环境查不到加州法典原文，补写时再核对。", "evidence": "通读 H-2.md 第 438–671 行：规则框英文（第 443 行）只有一般原则；第 465–474 行六项条件、第 598–638 行抗辩都只有中文。对 content/contracts/*.md 做 grep：feasib、definite and certain、security of performance、undue hardship 均为 0 处；mutuality 只有 H-2.md 第 474 行一处括注；hardship 只出现在 B-3.md 第 199 行（§ 2-207 的 surprise or hardship）和 E-2.md 第 1446 行的小标题，与特定履行无关。H-2.md 除 8 个规则框外没有任何以 > 开头的英文规则句。", "lens": "essay"}, {"file": "H-2", "code": "H.11", "topic": "诉讼期间的临时救济（临时限制令、初步禁令）和以禁令执行不作为约定：合同法全科没有，也没有指向 civpro F.1–F.3 的链接", "kind": "missing", "severity": "low", "detail": "加州的合同题常与救济合出：卖方准备把土地或独特货物转卖给第三人，或者对方正在违反竞业、保密、独家约定，题目问原告在判决之前和判决时能得到什么衡平法救济。H.11 只讲终局的特定履行和个人服务合同的消极禁令；C.8 讲竞业约定是否有效，救济只有图里一句“通常以禁令执行”。全科没有临时限制令和初步禁令，也没有指向民事诉讼 F 章的链接。不需要重讲程序，建议在 H.11“抗辩”小标题前后加一个小标题“诉讼期间的临时救济 | Provisional Relief Pending Suit”，四五句并附链接：\n1. 判决之前，原告可以先申请临时限制令（temporary restraining order），再申请初步禁令（preliminary injunction），禁止被告在诉讼期间处分标的或者继续违反不作为约定，把现状保持到判决（条件、通知、担保和期限见 [[civpro:F.1]]、[[civpro:F.2]]）。土地买卖的买方还可以登记未决诉讼通知（lis pendens，见 [[property:H.7]]）。\n2. 初步禁令的四项条件放到合同案件里：实体上很可能胜诉，即合同有效、被告已经违约或者即将违约；不发禁令很可能受不可弥补的损害，这与特定履行的“普通法救济不足”是同一个问题（标的独特，或者商誉、客户关系的损失无法计算）；双方困难权衡对原告有利；禁令符合公共利益。\n> Pending trial, a party seeking specific performance or an injunction may obtain a temporary restraining order and then a preliminary injunction to preserve the status quo, on a showing of likely success on the merits, likely irreparable harm, a favorable balance of hardships, and consistency with the public interest.\n3. 终局的禁令：被违反的是不作为义务（竞业禁止、保密、独家约定）的，法院可以发禁令禁止违约，条件与特定履行平行：约定有效（竞业约定的合理性见 [[C.8]]）、金钱赔偿不足、执行可行（禁止性的命令比强制履行容易监督）、没有衡平法抗辩（`Restatement (Second) § 357(2)`；永久禁令的一般条件见 [[civpro:F.3]]）。\n> An injunction against breach of a contract duty may be granted when the duty is one of forbearance, or when the duty is one to act and specific performance would be denied only for reasons that do not apply to an injunction (Restatement (Second) § 357(2)).\n4. C.8 图注“通常以禁令执行”处加“见 [[H.11]]”。", "evidence": "对 content/contracts/*.md 做 grep：preliminary injunction、temporary restraining、初步禁令、临时限制令、civpro:F 均为 0 处；“禁令”在合同法里只用于 H.11 的消极禁令（H-2.md 第 548–554、650–651、663 行）、H.10（第 357 行）和 C-2.md 第 973 行的图注。civpro/F-1.md 已有 F.1 初步禁令（第 71 行）、F.2 临时限制令（第 329 行）、F.3 永久禁令（第 625 行）及各自的加州框；torts/A-2.md 第 1203、1225 行有指向它们的链接；property/H-2.md 第 412 行（H.7）只讲登记合同、占有和 lis pendens 三种防止卖方另卖的办法。", "lens": "essay"}, {"file": "H-2", "code": "H.12", "topic": "cancellation 写作“取消”，与 E.13“因违约解除”、H.17“解除合同”不一致", "kind": "wrong", "severity": "low", "detail": "H-2.md 第 819 行：“UCC 用的词是‘取消’（cancellation）：一方因对方违约而终止合同，并保留就违约请求赔偿的权利（UCC § 2-106(4)）。买方正当地拒收或者撤销受领之后，就可以取消合同。”第 799 行：“可以取消合同、取回已付的价款……‘取消’或‘撤销’合同的表示……（§ 2-720）”。E.13 把 cancellation 定为“因违约解除”（加粗），并把 termination 定为“终止”（不是因为对方违约而结束合同）；H.17 写“解除合同（cancellation）”；E.3(b) 讲同一项买方救济写“他可以解除合同，取回已付的价款”。应把第 799、819 行的“取消”统一为“因违约解除”（行文中可简称“解除合同”），例如：“UCC 用的词是‘因违约解除’（cancellation）：一方因对方违约而结束合同，并保留就违约请求赔偿的权利”；“买方正当地拒收或者撤销受领之后，可以解除合同、取回已付的价款，并同时请求损害赔偿”；§ 2-720 的引语改为“‘因违约解除’或‘撤销’合同的表示”。“一方因对方违约而终止合同”中的“终止”也应换成“结束”，避免与 E.13 的 termination 混淆。", "evidence": "H-2.md 第 799、819 行；E-3.md 第 1182 行；H-3.md 第 276 行；E-1.md 第 761、1169 行（“解除合同”）。", "lens": "consistency"}, {"file": "H-2", "code": "H.8", "topic": "forfeiture 写作“没收”，E.6 的加粗定义是“丧失”", "kind": "wrong", "severity": "low", "detail": "H-2.md 第 15 行：“UCC § 2-718(2) 的出发点是防止没收（forfeiture）”。E.6 的加粗定义是“丧失（forfeiture）”。两处都带英文括注而译名不同。与 C.7 一并统一，建议改为“防止丧失（forfeiture）”，即防止违约的买方丧失全部预付款。", "evidence": "H-2.md 第 15 行；E-2.md 第 471 行（加粗定义）。全科 grep“forfeiture|没收”核对。", "lens": "consistency"}, {"file": "H-2", "code": "", "topic": "术语与术语表不一致（检查工具发现）", "kind": "contradiction", "severity": "low", "lens": "terms", "detail": "检查工具发现本文件里下列“中文（English）”的中文与术语表或全科其他地方不一致。逐条判断：确实是同一概念的两种译法，就改成术语表的译名；只是句子里碰巧出现在括号前面的别的词，或者有意换一种说法解释这个术语，就不改，写明理由。\n- cancellation：全科有几种译法（…因违约解除 / …解除合同），本文件第 857 行作“…解除合同”。请用 Grep 看全科的用法，定一个并在本文件统一；别的文件要改的写进 other_files。\n- reinstatement：全科有几种译法（…恢复 / …不能请求复职），本文件第 586 行作“…不能请求复职”。请用 Grep 看全科的用法，定一个并在本文件统一；别的文件要改的写进 other_files。\n- forfeiture：全科有几种译法（…失权 / …点是防止没收），本文件第 15 行作“…出发点是防止没收”。请用 Grep 看全科的用法，定一个并在本文件统一；别的文件要改的写进 other_files。"}]}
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
