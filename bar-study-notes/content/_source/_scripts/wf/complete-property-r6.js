export const meta = {
  name: 'complete-property-r6',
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
const cfg = {"subject": "property", "subjectName": "不动产法", "caRequired": false, "files": [{"name": "A-1", "codes": ["A.1", "A.2", "A.3", "A.4", "A.4(a)", "A.4(b)", "A.4(c)"], "title": "现有地产与将来权益", "next": ""}, {"name": "A-2", "codes": ["A.5", "A.6", "A.7", "A.8", "A.9", "A.10", "A.11", "A.12"], "title": "现有地产与将来权益", "next": "A.13"}, {"name": "B-1", "codes": ["B.1", "B.2", "B.3", "B.4", "B.5", "B.6", "B.7"], "title": "共有", "next": "B.8"}, {"name": "C-1", "codes": ["C.1", "C.1(a)", "C.1(b)", "C.2", "C.3", "C.4", "C.5", "C.6"], "title": "出租人与承租人", "next": ""}, {"name": "C-2", "codes": ["C.7", "C.8", "C.8(a)", "C.9", "C.10", "C.11", "C.11(a)", "C.12", "C.13", "C.14", "C.15", "C.16"], "title": "出租人与承租人", "next": "C.17"}, {"name": "D-1", "codes": ["D.1", "D.2", "D.3", "D.4", "D.5"], "title": "不动产契约与衡平地役", "next": "D.6"}, {"name": "E-1", "codes": ["E.1", "E.1(a)", "E.1(b)", "E.1(c)", "E.1(d)", "E.2"], "title": "地役权、许可与收益权", "next": ""}, {"name": "E-2", "codes": ["E.3", "E.4", "E.5", "E.6", "E.7", "E.8", "E.9"], "title": "地役权、许可与收益权", "next": "E.10"}, {"name": "F-1", "codes": ["F.1"], "title": "附着物", "next": "F.2"}, {"name": "G-1", "codes": ["G.1", "G.1(a)", "G.2"], "title": "时效取得", "next": "G.3"}, {"name": "H-1", "codes": ["H.1", "H.2", "H.3", "H.3(a)", "H.4", "H.5"], "title": "土地买卖", "next": ""}, {"name": "H-2", "codes": ["H.6", "H.7", "H.8", "H.9", "H.10", "H.11"], "title": "土地买卖", "next": "H.12"}, {"name": "I-1", "codes": ["I.1", "I.1(a)", "I.2", "I.2(a)", "I.2(b)", "I.2(c)"], "title": "产权移转：契据与登记", "next": ""}, {"name": "I-2", "codes": ["I.3", "I.4", "I.5", "I.6", "I.7", "I.8"], "title": "产权移转：契据与登记", "next": "I.9"}, {"name": "J-1", "codes": ["J.1", "J.2", "J.3", "J.4", "J.5", "J.5(a)", "J.6"], "title": "按揭与其他担保方式", "next": ""}, {"name": "J-2", "codes": ["J.7", "J.8", "J.9", "J.9(a)", "J.10", "J.11", "J.11(a)"], "title": "按揭与其他担保方式", "next": ""}, {"name": "J-3", "codes": ["J.12", "J.13", "J.14", "J.15"], "title": "按揭与其他担保方式", "next": "J.16"}, {"name": "K-1", "codes": ["K.1", "K.2", "K.3", "K.4", "K.5", "K.6"], "title": "分区", "next": "K.7"}, {"name": "L-1", "codes": ["L.1"], "title": "冲突法", "next": "L.2"}, {"name": "M-1", "codes": ["M.1", "M.2"], "title": "公平住房与住房歧视", "next": "M.3"}, {"name": "N-1", "codes": ["N.1", "N.1(a)", "N.1(b)"], "title": "反永久权规则", "next": "N.2"}]}
const units = [{"subject": "property", "subjectName": "不动产法", "name": "C-2", "chapter": "C", "code": "C", "title": "出租人与承租人", "en": "Landlord and Tenant", "part": 2, "parts": 2, "codes": ["C.7", "C.8", "C.8(a)", "C.9", "C.10", "C.11", "C.11(a)", "C.12", "C.13", "C.14", "C.15", "C.16"], "next": "C.17", "overview": false}, {"subject": "property", "subjectName": "不动产法", "name": "I-2", "chapter": "I", "code": "I", "title": "产权移转：契据与登记", "en": "Conveyancing: Deeds and Recording", "part": 2, "parts": 2, "codes": ["I.3", "I.4", "I.5", "I.6", "I.7", "I.8"], "next": "I.9", "overview": false}]
const GAPS = {"C-2": [{"file": "C-2", "code": "C.17", "topic": "租金管制（提纲 II.I）", "kind": "missing", "severity": "high", "detail": "提纲 II.I「租金管制」全科没有讲，只有 C.1 的加州栏一句提到 `§ 1946.2` 的正当理由要求。需要在 C-2 章末新增一节 C.17（建议题为「租金管制 | Rent Control」）。应写入：(1) 含义。租金管制是州或地方立法对住宅租金涨幅的限制，通常包括三部分：基准租金和每年允许的涨幅；出租人为取得合理回报而申请个别调整的程序；为防止规避而设的正当理由驱逐（just-cause eviction）限制，即租期届满也不能无故不续租。空置后是否放开租金，分为空置不解控与空置解控（vacancy decontrol）两种。(2) 合宪性。租金管制是治安权的行使，按合理依据审查，不以存在住房紧急状态为前提（*Birkenfeld v. City of Berkeley*, Cal. 1976）。它不是物理占有征收：出租人自愿把房屋出租，政府只是规制租赁关系的条件（*Yee v. City of Escondido*, 1992）；条例把承租人的经济困难列为核定涨幅的因素，表面上不违反正当程序和平等保护（*Pennell v. City of San Jose*, 1988）。界限在于不得没收性地剥夺回报：管制必须让出租人取得公平合理的回报，调整程序过于迟缓繁琐、实际上无法调整的，违宪（*Birkenfeld*）。个案中仍可以按 Penn Central 因素主张规制性征收（见 [[conlaw:L.1(a)]]）。(3) 加州州法对地方管制的限制。《Costa-Hawkins 出租住房法》（`Cal. Civ. Code §§ 1954.50–1954.535`）规定：承租人自愿搬走或因过错被驱逐之后，出租人可以自由确定新租约的起始租金（空置解控）；1995 年 2 月 1 日以后取得入住许可的新建住宅，以及产权可以单独转让的独栋住宅和公寓单元，不受地方租金管制；原承租人已不在房内常住的，出租人可以对留下的次承租人或受让人调涨租金。该法不限制地方对驱逐理由的管制。《Ellis 法》（`Cal. Gov. Code § 7060` 以下）规定地方政府不得强迫出租人继续出租，出租人可以把整栋楼退出租赁市场，但须依地方规定提前通知、支付搬迁补助，重新出租时受租金和原承租人优先回租的限制。(4) 加州全州的租金上限与正当理由（《2019 年租客保护法》）。租金上限：任何 ==12 个月==内的涨幅不得超过 ==5%== 加当地消费物价指数的涨幅，并且不得超过 ==10%==；同一承租人 12 个月内至多调涨两次；空置后的起始租金不受限（`Cal. Civ. Code § 1947.12`）。正当理由：承租人连续合法居住满 ==12 个月==后，出租人终止租赁须在通知中写明法定理由。有过错的理由包括欠租、重大违约、妨害、毁损、犯罪活动、擅自转让或转租、拒绝出租人依法进入等，可以补救的违约须先给补救机会；无过错的理由包括业主或其近亲属自住、退出租赁市场、执行政府命令、拆除或实质性改建，出租人须支付相当于 ==1 个月==租金的搬迁补助或免收最后一个月租金（`§ 1946.2`）。两条的主要除外：取得入住许可未满 ==15 年==的住宅；由自然人所有、产权可单独转让的独栋住宅和公寓单元（须在租约中书面告知承租人）；业主自住的双拼住宅；已受更严格的地方条例管制的住宅。两条的有效期至 2030 年 1 月 1 日。调涨租金的通知期：涨幅不超过 10% 的为 ==30 天==，超过的为 ==90 天==（`§ 827`）。(5) 与本章其他规则的关系。在受管制的住宅，周期性租赁「任何一方可以不附理由通知终止」（见 [[C.1]]）和期满后出租人可以驱逐逾期占有人（见 [[C.5]]）的规则被正当理由要求取代；以报复为目的的涨租和驱逐另受 [[C.7]] 限制。建议配两例：一例按 5% 加 CPI、封顶 10% 计算合法涨幅；一例出租人以自住为由终止居住满 12 个月的承租人，须写明理由并支付搬迁补助。并把 C.1 加州栏提到 `§ 1946.2` 的那一句指向本节。", "evidence": "Grep 租金管制/rent control/Costa-Hawkins/1947.12/Ellis，范围 content/property：零结果；`§ 1946.2` 只在 C-1:327 出现一句，C-1:318 只说「部分法域还要求终止住宅租赁须有法定的正当理由」。C-2 的节标题（C.7 至 C.16）没有租金管制。全书其他科目只有 conlaw L-1:420 提到 *Yee v. Escondido*。", "lens": "scope"}, {"file": "C-2", "code": "C.14", "topic": "购买选择权与优先购买权的行使和救济（NCBE 大纲 III.E Options and rights of first refusal）", "kind": "thin", "severity": "low", "detail": "两种权利的区别、随租约转让、反永久权规则和转让限制已经分别在 C.14、N.1(a)、A.2 讲清楚，H 章只有两处交叉引用。缺的是行使的规则和救济，租约以外的选择权和优先购买权也没有落脚处。建议在 C.14 增设小节「行使与救济」，并在 H 章导读或 H.1 加一句指向 C.14 的引用，因为 NCBE 把这一条目列在土地买卖合同之下：\n(1) 选择权是一份使要约不可撤回的合同，须有对价支持（租约中的选择权以租约为对价），涉及土地权益，须符合反欺诈法。行使须严格按约定的期限和方式（已在 H.6 提示）；行使的通知到达对方时才生效，不适用发信主义（Restatement (Second) of Contracts § 63(b)）。行使之后成立双务的土地买卖合同，双方都可以请求特定履行，衡平转换自行使时发生（H.5 已有）。不附属于租约的选择权原则上可以转让，文书表明只属于权利人本人的除外。\n(2) 优先购买权的触发：所有人收到第三人的善意出价并愿意接受时触发，所有人须把出价的条件通知权利人，权利人在约定期间内（没有约定的，在合理期间内）以同等条件承诺即成立买卖合同；权利人不行使的，所有人可以按通知的条件卖给第三人，事后改用更优惠的条件出售须重新通知。赠与、遗赠和法定继承不是出售，不触发，但权利继续约束受赠人和继承人；止赎、征收等非自愿的移转通常也不触发。优先购买权通常推定只属于权利人本人，文书提到继受人和受让人的才可以转让。\n(3) 违反时的救济：所有人未经通知就卖给第三人的，权利人可以向所有人请求损害赔偿；第三人有通知的（权利已登记、买受人实际知情，或者权利人作为承租人占有土地而构成查询通知），权利人可以对第三人请求特定履行，按第三人的成交条件买下。权利没有登记而第三人是善意有偿买受人的，只能向所有人请求赔偿（见 I.5、I.6）。", "evidence": "通读 C-2.md 第 1248–1381 行（C.14 全节）：有两种权利的定义、随租约转让、拆分转让的多数和少数规则、与反永久权规则的关系，没有行使通知何时生效、优先购买权的触发与不触发、未获通知时的救济。Grep 优先购买权、选择权、first refusal、option：A-1.md:352–405（作为转让限制）、H-1.md:1022（行使前不发生衡平转换）、H-2.md:237–238（行使期限从严）、N-1.md:660–728（反永久权规则）、I-2.md:483（可以登记），都没有上述内容。", "lens": "mbe"}, {"file": "C-2", "code": "C.17", "topic": "租约的其他终止事由：租赁物毁损、目的落空、违法（Destruction of the premises; frustration of purpose; illegality）", "kind": "missing", "severity": "medium", "detail": "现状：加州考纲 II.J 把“租约的其他终止事由”单列为四项：frustration of purpose and illegality、destruction、eviction by title paramount、condemnation。后两项教材已经讲清楚（C.8、C.4）。前两项在第 C 章没有规则表述：租赁物毁损只有 C.3 表格里的一行（C-1.md 第 707 行，“参见”栏是空的）和 C.8(a) 的一句话（C-2.md 第 374 行）；目的落空在第 C 章一处也没有，只在合同法 [[contracts:E.8(c)]] 里讲（含 *Lloyd v. Murphy*），第 C 章没有参引；违法只有 C.6 的“违法租约”注（C-1.md 第 1107 行），限于起租时房屋违反住房法规的情形。这一话题不属于现有任何一节，需要在章末新增一节，建议标题“## C.17 租约的其他终止事由 | Other Grounds for Terminating a Lease”。同时修改两处：C.3 表格“租赁物非因承租人的过错毁损”一行的参见栏填 [[C.17]]；章首“分析顺序”第 3 步列举使付租义务消灭的事由时，加上毁损、目的落空和嗣后违法。\n\n应写入的内容：\n\n1. 规则框（中文）：租期届满前，租约除因交还、驱逐和征收终止外，还可能因下列事由终止。普通法上，建筑物非因任何一方的过错毁损的，租约不终止，租金照付；多数州的成文法允许承租人在租赁物非因其过错毁损或不堪使用时终止租约。订约后发生承租人不承担其风险、订约时不可合理预见的事件，使双方订约时共知的租赁目的全部或几乎全部落空的，承租人可以终止租约。租约限定的唯一用途在订约后成为违法的，承租人可以终止；双方明知用途违法而订立的租约不能强制执行。\n英文：\n> At common law, destruction of the leased building without the fault of either party neither terminated the lease nor excused the tenant from paying rent; most states now allow the tenant to terminate when the premises are destroyed or made unusable without the tenant's fault. A tenant may also terminate when an unforeseeable supervening event, the risk of which the tenant did not assume, totally or almost totally destroys the purpose for which both parties knew the premises were leased (frustration of purpose), or when the only use permitted by the lease becomes illegal after the lease is made. A lease made for a purpose that both parties know to be illegal is unenforceable.\n\n2. 毁损（destruction）：\n(a) 普通法：租约移转的是土地上的地产权益，建筑物因火灾、洪水、风暴毁损而双方都无过错的，租约继续，承租人照付租金，出租人没有约定也不负重建义务。普通法上的例外：承租的只是建筑物的一部分（一套公寓、一层楼、一个房间）而不及于土地的，建筑物毁灭即租约终止。\n(b) 现代法：多数州的成文法规定，租赁物非因承租人的过错毁损，或者损坏到实质妨碍使用的，承租人可以搬离并终止租约，终止后的租金免除，预付租金和押金应当退还。《统一住宅租赁法》URLTA § 4.106 规定承租人可以立即搬离并在 14 天内书面通知终止；仍可部分使用的，可以只腾出不能使用的部分并按比例减租。\n(c) 租约另有约定的从约定。商业租约的毁损条款（casualty clause）通常规定由谁修复、修复期间是否减租、多久修不好可以终止。\n(d) 毁损出于承租人过错的，承租人不能终止，并负毁损责任（见 C.3）；承租人概括承诺修缮的，见 [[C.8(a)]]。\n\n3. 目的落空（frustration of purpose，一般规则见 [[contracts:E.8(c)]]）：早期法院把租约看作地产权益的移转，不适用合同法上的免责事由；现代法院承认目的落空和履行不能适用于租约，但从严掌握。要件：① 订约后发生的事件（法律变更、政府管制、战争等）；② 事件在订约时不可合理预见，风险没有经租约条款（不可抗力条款、“任何合法用途”条款）或情势分配给承租人；③ 落空的是双方订约时都知道的主要目的；④ 落空是全部或几乎全部的，租赁物对承租人几乎完全失去价值。利润下降、经营更困难，或者租约允许的其他用途仍然可行的，都不够。*Lloyd v. Murphy*（Cal. 1944）：租约限定用于销售新车，战时管制限制了新车销售，出租人放弃用途限制并同意转租；法院认定管制可以预见、租约的价值没有几乎完全丧失，承租人仍须付租。效果：租约终止，此后的租金免除，此前已到期的租金仍应支付。\n\n4. 违法（illegality）：\n(a) 订约时即为违法目的：双方都以违法用途为目的（如在禁赌的州开设赌场）的，租约不能强制执行，出租人不能请求租金；只有承租人有此意图而出租人不知情的，出租人的权利不受影响。起租时房屋严重违反住房法规的“违法租约”见 [[C.6]]。\n(b) 嗣后违法：租约限定的用途在订约后因立法、分区条例修改或政府命令而被禁止的，承租人可以终止。下列情形租约继续：租约允许其他合法用途而改作他用并非不合理；法律只是限制而没有完全禁止该用途；只需办理许可而承租人能够取得；违法状态由承租人自己造成（如因自己的过错被吊销执照）。\n(c) 承租人擅自把租赁物用于违法目的而出租人没有参与的，出租人可以依租约的终止条款或成文法终止租约、收回占有，并请求损害赔偿和禁令；偶尔一次的违法行为通常不够。\n\n5. 与其他事由的关系：更优产权人驱逐见 [[C.8]]，征收见 [[C.4]]，交还见 [[C.15]]，承租人因推定驱逐或房屋不适居而终止见 [[C.8]]、[[C.6]]；当事人死亡只终止任意租赁（见 [[C.1]]）。\n\n6. 分析顺序：先看租约有没有毁损条款、征收条款、不可抗力条款和用途条款；其次看有无成文法（毁损）；然后适用目的落空、嗣后违法的一般规则；最后说明后果，即租约自何时终止，此前的租金、预付租金和押金如何处理。\n\n7. 建议配一道例题：商业租约限定“仅用于经营某种业务”，订约后市条例禁止该业务，承租人可以终止；对比租约写“任何合法用途”、或者条例只是缩短营业时间的情形，租约继续。\n\n8. 加州框（可选；以下条文凭记忆列出，写入前须核对原文）：租赁物的大部分，或者出租人订约时有理由知道是承租人订约主要动因的部分，非因承租人欠缺通常注意而灭失的，承租人可以在租期届满前终止（Cal. Civ. Code § 1932(2)）；租赁因租赁物灭失而终止（§ 1933(4)）；提前终止的，承租人按实际使用的期间支付相应的租金（§ 1935）。这些规定可以由租约排除，商业租约常见这样的条款。目的落空以 *Lloyd v. Murphy* 为准。", "evidence": "在现行文件中用 Grep 核对：content/property 全部文件检索 frustration、Lloyd v. Murphy 为 0 处；“目的落空”只出现在 A-2.md 第 515 行（慈善信托的近似原则）和 E-1.md（地役权迁移），第 C 章没有。毁损只见于 C-1.md 第 707 行的表格行和 C-2.md 第 374 行；C-2.md 第 479 行是与中国法对照的注。违法只见于 C-1.md 第 1107–1108 行的“违法租约”注（*Brown v. Southall Realty*）。章首“分析顺序”第 3 步（C-1.md 第 112 行起）列举的事由只有征收、不适居、推定驱逐和交还。C-2.md 的最后一节是 C.16。合同法 contracts/E-2.md 第 1584 行起的 E.8(c) 讲了目的落空和 *Lloyd v. Murphy*，但第 C 章没有指向它的参引。对照 content/scope/property.txt 的 II.J。*Lloyd v. Murphy*, 25 Cal. 2d 48 (1944) 的引注和结论在 www.law.cornell.edu 的 Wex 条目 frustration of purpose 核对过。", "lens": "essay"}, {"file": "C-2", "code": "C.14", "topic": "grantor 译作“出让人”、seller 译作“出卖人”，与术语表和其他章不一致", "kind": "wrong", "severity": "low", "detail": "（1）C.14“与反永久权规则的关系”一段写“契据中为出让人及其继承人保留的、没有期限的优先购买权，在普通法上受反永久权规则约束（见 [[N.1(a)]]）”。Grantor 在术语表中是“授予人”；N.1(a) 讲同一规则时写“授予人在契据里为自己保留的购买选择权或优先购买权……普通法上照样受规则约束”，A、I、N 各章均用“授予人”。改为“契据中为授予人及其继承人保留的”。（2）C.14“受租约约束的范围”第二段写“出卖人要强制买方交割，应当主张选择权不能脱离租约单独转让”，同一句里对方称“买方”，上一段主语是“出租人出卖租赁物时”。改为“卖方（出租人）要强制买方交割”。", "evidence": "Grep“出让人”：全科只有 C-2 第 1373 行和 H-2 第 799 行两处。术语表第 186 行“Grantor 授予人”。N-1 第 584、814 行对同一规则用“授予人”。Grep“出卖人”：C-2 只有第 1331 行一处，同文件其余处用“买方”“出租人”。该段的实体规则（附属于租约的选择权不适用反永久权规则、租期长达 99 年也不因此无效）与 N-1 第 722 行一致。", "lens": "consistency"}, {"file": "C-2", "code": "C.8", "topic": "重述名称写作“《财产法重述（第二次）》”，A.2 写作“《财产法第二次重述》”", "kind": "contradiction", "severity": "low", "detail": "C-2 四处写“《财产法重述（第二次）》”：C.8（约第 226、320 行）、C.9（第 542 行）、C.11(a) 图示的 sub 字段（第 977 行）。同一套重述在 A.2 写作“《财产法第二次重述》”，第三次重述在 A、D、E、N 章写作“《财产法第三次重述：役权》”，合同法术语表定为“合同法第二次重述”。建议四处统一改为“《财产法第二次重述》”，与 C-1 同步。", "evidence": "Grep“《[^》]*重述[^》]*》”全科：C-2 第 226、320、542、977 行；A-1 第 315 行。L-1 的“《冲突法重述（第二次）》”与民事诉讼科对同一部重述的写法一致，未列入。", "lens": "consistency"}, {"file": "C-2", "code": "", "topic": "术语与术语表不一致（检查工具发现）", "kind": "contradiction", "severity": "low", "lens": "terms", "detail": "检查工具发现本文件里下列“中文（English）”的中文与术语表或全科其他地方不一致。逐条判断：确实是同一概念的两种译法，就改成术语表的译名；只是句子里碰巧出现在括号前面的别的词，或者有意换一种说法解释这个术语，就不改，写明理由。\n- 第 378 行：“…弃租（Abandonment）”，术语表作“抛弃”。原文：要件不全而搬离的，构成没有正当理由的**弃租**（abandonment），租金照付；接下来按交还租约（见 [[C.15]]）和减损义务（见 [[C.10]]）分析。搬离的承租人因\n- 第 917 行：“…有出租人明示免除（Release）”，术语表作“书面放弃”。原文：转让之后，原承租人与出租人之间不再有财产相对性，但合同相对性仍在，他对整个租期的租金继续负责，包括受让人及其后手的欠租。只有出租人明示免除（release），或者三方成立**合同更\n- waiver：全科有几种译法（…可能因放弃 / …弃权 / …即构成弃权），本文件第 1043 行作“…即构成弃权”。请用 Grep 看全科的用法，定一个并在本文件统一；别的文件要改的写进 other_files。"}], "I-2": [{"file": "I-2", "code": "I.9", "topic": "交割文件的起草、审阅与协商（NCBE 大纲 V.B.3 Drafting, review, and negotiation of closing documents）", "kind": "missing", "severity": "medium", "detail": "这一大纲条目全书没有对应内容，现有各节放不进去，需要在 I-2 章末新增一节 I.9「交割与交割文件」。合并原则（H.1）、托管交付（I.1(a)）、更正契据（I.1）、适销产权的救济（H.3(a)）已经讲过，新节只需把它们串起来并补上缺的部分：\n(1) 交割（closing，也称 settlement）是双方同时履行合同的时点：卖方交付契据，买方付清价款，贷款人放款，文件送交登记。方式有两种：当面交割；托管交割（escrow closing），托管人是双方的代理人，须严格按托管指示行事，条件全部成就才交出契据和价款。托管人侵吞款项的，损失由当时对该款项享有权利的一方承担：条件成就之前是买方，成就之后是卖方。\n(2) 主要文件及作用：契据（卖方签署，当事人姓名、土地描述、契据种类和列明的例外负担都要与合同一致）；本票和按揭或信托契据（买方向贷款人签署）；交割结算单（closing statement / settlement statement，列明价款、定金抵扣、贷款发放、清偿卖方既有按揭的数额、各项费用，以及按合同以交割日为界分摊的房地产税、租金和协会费用）；产权保险承诺书和保单（承诺书列出的例外就是保单不保的事项，应当与合同允许的负担逐项核对，见 I.7）；卖方既有按揭的清偿和解除文件；卖方关于产权的宣誓书；随房屋一并出售的动产的 bill of sale；出租物业的租约转让和押金移交（见 C.13、C.16）。\n(3) 审阅的要点：买方接受契据之后，合同中关于产权的约定并入契据而消灭，所以产权瑕疵必须在交割前提出；希望交割后继续有效的承诺要写明 survive closing 或者写进契据；契据列明的例外超出合同允许范围的，买方可以拒绝接受；土地描述有误的，交割后只能由授予人补签更正契据或者请求法院更正（reformation）；核对签署人的权限（见 I.1 新增小节）；登记的先后关系到产权链和顺位，通常先登记卖方按揭的解除文件和契据，再登记买方的按揭（见 I.4、J.3）。\n(4) 谁可以起草：为他人起草契据、按揭等移转土地权益的文书属于法律执业。多数州允许持照经纪人在自己经手的交易中填写标准格式买卖合同的空白栏，但不得起草契据等交割文件，也不得提供法律意见（Chicago Bar Ass'n v. Quinlan & Tyson, Inc., Ill. 1966）；产权公司和托管公司能做到哪一步，各州不一。律师同时代理买卖双方，或者同时代理买方和贷款人的，属于并存的利益冲突，须取得各方的知情同意并以书面确认（ABA Model Rule 1.7）。\n(5) 交割之后：契据经交付和接受即生效，不以登记为条件；买方应当立即登记，否则可能被后手善意有偿买受人取代（见 I.5）。", "evidence": "在全部 21 个文件中 Grep：closing statement、settlement statement、结算单、交割文件、closing document、proration、交割.*分摊、HUD-1、Closing Disclosure、unauthorized practice、法律执业、律师.*起草、经纪人.*起草、经纪人.*填写、escrow agent、closing agent、利益冲突，均无命中（「双方代理」只在 H-2.md:1234 讲经纪人）。托管只在 I-1.md:606–665 作为附条件交付的方式出现，没有托管人的义务和款项被侵吞时的风险分配。对照 content/outline/property.txt，I 章各节标题中没有交割。", "lens": "mbe"}, {"file": "I-2", "code": "I.8", "topic": "依法律规定移转的一般规则：无遗嘱继承（NCBE 大纲 V.C.1 Transfer by operation of law and by will: in general）", "kind": "thin", "severity": "low", "detail": "I.8 的标题和内容只覆盖遗嘱（遗赠的种类、消灭、失效、反失效法、负担免除、削减）。没有遗嘱时土地怎样移转，全书只在 A.1 说明非限嗣继承地产可以法定继承并举了一例，I.8 多处写「依无遗嘱继承分配」却没有说明其内容。建议在 I.8 开头增加一小节「没有遗嘱时的移转」：\n- 所有人死亡而没有有效遗嘱的，或者遗嘱没有处分到的部分，土地依土地所在州的无遗嘱继承法归继承人（选法见 L.1）。继承人在死亡之时确定，产权在死亡时即移转，但受遗产管理和遗产债务的约束。\n- 份额由成文法规定：通常生存配偶取得全部或一定份额，其余归直系后裔；没有后裔的归父母，再归兄弟姐妹及其后裔（UPC §§ 2-102、2-103）。先死亡的子女由其后裔代位取得，计算方法各州不一（per stirpes、per capita with representation、per capita at each generation，UPC § 2-106）。MBE 题目会给出成文法或者直接写明谁是继承人。\n- 继承人须比被继承人多活 120 小时（UPC § 2-104），与遗嘱中的存活要求（§ 2-702）对应。\n- 数名继承人共同取得的是按份共有（见 B.1）；没有任何继承人的，土地归州（escheat，UPC § 2-105）。\n- 继承人和受遗赠人不是登记法保护的买受人，取得的土地带着被继承人生前设定的一切负担（见 I.6）。\n- 用一句话列出其他依法律规定的移转及所在章节：生存者取得权（B.2）、时效取得（G）、止赎和税收拍卖（J.11）、契据禁反言（I.3）。另可说明：半数以上的州以成文法承认死亡时移转契据（transfer-on-death deed，《统一不动产死亡时移转法》2009 年），生前可以撤销、不需交付，所有人死亡时产权归指定的受益人；这一点现在只出现在 I-1.md:752 的加州提示里，正文说的是普通法不承认。", "evidence": "Grep 全部文件：无遗嘱、intesta、法定继承、escheat、per stirpes、按支、transfer on death。命中 A-1.md:177–225（可法定继承、归州、一例）、B-1.md:341（继承人是按份共有人）、A-2.md:885–912（类别赠与例题中的按支系）、L-1.md:420–475（选法）和 I-2.md:1216、1320、1327 等处的「依无遗嘱继承分配」；I.8 的小节标题（I-2.md:1171–1469）中没有无遗嘱继承。死亡时移转契据只见于 I-1.md:752 的 :::ca 提示。UPC 条号凭记忆给出，补写时请核对。", "lens": "mbe"}, {"file": "I-2", "code": "I.4", "topic": "登记索引出错与姓名不符时的登记通知（NCBE 大纲 V.D.1.b Indexes）", "kind": "thin", "severity": "low", "detail": "I.4 讲了姓名索引、地块索引、检索步骤和四类链外契据，没有讲文件已经送交登记但索引出了问题时，是否仍然产生登记通知。建议在「登记通知的范围」之后加一小段：\n(1) 登记机关漏编或错编索引。传统规则也是多数规则：文件依法送交登记机关即算已登记，索引不是登记簿的组成部分，受让人已经做了法律要求的一切，文件仍然产生登记通知，损失由检索不到它的后手买受人承担，后手只能向登记机关追究。越来越多的州以成文法或判例采相反的规则：没有正确编入索引的文件不在产权链之内，合理的检索查不到它，不产生登记通知（Compiano v. Jones, Iowa 1978；Howard Savings Bank v. Brunson, N.J. Ch. 1990）。题目通常会说明本州的规则；没有说明而事实强调买受人「按标准方法检索而没有发现」的，要点明这一分歧。\n(2) 姓名拼写不符。文件或判决摘要上的姓名拼错，按正确姓名检索查不到的，现代法院一般认为不产生登记通知，不以读音相近（idem sonans）补救（Orr v. Byers, Cal. App. 1988）。\n(3) 概括描述。契据只写「授予人在本县的全部土地」（Mother Hubbard 条款）的，在当事人之间有效（见 I.1 关于描述的要求），但对具体地块的后手买受人不产生登记通知，实际知情的除外（Luthi v. Evans, Kan. 1978）。\n这三点与现有的「不具备登记资格的文件即使被误收也不产生登记通知」并列，都属于文件已存档而未必构成通知的情形。", "evidence": "读 I-2.md 第 187–233 行（登记索引与检索步骤、登记通知的范围）：只有产权链之外和未经公证确认两道筛选。Grep I-1.md、I-2.md：索引.*错、错.*索引、登记官、登记员、漏编、误编、misindex、mis-index、Mother Hubbard、概括描述、idem sonans、拼写，均无命中；I-1.md:223 只把「我在某县的全部土地」列为合格的描述，没有讲它对后手的通知效力。", "lens": "mbe"}, {"file": "I-2", "code": "I.6", "topic": "例题标题用“出卖人”", "kind": "contradiction", "severity": "low", "detail": "I.6 例题标题“受骗签字的出卖人”。正文事实里称“所有人甲……签署并交付了把土地卖给骗子的契据”，I 章其他地方用“卖方”或“授予人”。改为“受骗签字的卖方”，或者与正文一致作“受骗签字的所有人”。I-2 第 635 行中国法对照里的“出卖人”不改。", "evidence": "Grep“出卖人”：I-2 第 834 行（例题标题）和第 635 行（中国法对照）。I-2 其余处用“卖方”4 行、“买方”48 行。例题的结论（诱因欺诈的契据可撤销，撤销前有偿取得且没有通知的后手受保护）与 I.1 关于无效契据和可撤销契据的划分核对一致。", "lens": "consistency"}, {"file": "I-2", "code": "", "topic": "术语与术语表不一致（检查工具发现）", "kind": "contradiction", "severity": "low", "lens": "terms", "detail": "检查工具发现本文件里下列“中文（English）”的中文与术语表或全科其他地方不一致。逐条判断：确实是同一概念的两种译法，就改成术语表的译名；只是句子里碰巧出现在括号前面的别的词，或者有意换一种说法解释这个术语，就不改，写明理由。\n- abatement：全科有几种译法（…减价 / …削减），本文件第 1503 行作“…削减”。请用 Grep 看全科的用法，定一个并在本文件统一；别的文件要改的写进 other_files。"}]}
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
