export const meta = {
  name: 'complete-property-r3a',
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
const units = [{"subject": "property", "subjectName": "不动产法", "name": "E-2", "chapter": "E", "code": "E", "title": "地役权、许可与收益权", "en": "Easements, Licenses, and Profits", "part": 2, "parts": 2, "codes": ["E.3", "E.4", "E.5", "E.6", "E.7", "E.8", "E.9"], "next": "E.10", "overview": false}, {"subject": "property", "subjectName": "不动产法", "name": "H-2", "chapter": "H", "code": "H", "title": "土地买卖", "en": "Land Sale Contracts", "part": 2, "parts": 2, "codes": ["H.6", "H.7", "H.8", "H.9", "H.10", "H.11"], "next": "H.12", "overview": false}, {"subject": "property", "subjectName": "不动产法", "name": "F-1", "chapter": "F", "code": "F", "title": "附着物", "en": "Fixtures", "part": 1, "parts": 1, "codes": ["F.1"], "next": "F.2", "overview": false}, {"subject": "property", "subjectName": "不动产法", "name": "A-1", "chapter": "A", "code": "A", "title": "现有地产与将来权益", "en": "Present Estates and Future Interests", "part": 1, "parts": 2, "codes": ["A.1", "A.2", "A.3", "A.4", "A.4(a)", "A.4(b)", "A.4(c)"], "next": "", "overview": false}]
const GAPS = {"E-2": [{"file": "E-2", "code": "E.10", "topic": "排除权的限制（提纲 VII.C）", "kind": "missing", "severity": "medium", "detail": "提纲 VII.C「排除权的限制」没有讲：不动产法中只有 E.5 一句提到 `42 U.S.C. § 2000a` 限制场馆撤销入场许可，K.1 一句提到 *Cedar Point*；购物中心言论（*PruneYard*）在 [[conlaw:I.1]]、[[conlaw:O.4(b)]]，物理占有征收在 [[conlaw:L.1(a)]]，紧急避险在 [[torts:B.2]]，彼此没有串起来。需要在 E-2 章末新增一节 E.10（建议题为「土地所有权的其他附随权利与排除权的限制 | Other Rights Incident to Ownership and Limits on the Right to Exclude」，与本文件的其余几条合为一节，各作小标题）。本小标题应写入：(1) 原则：排除他人是所有权最基本的内容之一（*Kaiser Aetna v. United States*, 1979），由侵入土地之诉保护，没有实际损害也可以请求名义赔偿乃至惩罚性赔偿（*Jacque v. Steenberg Homes*）。(2) 限制一览，逐项给规则。(a) 所有人自己设定的权利：地役权、收益权、不可撤销的许可、租约（见 [[E]]、[[C]]）；他人依时效取得的权利（见 [[E.1(b)]]、[[G.1]]）。(b) 紧急避险：为避免迫近的严重损害而进入他人土地的不构成侵入，所有人不得驱逐；私人紧急避险须赔偿造成的实际损害（*Ploof v. Putnam*；*Vincent v. Lake Erie Transportation Co.*；见 [[torts:B.2]]）。(c) 土地上其他人的基本利益：所有人不能利用产权把住在其土地上的人与外界隔绝。*State v. Shack*（N.J. 1971）中，农场主不得以侵入为由阻止法律援助律师和卫生工作者进入农场探访住在那里的外来农工。同理，出租人不得禁止承租人的访客进入。(d) 向公众开放的营业场所：普通法上旅店和公共承运人必须接待一切守规矩的顾客，其他营业者传统上可以任意拒绝（少数州如新泽西要求不得无理拒绝，*Uston v. Resorts International Hotel*）。成文法的限制更重要：1964 年《民权法》第二编禁止旅馆、餐馆、加油站、娱乐场所基于种族、肤色、宗教、原国籍拒绝接待（`42 U.S.C. § 2000a`）；《美国残疾人法》第三编禁止基于残障的排斥（`42 U.S.C. § 12182`）；加州《昂鲁民权法》适用于一切营业场所，保护的特征更多（`Cal. Civ. Code § 51`）。住房方面见 [[M.1]]、[[M.2]]。(e) 言论：联邦宪法不赋予公众在私人购物中心发表言论的权利（*Lloyd Corp. v. Tanner*；*Hudgens v. NLRB*），公司镇是例外（*Marsh v. Alabama*）；州可以依州宪法给予更多保护，加州要求大型购物中心的公共区域容许和平的言论和征集签名，这不构成征收（*PruneYard Shopping Center v. Robins*, 1980），但不及于单独店铺门前的区域和不向公众开放的公寓楼（*Ralphs Grocery Co. v. UFCW Local 8*, Cal. 2012；*Golden Gateway Center v. Golden Gateway Tenants Ass'n*, Cal. 2001）。(f) 公共信托与通达水域：潮间带和可航行水域为公众所有，沿岸所有人不得阻断公众依法享有的通道（`Cal. Const. art. X, § 4`）；新泽西州把公共信托扩及为使用海滩所合理必要的干沙地（*Matthews v. Bay Head Improvement Ass'n*, 1984）；公众长期使用私人海滩或道路而所有人不加阻止的，可以成立默示奉献（加州 *Gion v. City of Santa Cruz*, 1970，此后 `Cal. Civ. Code § 1009` 对非沿海土地排除了这一结果）。(g) 政府的进入：执法人员持令状或依其他合法特权进入、合理的卫生安全检查，不构成征收；政府以规章给第三人定期进入的权利，或者要求所有人向公众开放的，是对排除权的物理占有征收，必须补偿（*Cedar Point Nursery v. Hassid*, 2021；*Kaiser Aetna*；*Nollan*），见 [[conlaw:L.1(a)]]。建议配一例：果园主以侵入为由起诉进入工人宿舍提供法律咨询的律师，败诉；同一果园主对擅自进入果园采摘的路人胜诉。", "evidence": "Grep 排除权/right to exclude/State v. Shack/PruneYard/Kaiser Aetna/Jacque/公共信托/public trust/public accommodation，范围 content/property：零结果；相关的只有 E-2:562（§ 2000a 限制场馆撤销许可）和 K-1:353（*Cedar Point* 一句）。conlaw I-1:346–377、O-1:181–212、L-1:357–420 有 *PruneYard*、*Kaiser Aetna*、*Cedar Point*；torts B-1:492 有紧急避险；*State v. Shack* 全书未见。E-2 的节标题（E.3 至 E.9）没有相应内容。", "lens": "scope"}, {"file": "E-2", "code": "E.10", "topic": "上空（提纲 VI.B）", "kind": "missing", "severity": "medium", "detail": "提纲 VI.B「上空」在不动产法中没有讲：E.3 只说明对邻地上空的光线和景观没有自然权利；飞越和悬挑物构成侵入的规则在 [[torts:A.6]]，不动产法没有指引。建议作为新增 E.10 的一个小标题。应写入：(1) 范围。土地包括地表上方和下方的空间（加州见 `Cal. Civ. Code §§ 659、829`）。「上达天宇」的法谚已被 *United States v. Causby*（1946）否定：可航行空域是公共通道，所有人只对紧邻地表、自己能够占用或与土地使用相关的那部分空间（immediate reaches）享有排他的权利。(2) 飞越。航空器进入紧邻地表的空间并实质干扰土地的使用和享用的，构成侵入（`Restatement (Second) of Torts § 159(2)`）；没有进入这一空间而以噪音、震动造成实质而不合理的干扰的，按妨害处理；政府或公营机场的飞行频繁而低空，直接而即时地妨碍土地使用的，构成对飞越地役权的征收，应当补偿（*Causby*：军机在鸡场上空 83 英尺起降；*Griggs v. Allegheny County*, 1962：责任在拥有并经营机场的县政府），所有人以反向征收起诉（见 [[conlaw:L.1]]）。(3) 固定的侵入。越界的屋檐、招牌、电线、吊臂是侵入，可以请求禁令拆除和赔偿；邻地的树枝、树根越界的，所有人可以自行修剪到界线为止，但不得进入邻地，也不得以不合理的方式伤及树木。(4) 上空可以单独成为权利的客体。所有人可以把地表以上某一高度范围的空间单独转让、出租或设定地役权，公寓单元就是一块以空间界定的不动产（见 [[D.5]]），铁路和公路上方的加盖开发同理；未用完的开发容量可以依开发权转让制度移转（见 K 章新增的 K.7）。(5) 消极方面：对越过邻地的光线、空气和景观没有权利，除非有明示的地役权或契约（见 [[E.3]]）。建议配一例：机场跑道延长后，民航班机每天数十次在甲的住宅上空 100 英尺处起降，甲对机场所有人的反向征收请求成立；高空巡航的航班不成立。", "evidence": "Grep 上空/airspace/air space/空域/Causby/air rights/ad coelum/飞越/overflight，范围 content/property：只有 E-1:520、E-2:90（对邻地上空的光线没有权利）。规则在 torts/A-2.md:231–267（A.6：紧邻地表的空间、*Causby*、§ 159），不动产法没有任何指引。", "lens": "scope"}, {"file": "E-2", "code": "E.10", "topic": "地表以下的侵入（提纲 VI.E）", "kind": "missing", "severity": "medium", "detail": "提纲 VI.E「地表以下的侵入」在不动产法中只有零散的几点（E.8 地下支撑、E.9 地下水、G.1 溶洞例题、G.2 已分离的矿产权），没有说明地下归谁所有、什么构成地下侵入、油气如何归属；锚杆、隧道构成侵入的规则在 [[torts:A.6]]。建议作为新增 E.10 的一个小标题。应写入：(1) 所有权。地表所有人同时拥有地表以下的土地和其中的固体矿产；地下部分可以通过转让或保留与地表分离，成为单独的矿产地产。分离之后，矿产权人享有为勘探和开采合理必要而使用地表的默示地役权，同时对地表负地下支撑义务（见 [[E.8]]）；时效取得已分离的矿产须实际开采（见 [[G.2]]）。(2) 地下侵入。未经许可在他人地表之下挖掘、埋设或钻进的，构成侵入，不以妨碍地表的使用为条件：越界的隧道、地基、锚杆；从邻地入口进入、伸到他人地下的洞穴（*Edwards v. Sims*, Ky. 1929：洞穴归其上方的地表所有人，法院可以命令勘测；后续的 *Edwards v. Lee's Administrator*, Ky. 1936 按侵入者所获净利润中与越界部分相应的份额判给所有人）；在自己地上开钻而井底斜入邻地的斜井（slant drilling），须返还采出油气的价值，善意的可以扣除开采成本。地下占有通常不公开，不能据以时效取得（*Marengo Cave Co. v. Ross*，见 [[G.1]]）。(3) 深层地下。与上空相似，有的法院把排他权限于所有人能够合理利用的深度：向深层注入废液，没有实际妨碍所有人对地下的合理、可预见的利用的，不成立侵入（*Chance v. BP Chemicals, Inc.*, Ohio 1996）。(4) 油气。油气会流动，适用捕获规则（rule of capture）：在自己土地上合法钻井采出的油气归采出人，即使其中一部分是从邻地之下流过来的，邻人的对策是自己钻井。限制有三：不得斜钻入邻地；不得因过失或浪费毁损共同的油气层（*Elliff v. Texon Drilling Co.*, Tex. 1948）；受井距、限产和强制联营等保护性立法约束，各所有人对共同油气层有取得公平份额的相关权利。水力压裂的裂缝延伸到邻地之下、使邻地的油气流入自己的井的，得克萨斯州认为捕获规则排除了就流失油气的赔偿请求（*Coastal Oil & Gas Corp. v. Garza Energy Trust*, Tex. 2008），这一点各州不一。加州把油气权看作在自己土地上钻采的排他权利，性质接近收益权（见 [[E.6]]）。(5) 地下水见 [[E.9]]。建议配一例：甲的井口在自己地上，井身斜入乙地之下采油，成立侵入并须返还；甲的直井把乙地之下的油吸过来，不成立。", "evidence": "Grep 地下/subsurface/矿产/洞穴/cave/石油/rule of capture/捕获规则，范围 content/property：E-2:953 以下（E.8 地下支撑）、E-2:1220 以下（E.9 地下水）、E-2:677–707（收益权定义中提到石油）、G-1:170–173（溶洞例题）、G-1:753–772（已分离的矿产权）；没有地下所有权、地下侵入和油气归属的规则。torts/A-2.md:243–260 有锚杆例题。", "lens": "scope"}, {"file": "E-2", "code": "E.10", "topic": "环境（提纲 VI.D）", "kind": "missing", "severity": "low", "detail": "提纲 VI.D「环境」在不动产法中没有对应的内容（只有 E.3 一句提到保育地役权，E.9 讲水权，K.1 讲 *Lucas* 的背景原则）。建议在新增的 E.10 中用一个小标题作概括，并指向他处的详述。应写入：(1) 所有人免受污染的权利：邻地排放的烟尘、废水、噪音、恶臭造成实质而不合理干扰的，构成私人妨害；有形的污染物沉降或渗入土地的，可以构成侵入；从事异常危险活动造成污染的，负严格责任（见 [[torts:H.6]]、[[torts:A.6]]、[[torts:I.2]]）；沿岸所有人对水质的权利见 [[E.9]]。救济上，污染企业的社会效用高时，法院可以判给永久性损害赔偿而不发禁令（*Boomer v. Atlantic Cement Co.*）。(2) 所有人因所有权而承担的环境责任：《综合环境反应、赔偿和责任法》（CERCLA，`42 U.S.C. § 9607(a)`）使受污染场地现在的所有人和经营者、处置有害物质当时的所有人和经营者、安排处置的人和运输人，对清理费用负严格的、原则上连带的并且溯及既往的责任。买受人的抗辩：取得之前作了「一切适当的调查」而不知道也没有理由知道污染的无辜所有人（`§ 9601(35)`）；明知有污染但作了调查、取得后采取合理措施并配合清理的善意预期买受人（`§§ 9601(40)、9607(r)`）；只为保护担保权益而持有产权、不参与经营管理的贷款人不算所有人（`§ 9601(20)`，与 [[J]] 章衔接）。污染本身不是产权瑕疵，不影响产权的适销性，但卖方负披露义务（见 [[H.10]]）。(3) 公共信托（public trust）：可航行水域及其水下土地、潮间带由州为公众持有，私人取得的权利受公共通行、捕鱼、游憩和生态保护用途的约束（*Illinois Central R.R. v. Illinois*, 1892；加州 *Marks v. Whitney*, 1971；*National Audubon Society v. Superior Court*, 1983 把它适用于取水权）。(4) 环境规制对用途的限制（湿地、海岸带、环境影响评价）及其与征收的界限，见 K 章新增的 K.7 和 [[conlaw:L.1(a)]]。(5) 保育地役权见 [[E.3]]；加州见 `Cal. Civ. Code § 815` 以下。", "evidence": "Grep 环境/CERCLA/污染/公共信托/public trust/保育，范围 content/property：只有 E-2:55（保育地役权一句）、K-1:166（公共福利包括维持居住环境）、K-1:350（*Lucas* 背景原则）。", "lens": "scope"}, {"file": "E-2", "code": "E.10", "topic": "与土地权利有关的普通法救济和衡平救济（提纲 VI.F）", "kind": "thin", "severity": "low", "detail": "提纲 VI.F 没有集中的表述：收回占有之诉只在 A.6 有一句定义，确权之诉只在 G.1、H.3 各一句，侵入和妨害的赔偿与禁令在 [[torts:A.6]]、[[torts:A.10]]、[[torts:H.6]]，毁损的救济在 [[A.5]]。建议在新增的 E.10 末尾设「救济一览」小标题，列一张表，并补齐不动产法中缺的内容。应写入：(1) 收回占有之诉（ejectment）：原告须证明自己对土地有现时的占有权（产权，或者优于被告的在先占有），被告无权而占有；原告凭自己权利的强弱胜诉，不能只靠指出被告权利的瑕疵。判决内容是返还占有，并赔偿被告不法占有期间土地的合理租金价值（mesne profits）和对土地造成的损害；善意占有人作了改良的，部分州允许抵扣或补偿（见 [[F.1]]；加州另有 `Cal. Code Civ. Proc. § 871.1` 以下的善意改良人程序）。时效期间即时效取得的期间（见 [[A.6]]、[[G.1]]）。出租人对承租人另有简易的非法占有之诉（见 [[C.3]]）。(2) 确权之诉（quiet title）与宣告判决：对土地主张权益的人可以把一切相反的主张者列为被告，请求法院确认产权归属，用于时效取得完成之后（[[G.1]]）、清除登记簿上的瑕疵（[[H.3]]）、确认地役权或契约是否存在；加州见 `Cal. Code Civ. Proc. § 760.010` 以下。(3) 损害赔偿的计算：侵入土地没有实际损害的可获名义赔偿；永久性损害按土地市价的减损计算，可以修复的损害按合理的修复费用加修复期间的使用损失计算，修复费用明显超过市价减损的，通常以减损为限，所有人有个人理由需要修复的除外（`Restatement (Second) of Torts § 929`）；恶意侵入可判惩罚性赔偿（*Jacque v. Steenberg Homes*）；盗伐林木等行为多有加倍赔偿的成文法（加州 `Cal. Civ. Code § 3346`）。持续性的侵入或妨害可以就各期间的损害分次起诉，永久性的只能一次请求全部损害，时效自其形成时起算。(4) 禁令：土地具有独特性，持续或反复的侵入、违反限制性契约，金钱赔偿不足以救济的，可以请求禁令（契约的衡平抗辩见 [[D.4]]）。越界建筑原则上责令拆除；但越界出于善意、对原告的损害轻微而拆除代价极不相称的，法院可以依相对困难原则拒绝禁令，改判赔偿，实际上给被告一项衡平地役权；明知越界而建的不适用。妨害案件同样可以以赔偿代替禁令（*Boomer*），或者附条件地发出禁令（*Spur Industries v. Del E. Webb*）。(5) 其他衡平救济的指引：特定履行（[[H.7]]）、分割（[[B.6]]）、毁损的禁令与账目（[[A.5]]）、买卖双方的衡平留置权（[[H.8]]、[[J.3]]）、推定信托（新增的 A.13）。", "evidence": "Grep ejectment/收回占有之诉/确权之诉/quiet title/mesne/中间收益/相对困难/越界，范围 content/property：A-2:359（收回占有之诉一句定义）、G-1:433 和 H-1:534（确权之诉各一句）、H-1:634–640（越界对适销性的影响）、F-1:427（善意改良人）；没有 mesne profits、赔偿计算和相对困难原则。侵权法 torts/A-2.md:351–355、A-2.md:1223 和 H-3.md 有侵入、妨害的救济。", "lens": "scope"}, {"file": "E-2", "code": "E.10", "topic": "妨害与侵入土地（提纲 VII.A.1、VII.A.2、VII.B）：不动产法中只有指向侵权法的引用", "kind": "thin", "severity": "low", "detail": "提纲 VII.A（私人妨害、公共妨害）和 VII.B（侵入土地）的完整规则在 [[torts:H.6]]、[[torts:H.6(a)]]、[[torts:H.6(b)]] 和 [[torts:A.6]]，讲得完整；不动产法各章只在具体问题上引用（E.3 泄愤围墙、K.2 分区与妨害、K.5 不符用途、E.5 许可、G.1 时效取得），没有一处告诉读者这两项属于不动产法的考试范围、规则在哪里。不需要重写，建议在新增的 E.10 中各用一小段给出可以直接答题的规则表述并指向侵权法。应写入：(1) 私人妨害：对他人使用和享用土地的实质而且不合理的干扰，不要求有形物进入；干扰须出于故意，或者出于过失、鲁莽或异常危险活动；实质性按社区中通常的人的感受判断，合理性权衡损害的严重程度与行为的效用；原告须对土地有占有性的权益。与不动产法有关的几点：用途符合分区条例只是合理性的证据，不当然免责（见 [[K.2]]）；原告后来才迁入（coming to the nuisance）不是完全的抗辩；遮挡光线一般不构成妨害，泄愤围墙除外（见 [[E.3]]）；救济是赔偿、禁令或二者的折中。(2) 公共妨害：对公众共有权利的不合理干扰，由政府起诉制止；私人只有受到种类不同的特殊损害才能起诉；既存的不符用途构成公共妨害的不受保护（见 [[K.5]]）。(3) 侵入土地：有意使人或物进入他人占有的土地，或者在许可终止后滞留；只要求有进入的故意，误认土地归属不是抗辩；不要求损害，可获名义赔偿；越界建筑是持续侵入。与不动产法的连接点：许可使进入合法，撤销后滞留即为侵入（见 [[E.5]]）；超出地役权范围的使用是侵入（见 [[E.2]]）；时效取得期间届满前占有人是侵入者（见 [[G.1]]）；逾期占有的承租人最初的占有合法，不是侵入者（见 [[C.5]]）。", "evidence": "Grep 妨害/nuisance/trespass/torts:A.6/torts:H.6，范围 content/property：E-2:138–155（泄愤围墙与 *Prah*）、K-1:452、K-1:989、E-2:503、G-1:140、F-1:427 等处只有引用或个别适用，没有规则表述。完整规则在 torts/H-3.md（H.6、H.6(a)、H.6(b)，含特殊损害、公共权利）和 torts/A-2.md:161–378（A.6）。", "lens": "scope"}, {"file": "E-2", "code": "E.9", "topic": "first in time, first in right 译作“先取得者优先”，术语表和 I、J 章作“先到先得”", "kind": "wrong", "severity": "low", "detail": "E.9“先占原则”四个特点的第一项写“先取得者优先（first in time, first in right），不论其土地是否临水”。同一句英文在术语表中是“先到先得”，I 章导语、I.5、J.6 都写“**先到先得**（first in time, first in right）”。改为“先到先得（first in time, first in right）：先把水用于有益用途的人优先，不论其土地是否临水。后来者只能在先占人取足之后用剩余的水。”", "evidence": "Grep“first in time|先到先得|先取得者优先”：E-2 第 1195 行；I-1 第 62 行、I-2 第 362 行、J-1 第 1049 行。术语表第 164 行“First in Time, First in Right 先到先得”。", "lens": "consistency"}, {"file": "E-2", "code": "", "topic": "术语与术语表不一致（检查工具发现）", "kind": "contradiction", "severity": "low", "lens": "terms", "detail": "检查工具发现本文件里下列“中文（English）”的中文与术语表或全科其他地方不一致。逐条判断：确实是同一概念的两种译法，就改成术语表的译名；只是句子里碰巧出现在括号前面的别的词，或者有意换一种说法解释这个术语，就不改，写明理由。\n- merger：全科有几种译法（…合并 / …混同），本文件第 387 行作“…混同”。请用 Grep 看全科的用法，定一个并在本文件统一；别的文件要改的写进 other_files。"}], "A-1": [{"file": "A-1", "code": "A.2", "topic": "specific performance 译作“强制实际履行”，与术语表和其他各章的“特定履行”不一致", "kind": "wrong", "severity": "low", "detail": "A.2 例题“十五年内不得转让”事实段末句写“丙查到这一条款后拒绝交割，乙起诉请求强制实际履行”。应改为“乙起诉请求特定履行”。Specific Performance 在术语表中的译名是“特定履行”；H.7 的节标题是“特定履行 | Specific Performance”；H 章导语定义为“**特定履行**（specific performance），也就是由法院判令违约方实际履行”。“强制实际履行”在全科各章文件中只此一处。附带说明：章节编号总表 outline/property.txt 里 H.7 的标题仍写“强制实际履行”，与术语表和 H-2 现行标题不一致，宜一并改为“特定履行”。", "evidence": "Grep“强制实际履行|实际履行”：章文件中只有 A-1 第 320 行（A-1 仍在被编辑，06:34 UTC 再次确认该句仍在）。Grep“特定履行”：H-1 36 行、H-2 39 行、J-1 1 行、J-2 1 行、L-1 1 行、N-1 3 行。术语表第 373 行“Specific Performance 特定履行”。", "lens": "consistency"}], "F-1": [{"file": "F-1", "code": "F.1", "topic": "seller 在 F 章一律译作“出卖人”，H、I、J、L 各章译作“卖方”", "kind": "contradiction", "severity": "low", "detail": "F-1 全文把 seller 译作“出卖人”，共 14 行，没有出现“卖方”：章导语图示（第 34 行）和第 49 行；F.1 第 121、192、203、219 行，小标题“#### 出卖人与买受人 | Seller and Buyer”（第 217 行），图示“仍归出卖人”（第 236 行）、“设备出卖人与按揭权人的顺位”（第 479 行），第 439、451、474 行，易错点第 604、616 行。H、I、J、L 各章把同一个词译作“卖方”（H-1 150 行、H-2 195 行、I-1 39 行、J-1 49 行、J-2 28 行、J-3 9 行、L-1 6 行）；H 章导语把当事人定义为“卖方（vendor）和买方（vendee，也称 purchaser）”；H.10 的现行标题是“卖方的披露义务与“as is”条款”；术语表的“卖方衡平留置权”“卖方购置款按揭”也用“卖方”。“出卖人”在其他各章基本只用于中国法对照（《民法典》的用语）。建议 F-1 统一改为“卖方”：土地买卖的一方（第 34、49、121、192、203、217、219、236、604 行），小标题改为“卖方与买方 | Seller and Buyer”；设备的卖主（第 49 行后半句、第 439、451、474、479、616 行）改为“设备的卖方”。与之成对的“买受人”是术语表对 purchaser 的译名，可以保留，也可以随小标题改为“买方”。附带说明：章节编号总表 outline/property.txt 中 H.10 的标题仍写“出卖人的披露义务”，与 H-2 现行标题不一致，统一时请一并处理。", "evidence": "Grep“出卖人”并按所在提示框分类：提示框之外的用法为 F-1 14 行、E-1 3 行、J-1 2 行、I-1 2 行、C-2 1 行、G-1 1 行、I-2 1 行；其余（H-1 第 74、76、431、1214 行，H-2 第 437、1045、1047 行，I-1 第 157 行，I-2 第 635 行，J-2 第 404 行，M-1 第 105 行）都在中国法对照里。Grep“卖方”各文件计数如上。术语表没有单列 Seller。", "lens": "consistency"}, {"file": "F-1", "code": "", "topic": "术语与术语表不一致（检查工具发现）", "kind": "contradiction", "severity": "low", "lens": "terms", "detail": "检查工具发现本文件里下列“中文（English）”的中文与术语表或全科其他地方不一致。逐条判断：确实是同一概念的两种译法，就改成术语表的译名；只是句子里碰巧出现在括号前面的别的词，或者有意换一种说法解释这个术语，就不改，写明理由。\n- severance：全科有几种译法（…切断 / …分离 / …从土地上分离），本文件第 111 行作“…着物从土地上分离”。请用 Grep 看全科的用法，定一个并在本文件统一；别的文件要改的写进 other_files。\n- improvement：全科有几种译法（…改良 / …上建造改良物），本文件第 507 行作“…土地上建造改良物”。请用 Grep 看全科的用法，定一个并在本文件统一；别的文件要改的写进 other_files。"}], "H-2": [{"file": "H-2", "code": "H.9", "topic": "grantor 在表格中译作“出让人”", "kind": "wrong", "severity": "low", "detail": "H.9 表“三种容易混淆的担保”的“义务人”一行，“契据中的产权担保”一栏写“出让人”。改为“授予人”。术语表 Grantor＝授予人；I.2 和 I.2(a) 讲产权担保时一律称“授予人”；同表“受保护的人”一行对应写的是“受让人”。", "evidence": "H-2 第 799 行：“| 义务人 | 建造人、开发商 | 出租人 | 出让人 |”。Grep“出让人”全科仅两处（另一处 C-2 第 1373 行）。表中其余各栏与 C.6（居住适宜默示担保只适用于住宅租赁）和 I.2(a)（未来担保随土地移转、赔偿以价款为限）核对一致。", "lens": "consistency"}, {"file": "H-2", "code": "H.8", "topic": "同一判例两种写法：Freedman v. Rector 与 Freedman v. The Rector", "kind": "contradiction", "severity": "low", "detail": "H.8 加州提示框“没有有效条款的情形”一项引作“（*Freedman v. Rector*）”，没有年份；J.8 的加州提示框（J-2 约第 398 行）引同一判例作“（*Freedman v. The Rector*，1951）”。两处讲的是同一条规则：即使故意违约，买方也可以取回已付款中超过卖方实际损失的部分。这是加州最高法院 1951 年的同一判决（37 Cal. 2d 16），案名应当全书统一。建议 H.8 改为“（*Freedman v. The Rector*，1951）”，与 J.8 一致。", "evidence": "用脚本提取全科斜体案名 164 个，按首个当事人归并比对，拼写不同而指同一判例的只有这一组：H-2 第 677 行、J-2 第 398 行。其余在两章以上引用的判例（Shelley v. Kraemer：A.2、D.4；Wellenkamp v. Bank of America：A.2、J.10；Tyler v. Hennepin County：J.4、J.11；City of Edmonds v. Oxford House：K.1、M.1；Inclusive Communities：K.1、M.1）说法和年份一致。", "lens": "consistency"}, {"file": "H-2", "code": "", "topic": "术语与术语表不一致（检查工具发现）", "kind": "contradiction", "severity": "low", "lens": "terms", "detail": "检查工具发现本文件里下列“中文（English）”的中文与术语表或全科其他地方不一致。逐条判断：确实是同一概念的两种译法，就改成术语表的译名；只是句子里碰巧出现在括号前面的别的词，或者有意换一种说法解释这个术语，就不改，写明理由。\n- abatement：全科有几种译法（…减价 / …削减），本文件第 373 行作“…减价”。请用 Grep 看全科的用法，定一个并在本文件统一；别的文件要改的写进 other_files。\n- tender：全科有几种译法（…提出履行 / …足额提出清偿），本文件第 85 行作“…提出履行”。请用 Grep 看全科的用法，定一个并在本文件统一；别的文件要改的写进 other_files。"}]}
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
