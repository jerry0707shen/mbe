export const meta = {
  name: 'complete-contracts-r3',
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
const units = [{"subject": "contracts", "subjectName": "合同法", "name": "A-1", "chapter": "A", "code": "A", "title": "适用法律", "en": "Governing Law", "part": 1, "parts": 1, "codes": ["A.1", "A.2"], "next": "A.3", "overview": false}, {"subject": "contracts", "subjectName": "合同法", "name": "B-3", "chapter": "B", "code": "B", "title": "合同成立", "en": "Contract Formation", "part": 3, "parts": 4, "codes": ["B.3", "B.4", "B.4(a)", "B.5", "B.6"], "next": "", "overview": false}, {"subject": "contracts", "subjectName": "合同法", "name": "D-2", "chapter": "D", "code": "D", "title": "合同内容与解释", "en": "Contract Terms and Interpretation", "part": 2, "parts": 2, "codes": ["D.5", "D.5(a)", "D.5(b)", "D.6", "D.7"], "next": "D.8", "overview": false}, {"subject": "contracts", "subjectName": "合同法", "name": "P1-1", "chapter": "P1", "code": "序", "title": "定义", "en": "Definitions", "part": 1, "parts": 1, "codes": [], "next": "", "overview": false}]
const GAPS = {"A-1": [{"file": "A-1", "code": "A.2", "topic": "UCC 第九编：附着物上的担保权益（提纲 I.C.1.a “UCC Articles 1, 2, and 9 (fixtures only)”）", "kind": "thin", "severity": "medium", "detail": "合同法一科对第九编附着物规则只有 A-1 第 72 行 :::ca 框里的一句话（“第九编只限于有关附着物的部分”），没有任何规则，也没有指向本书已经写好的 [[property:F.1]]（该节“附着物上的担保权益”“担保权益优先的情形”“担保权人的拆除与赔偿”三小节已完整讲了 § 9-334、§ 9-604）。只读合同法的读者既不知道规则，也不知道去哪里找。\n建议：(1) 在 :::ca 框那句话后加“（规则见 [[A.2]] 和 [[property:F.1]]）”；(2) 在 A.2“附着于土地的物”小节之后加一个短小节“附着物上的担保权益（UCC 第九编）”，写提要并链接 [[property:F.1]]，不必重复例题（如编者希望独立成节，也可在章末新增 A.3）。应写入的规则（数字与 property F.1 保持一致）：\n① 与第二编的衔接：§ 2-107 决定附着于土地之物的买卖是不是货物买卖；卖方赊销设备并“保留所有权”的，效力只相当于保留担保权益（§ 2-401(1)），该权益的设立、完善和顺位归第九编。\n② 定义：附着物是与特定不动产的联系已密切到依不动产法在其上产生权益的货物（§ 9-102(a)(41)），是否成为附着物按不动产法的标准判断；第九编的担保权益可以设立于附着物，也可以在货物成为附着物后继续存在，但并入建筑的普通建筑材料上不成立（§ 9-334(a)）。\n③ 附着物登记（fixture filing）：在登记该不动产按揭的机关登记融资声明书，须表明涵盖附着物、表明在不动产登记簿登记、描述所涉不动产；债务人对不动产没有登记在册权益的，还须写明登记所有人的姓名（§ 9-102(a)(40)、§ 9-501(a)(1)(B)、§ 9-502(b)）。\n④ 一般规则：附着物上的担保权益劣后于不动产的所有人或负担权利人（债务人本人除外）的冲突权益（§ 9-334(c)）。\n⑤ 担保权益优先的例外：(a) 购置款担保权益（PMSI）：对方的不动产权益产生于货物成为附着物之前，担保权人在货物成为附着物之前或之后 20 天内作附着物登记，且债务人对不动产有登记在册的权益或占有该不动产（§ 9-334(d)）；(b) 先登记：附着物登记早于对方权益的登记，并优先于对方前手的权益，债务人有登记权益或占有（§ 9-334(e)(1)）；(c) 易于拆除的工厂或办公机器、主要不用于不动产运营的设备、属于消费品的替换家用电器：成为附着物之前以第九编允许的任何方式完善即可（§ 9-334(e)(2)）；(d) 对方的权益是担保权益完善之后才经司法程序取得的不动产留置权（§ 9-334(e)(3)）；(e) 不论是否完善：不动产权利人以经认证的记录同意或声明放弃，或者债务人对该权利人享有拆除权（§ 9-334(f)；拆除权消灭后优先地位延续合理期间，§ 9-334(g)）。\n⑥ 例外的例外：建筑贷款按揭（construction mortgage）在货物成为附着物之前登记、货物又在竣工之前成为附着物的，优先于购置款担保权益（§ 9-334(h)）。\n⑦ 违约后的救济：优先于不动产上全部所有人和负担权利人的担保权人可以拆走附着物，但须及时向债务人以外的所有人或负担权利人赔偿修复拆除所致物理损害的费用，不赔不动产因缺少该物而减少的价值；有权受偿的人在得到充分保证之前可以拒绝其拆除（§ 9-604(c)、(d)）。", "evidence": "Grep content/contracts/*.md 查 fixture、9-334、9-102、9-604、第九编、附着物、property:F：第九编附着物只在 A-1.md:72 出现一句；其余命中是 § 2-107（A-1:294–411、C-3:350）、A-1:421“担保交易由第九编调整”、G-2 关于 § 9-406(d)/§ 9-109/§ 9-322 的转让注释。全科没有 § 9-334、fixture filing、PMSI 顺位的内容，也没有指向 property F.1 的交叉引用。已读 content/property/F-1.md 第 437–554 行，确认本书在不动产法一科有完整论述。输出前（06:23 UTC）再次 Grep 确认。", "lens": "scope"}, {"file": "A-1", "code": "A.2", "topic": "UCC 第一编（提纲 I.C.1.a：Article 1 目录）中全书未讲到的条文", "kind": "missing", "severity": "low", "detail": "第一编的主要条文分散在各章已经讲到（§ 1-103(b)、§ 1-201 的若干定义、§ 1-205、§ 1-302、§ 1-303、§ 1-304、§ 1-305(a)、§ 1-306、§ 1-308(b)、§ 1-309）。下列条文全书没有出现，考试很少单独考，建议在 A.2“普通法的补充适用”之后加一张“第一编的一般规定”简表（已讲过的只列条文号和交叉引用：§ 1-303 见 [[D.3]]，§ 1-304 见 [[E.5]]，§ 1-305 见 [[H.1]]，§ 1-306 见 [[E.13]]，§ 1-308 见 [[E.11]]），新增内容如下：\n① § 1-301 法律适用：交易与本州、又与另一州或另一国有合理联系（reasonable relation）的，当事人可以约定适用其中任何一地的法律；没有约定的，UCC 适用于与本州有适当联系（appropriate relation）的交易；个别条文另有强制性的法律适用规则（如 § 2-402、第九编 §§ 9-301–9-307）。\n② § 1-103(a) 解释原则：UCC 应作宽松的解释和适用，以实现其目的：简化、明确并更新商事交易法；允许商业实践通过习惯、惯例和当事人的协议继续发展；统一各法域的法律。\n③ § 1-202 知道与通知：“知道”（knowledge）指实际知道；“得到通知”（notice）包括实际知道、收到通知，或者根据当时所知的全部事实和情况有理由知道；“发出通知”指采取通常情况下足以使对方知悉的合理步骤，不论对方是否实际知悉；“收到通知”指通知引起其注意，或者以合理的形式送达订约所经的营业地或其对外表明的收件地点；对组织而言，自通知送交经办该交易的个人时起生效，至迟自组织尽到合理注意（due diligence）本应送达该人时起生效。（现在只有 F-1:273 引了 § 1-202(b) 一次。）\n④ § 1-204 有偿（value）：以下列之一换取权利的即为给付了价值：有约束力的授信承诺或即时可用的信贷；作为既存债权的担保或者全部、部分清偿；依既存的买卖合同受领交付；任何足以支持简单合同的对价。可与 § 2-403 的善意有偿买受人（[[F.1]]）互相引用。\n⑤ § 1-206 推定：UCC 规定“推定”某一事实的，事实认定者必须认定该事实存在，除非有证据足以支持相反的认定。\n⑥ § 1-308(a) 保留权利的履行：一方明示保留权利而履行、允诺履行或者同意按对方要求的方式履行的，不因此损害所保留的权利，写明 without prejudice、under protest 之类的字样即可；(b) 这一规则不适用于替代清偿。全书只在 E-3:831 讲了 (b) 的例外，没有讲 (a) 的一般规则。\n⑦ § 1-305(b)：UCC 宣示的权利或义务都可以通过诉讼执行，除非该条另有限定。\n⑧ 其余一句带过：§ 1-102（第一编适用于受 UCC 其他各编调整的交易）、§ 1-105（可分性）、§ 1-203（租赁与担保权益的区分）、§ 1-307（提单、保险单、检验证书等第三人出具的单据是其真实性和所载事实的初步证据）、§ 1-310（劣后债务）。", "evidence": "按条文号逐一 Grep 全科：§ 1-301、§ 1-204、§ 1-206、§ 1-203、§ 1-307、§ 1-310、§ 1-101、§ 1-102、§ 1-105、§ 1-108 均为 0 次；§ 1-202 仅 F-1:273 一次（只引 (b) 款）；§ 1-308 仅 E-3:831 一次（只讲 (b) 款）；Grep “choice of law|法律选择|准据法|reasonable relation|under protest|without prejudice” 无相关命中。§ 1-302(b)、§ 1-205、§ 1-309 已在 E-2:101、D-1:924/1127、E-2:245 讲到，不在此列。", "lens": "scope"}, {"file": "A-1", "code": "A", "topic": "UCC 第九编（仅附着物）在加州大纲之内，合同法全科没有讲也没有指向讲解处", "kind": "thin", "severity": "low", "detail": "A 章章首的加州框“论述题中适用法律的写法”写明加州大纲列出的规则来源包括“第九编只限于有关附着物的部分”，但合同法全科没有一处讲这部分内容，也没有交叉引用；序章还写着“合同法科目只涉及第一编的一般规定和第二编”（P1-1.md），两处说法不一致。这部分规则实际写在财产法 [[property:F.1]]（“附着物上的担保权益”“担保权益优先的情形”“担保权人的拆除与赔偿”三个小标题）。建议在这个加州框里加两三句并给链接，P1-1 那一句补上“加州大纲另列第九编中有关附着物的部分，见 [[property:F.1]]”：\n- 附着物（fixtures）是与特定不动产的联系已经密切到依不动产法在其上产生权益的货物；其上的担保权益原则上劣后于不动产的所有人和按揭权人等负担权利人（债务人除外）的权益（`UCC § 9-334(c)`）。\n- 主要的例外是购置款担保权益（purchase-money security interest）：在物品成为附着物之前或者之后 20 天内办理附着物登记（fixture filing）的，优先于在先的不动产权益（`§ 9-334(d)`），但不优先于建筑贷款按揭（`§ 9-334(h)`）。附着物登记早于对方权益登记的，以及易于拆除的工厂或办公机器、替换用家用电器在成为附着物之前已经完善的，也优先（`§ 9-334(e)`）。\n- 担保权人优先的，债务人违约后可以拆除附着物，但须赔偿拆除给不动产造成的物理损害（`§ 9-604(c)–(d)`）。\n> A security interest in fixtures is subordinate to a conflicting interest of an owner or encumbrancer of the real property, except that a purchase-money security interest perfected by a fixture filing before the goods become fixtures or within 20 days afterward has priority over an earlier real property interest other than a construction mortgage (UCC § 9-334(c), (d), (h)).", "evidence": "A-1.md 第 71–77 行（第 72 行）；P1-1.md 第 125 行。对 content/contracts/*.md 做 grep：9-334、fixture、property:F 均为 0 处，“附着物”只出现在货物定义里（A-1.md 第 309、372、393、564 行，C-3.md 第 350 行）。property/F-1.md 第 437–555 行已按 `UCC § 9-334` 讲了顺位、20 天的附着物登记、建筑贷款按揭例外和拆除权，property/J-1.md 第 296 行有一句呼应。content/scope/contracts.txt 的 I.C.1.a 列有 UCC Articles 1, 2, and 9 (fixtures only)。", "lens": "essay"}, {"file": "A-1", "code": "A.2", "topic": "付款时间的补缺规则写“买方受领货物的时间和地点”，应为“收到货物”（UCC § 2-310(a)）", "kind": "wrong", "severity": "low", "detail": "A-1.md 第 521 行：“付款时间未定的，在买方受领货物的时间和地点付款（§ 2-310）。”§ 2-310(a) 的用语是买方 receive 货物的时间和地点。全书“受领”专指 acceptance of goods（译名表“货物的受领”；E.3(a)、H.18 反复强调收到货物、签收不等于受领，买方在付款和受领之前有权检验）。D.3 的补缺规则表写“买方收货的时间和地点”，正文写“价款在买方收到货物（加粗）的时间和地点到期”；B.6、E.7 同。A-1 应改为“付款时间未定的，在买方收到货物的时间和地点付款（§ 2-310）”。", "evidence": "A-1.md 第 521 行；D-1.md 第 862、928 行；B-3.md 第 897 行；E-2.md 第 954 行；E-1.md 第 985、1069 行；H-3.md 第 869、940 行。全科 grep“2-310”核对。", "lens": "consistency"}], "P1-1": [{"file": "P1-1", "code": "P1", "topic": "章首对 UCC 范围的表述与加州提纲、A.1 不一致", "kind": "contradiction", "severity": "low", "detail": "P1-1 第 125 行写“UCC 共有十余编，合同法科目只涉及第一编的一般规定和第二编”。加州官方提纲 I.C.1.a 列的是第一编、第二编和第九编（限于附着物），A-1 第 72 行也是这样写的，两处说法不一致。建议改为：“合同法科目主要涉及第一编的一般规定和第二编；加州的提纲另列入第九编中有关附着物的规定（见 [[A.2]]、[[property:F.1]]）。”第 137 行关于 MBE 假定采纳第二编和修订后第一编的说明不必改。", "evidence": "P1-1.md:125 与 A-1.md:72 对照；scope/contracts.txt 第 19–20 行。输出前再次读取 P1-1.md:125 确认原句仍在。", "lens": "scope"}], "D-2": [{"file": "D-2", "code": "D.5", "topic": "UCC 第二编目录中全书未讲到的条文（交付、单据、所有权部分）：§ 2-505、§ 2-506、§ 2-514、§ 2-323、§ 2-325、§ 2-326(2)、§ 2-402、§ 2-722", "kind": "missing", "severity": "low", "detail": "第二编绝大多数条文书中都有论述，下列条文全书没有出现。考试极少涉及，各用一两句带过即可：\n① § 2-505 保留担保权益的发运（shipment under reservation）：卖方取得以自己为指示人的可转让提单，即对货物保留担保权益；取得以自己或其指定人为收货人的不可转让提单，是保留对货物的占有作为担保；以买方为收货人的不可转让提单不保留担保权益（§ 2-507(2) 附条件交付的情形除外）。卖方违反买卖合同而保留担保权益发运的，构成运输合同订立不当（§ 2-504），但不影响买方因发运和特定化取得的权利。D.5(a) 第 278 行只有“以提单保留担保权益而发运不影响风险转移”一句，可在该处展开。\n② 单据与付款：§ 2-506（融资机构支付或购买与发运有关的汇票的，在其支付的范围内取得发货人对货物的权利，包括停止交付和要求买方承兑汇票的权利）；§ 2-514（跟单汇票在提示后三日以上付款的，承兑时交单，否则付款时交单）；§ 2-323（海外运输采用 CIF、C&F 或 FOB 船名条款的，卖方须取得已装船的可转让提单，CIF、C&F 条款下可以是收货待运提单）；§ 2-325（买方不及时开立约定的信用证是违约；向卖方交付适当的信用证使买方的付款义务中止，信用证被拒付的，卖方经及时通知可以直接向买方请求付款；“信用证”指信誉良好的融资机构开立的不可撤销信用证）。可在“贸易术语”小节后列一句说明。\n③ § 2-326(2) 债权人的权利：试用买卖的货物在买方受领之前不受买方债权人的追索；可退货买卖的货物在买方占有期间受买方债权人的追索。放在“试用买卖与可退货买卖”小节。\n④ § 2-402 卖方的债权人：卖方的无担保债权人对已特定化于合同的货物的权利，劣后于买方依 § 2-502、§ 2-716 取回货物的权利；卖方出售后继续占有货物、依货物所在地法构成欺诈的，债权人可以主张买卖或特定化对其无效，但商人卖方出于诚信、在正常交易过程中为商业上合理的期间继续占有的，不构成欺诈。放在“特定化、所有权与风险”小节。\n⑤ § 2-722 第三人损害货物时的起诉权：第三人对已特定化于合同的货物造成可诉损害的，对货物有所有权、担保权益、特别财产权或可保利益的买卖任何一方都可以起诉；货物灭失或被侵占的，承担灭失风险的一方也可以起诉。起诉的一方在损害发生时不承担风险、双方又没有约定赔偿款如何处置的，所得赔偿在扣除自己的利益后为对方受托持有；任何一方经对方同意可以为有利害关系的人的利益起诉。放在“特定化、所有权与风险”或“途中损失与请求权的放弃”小节。", "evidence": "按条文号 Grep 全科：2-505、2-506、2-514、2-323、2-325、2-402、2-722 均为 0 次（输出前再次确认）。Grep “under reservation|信用证|letter of credit|financing agency|卖方的债权人” 只有 D-2:278（保留担保权益发运不影响风险转移，引 § 2-509(1)(a)）和 E-3:587（充分保证可以是银行信用证）。D-2 第 174–186 行“试用买卖与可退货买卖”已读，未提债权人；Grep “债权人” 于 D-2 无命中。§ 2-321 已被 D-2:336“§ 2-319 至 § 2-322”的范围引用覆盖，不在此列。", "lens": "scope"}, {"file": "D-2", "code": "", "topic": "术语与术语表不一致（检查工具发现）", "kind": "contradiction", "severity": "low", "lens": "terms", "detail": "检查工具发现本文件里下列“中文（English）”的中文与术语表或全科其他地方不一致。逐条判断：确实是同一概念的两种译法，就改成术语表的译名；只是句子里碰巧出现在括号前面的别的词，或者有意换一种说法解释这个术语，就不改，写明理由。\n- receipt：全科有几种译法（…到达 / …收到），本文件第 519 行作“…收到”。请用 Grep 看全科的用法，定一个并在本文件统一；别的文件要改的写进 other_files。"}], "B-3": [{"file": "B-3", "code": "B.5", "topic": "员工手册和雇主做法构成事实默示合同：B.6 指向 B.5，B.5 却没有相应内容", "kind": "thin", "severity": "low", "detail": "B.6「期限不定的合同」写明任意雇佣的推定可以被员工手册或者雇主的一贯做法构成的事实默示约定推翻，并指向 [[B.5]]；但 B.5 全节没有员工手册或雇主做法的内容，指引落空（“手册”一词全科只出现这一次）。这是 NCBE 大纲 I.A.3（implied-in-fact contract）在雇佣关系中的典型适用。建议在 B.5 补一小段和一个例子：（1）多数州承认，员工手册或人事制度中足够确定的承诺（例如只因正当理由解雇、解雇前须经过几级处分程序），发给雇员之后可以成为雇佣合同的内容。通行的解释是单务合同：手册是要约，雇员知悉后继续工作既是承诺也是对价（*Pine River State Bank v. Mettille*；*Woolley v. Hoffmann-La Roche, Inc.*；*Toussaint v. Blue Cross & Blue Shield of Michigan*）。（2）限制：泛泛的政策宣示、愿景式的表述不够确定，不构成允诺；手册以醒目的方式声明本手册不构成合同、雇佣仍为任意雇佣的，通常不产生合同上的约束（*Woolley*）；双方签有写明可以随时解雇的书面合同的，不能用默示约定推翻。少数州不承认手册的合同效力。（3）例：公司手册写明，试用期满的员工非因正当理由不被解雇，解雇前须经书面警告和复核；手册没有免责声明。工作五年的仓库主管未经任何程序被解雇。分析：在多数州，主管可以主张公司违反了事实默示的合同条款；手册首页如有醒目的免责声明，结论相反。（4）加州框可加一句：*Foley v. Interactive Data Corp.* 承认可以用雇主的人事制度和做法、雇员的工作年限、雇主对继续雇用的保证、行业惯例来证明只因正当理由解雇的事实默示约定；*Guz v. Bechtel National, Inc.* 认为单凭工作年限、加薪和升迁不够，签字的书面任意雇佣条款不能被默示约定推翻（E.5 的加州框已引 *Guz*）。判例名称凭记忆给出，LII 不收录州法院判决，补写时请核对。", "evidence": "Grep 合同法 21 个文件：手册 只有 B-3.md 第 991 行一处；handbook、personnel、employee manual、Pine River、Toussaint、Woolley 均 0 处；在 B-3.md 第 598–777 行（B.5）检索 雇、解雇、正当理由、一贯、惯常、政策，与雇佣有关的只有合同到期后照常上班的续订例子和 *Feinberg* 的表格条目。", "lens": "mbe"}, {"file": "B-3", "code": "", "topic": "术语与术语表不一致（检查工具发现）", "kind": "contradiction", "severity": "low", "lens": "terms", "detail": "检查工具发现本文件里下列“中文（English）”的中文与术语表或全科其他地方不一致。逐条判断：确实是同一概念的两种译法，就改成术语表的译名；只是句子里碰巧出现在括号前面的别的词，或者有意换一种说法解释这个术语，就不改，写明理由。\n- receipt：全科有几种译法（…到达 / …收到），本文件第 400 行作“…到达”。请用 Grep 看全科的用法，定一个并在本文件统一；别的文件要改的写进 other_files。"}]}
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
