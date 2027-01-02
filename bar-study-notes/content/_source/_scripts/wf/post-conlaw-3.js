export const meta = {
  name: 'review-conlaw-3',
  description: 'Review, fix, verify and finalize rewritten units of the bar notes (conlaw, group 3)',
  phases: [
    { title: 'Review', detail: 'law accuracy and coverage/style reviewers per unit' },
    { title: 'Fix', detail: 'one editor per unit applies verified findings' },
    { title: 'Verify', detail: 'second law check against sources and drill points, plus a copy-editing read' },
    { title: 'Finalize', detail: 'apply second-round findings where any remain' },
  ],
}

const ROOT = '/home/user/mbe/bar-study-notes'
const units = [{"subject": "conlaw", "subjectName": "宪法", "name": "C-1", "chapter": "C", "code": "C", "title": "国会的权力", "en": "Congressional Powers", "part": 1, "parts": 1, "codes": ["C.1", "C.2", "C.3", "C.4", "C.5", "C.6"], "continues": "", "oldChars": 11158, "drillChars": 11331}, {"subject": "conlaw", "subjectName": "宪法", "name": "F-1", "chapter": "F", "code": "F", "title": "政府间豁免", "en": "Intergovernmental Immunities", "part": 1, "parts": 1, "codes": ["F.1", "F.2"], "continues": "", "oldChars": 3976, "drillChars": 7120}, {"subject": "conlaw", "subjectName": "宪法", "name": "H-1", "chapter": "H", "code": "H", "title": "纳入原则", "en": "Incorporation Doctrine", "part": 1, "parts": 1, "codes": ["H.1"], "continues": "", "oldChars": 2349, "drillChars": 2221}, {"subject": "conlaw", "subjectName": "宪法", "name": "K-1", "chapter": "K", "code": "K", "title": "平等保护（第五与第十四修正案）", "en": "Equal Protection (Fifth and Fourteenth Amendments)", "part": 1, "parts": 1, "codes": ["K.1", "K.2", "K.3"], "continues": "", "oldChars": 9347, "drillChars": 15841}, {"subject": "conlaw", "subjectName": "宪法", "name": "N-1", "chapter": "N", "code": "N", "title": "宗教自由（第一修正案）", "en": "Freedom of Religion (First Amendment)", "part": 1, "parts": 1, "codes": ["N.1", "N.2"], "continues": "", "oldChars": 5325, "drillChars": 6979}, {"subject": "conlaw", "subjectName": "宪法", "name": "O-3", "chapter": "O", "code": "O", "title": "言论自由（第一修正案）", "en": "Freedom of Speech (First Amendment)", "part": 3, "parts": 3, "codes": ["O.13", "O.14", "O.14(a)", "O.15"], "continues": "", "oldChars": 4183, "drillChars": 3699}]
const WRITES = {"conlaw/C-1": {"chars": 28677, "diagrams": 20, "examples": 33, "check_passed": true, "corrections": ["旧 C.2 例2 把“禁止州雇主一切年龄差别待遇”的联邦法笼统写成“依第十四修正案违宪”。已改为：它只是不能作为第 5 款立法成立（Kimel），作为商业规制仍然约束州雇主（EEOC v. Wyoming），联邦政府可以起诉州，雇员可以对州官员请求禁令，只是个人不能向州请求金钱赔偿。", "旧 C.4 例2 和练习解析称 NFIB 划了“10% 红线”、做题“先找百分比”。已改为：判例没有统一的百分比界线，10% 和 0.5% 只是两案的事实，百分比只是因素之一。Dole 的数字也写准了：扣减 5% 的公路拨款，不到州预算的 0.5%（旧稿写“不到 1%”）。", "练习解析称“普遍适用、不专门针对出口的联邦税不违反出口条款”。按 United States v. IBM 和 U.S. Shoe 改正：普遍适用的税适用于出口途中的货物和出口货运保险等密切相关的服务时同样无效；不受禁止的只有货物进入出口过程之前的普遍税、对出口商净所得的所得税和真正的使用费。", "练习的对照表把第十三、十五修正案的执行条款“可以”废除州主权豁免写成定论。已改为：最高法院直接判定的只有第十四修正案第 5 款，另外两条只是通说的推论。", "旧 C.2 表把第十三修正案写成“仅限种族歧视”“唯一例外”。已分开两款：第 1 款禁止奴隶制和强迫劳役，保护所有人并直接约束私人；只有“标记与残余”这一支限于种族（保护一切种族，白人也可依 § 1981 起诉），而且必须有国会立法，没有立法时私人歧视本身不违反修正案。", "旧 C.3 把直接税写成“人头税、对不动产本身课征的税”，并称“四大限制”。已改为：直接税包括人头税和对不动产或动产所有权本身课征的税；结构改为三项限制（统一、分摊、出口）加第十六修正案的例外。", "练习解析称“专属性列举权力永远优先于商业条款”。已改为：专门条款是更直接的依据，商业条款未必不能支持；并写明国会对法院程序的权力只及于联邦法院，不及于州法院。", "术语和标签：“合理基础”统一为合理依据审查；旧稿把一致性与相称性简称为 narrowly tailored，已说明这只是借用的说法，不是严格审查；练习中宪法第四条四个条款的标签错位，已按条文重排成表。"], "additions": ["章首：权力依据总图、两步分析流程图、常见联邦立法与最直接依据的对照表、国会享有近似治安权的几个领域、序言不授予权力（Jacobson）、与中国法的对照（《宪法》第 58 条）。", "C.1 商业条款：Raich 的合理依据表述和综合规制方案规则；对外商业与印第安部落商业（Haaland v. Brackeen）；以物品曾跨州流动为要件的立法（18 U.S.C. § 922(g)、Scarborough）和 Lopez 之后 § 922(q) 的修改；Wickard、Darby、Perez、Heart of Atlanta、McClung、Champion v. Ames；国会的立法动机不受审查；NFIB 对必要且适当条款的认定；Garcia、Seminole Tribe 等外部限制；国会可以授权各州采取本来违反休眠商业条款的措施。", "C.2 内战修正案：Jones、Runyon、Griffin、McDonald 与 42 U.S.C. §§ 1981、1982、1985(3)；Kozminski 对强迫劳役的定义；Boerne 框架的三个判断方面，以及 Georgia、Kimel、Garrett、Hibbs、Coleman、Lane、Florida Prepaid、Allen 的结果对照图；RFRA 对联邦政府仍然有效；废除豁免须有清楚无误的表述（Fitzpatrick）；第 3 款可由两院各三分之二解除；第十五修正案的判例（South Carolina v. Katzenbach、City of Rome、Shelby County）和初选属于州行为；反歧视立法权力依据的矩阵表。", "C.3 征税权：联邦税的效力标准；Sonzinsky、Kahriger、Marchetti；Bailey 案中罚款的三个特征，以及罚款仍可依其他列举权力成立；Ptasynski；直接税的范围和分摊方法；出口条款的范围（IBM、U.S. Shoe、使用费、出口前的普遍税、净所得税）和各州受的进出口条款；对新闻界课税（Minneapolis Star、Arkansas Writers' Project）；关税权属于国会（Learning Resources, Inc. v. Trump，2026 年）；Complete Auto 四项要件只用于州税。", "C.4 开支权：Butler；Pennhurst 的明确性要求及其判断角度；违反条件的后果和私人诉权（Gonzaga、Talevski、2025 年的 Medina）；Lawrence County；NFIB 的两层理由和救济方式；以放弃主权豁免为拨款条件；纳税人起诉资格（Frothingham、Flast、Hein）；总统扣留拨款；授权与非联邦人员参与评审；拨款条件告知时点的时间线图。", "C.5 其他列举权力：各项权力与条文的对照表（含国会选举条款）；Mathews v. Diaz、Afroyim；破产法的地理统一与自动中止（11 U.S.C. § 362）；Lamont、Alvarez、Central Hudson；Eldred；联邦飞地；Kleppe、Camfield；宪法第四条四个条款的对照表；McCulloch、Comstock；必要且适当条款可用于执行其他部门的权力和条约；Watkins；该条款的界限对照图。", "C.6 战争与国防权：海军拨款不受两年期限限制；征兵不属于强迫劳役；Yakus、Bowles v. Willingham、Woods、Torres；Bolling 与反向纳入；Korematsu 已被否定；Solorio、Toth、Reid、Quirin、Milligan 对军事法庭管辖的划分；中止条款与 Boumediene；Hamdan、Prize Cases；《战争权力决议》的 48 小时、60 天、30 天。"], "unverified": ["第十三、十五修正案的执行条款能否废除州主权豁免：最高法院没有直接判决，正文写的是“一般认为”。", "军事法庭可以审判“敌国平民”：沿用旧笔记和通行提纲的说法，只查到 Madsen v. Kinsella（占领区的军事法庭）作为旁证。", "“下级法院维持了修改后的 18 U.S.C. § 922(q)”：LII 上没有上诉法院的判决，凭记忆写。", "Rostker v. Goldberg 在女性可以担任作战职务之后“没有被推翻”：LII 上无法核对近年的情况。", "Louisiana v. Callais（《投票权法》第 2 条）：LII 上只有 2025 年 6 月 27 日的重新辩论令，最终结果不明。它可能影响“国会可以禁止只有歧视效果的投票做法”这一点，正文已写成“也曾认可”（City of Rome），实体规则指向 K.3。", "2026 年有无涉及出生公民权的新判决未能核对；正文只复述第十四修正案的文字和 Afroyim v. Rusk。", "联邦税的效力标准（与筹集收入有合理联系，或者国会有权规制被课税的活动）用的是备考资料的通行表述，不是某一判例的原话。", "中国法对照中的《宪法》第 58 条和“地方性法规不得同宪法、法律、行政法规相抵触”凭记忆引用，未核对原文。", "译名：本章用《投票权法》（与大纲 K.3 一致），F-1.md 用《选举权法》，需要全书统一。", "与其他章的重叠：“总统扣下拨款”例题、《战争权力决议》的期限与 D-1.md 重叠（本章已删去重复的时间线图，改为一句话并指向 D.2）；第 5 款判例与 A-1.md 的列表重叠（本章指向 A.1）。", "检查工具在改写期间新增了 --english 选项，而 content/ENGLISH.md 还不存在。本章按任务指定的命令检查通过，没有错误和提示；加上 --english 会报 42 处，都是缺少小标题英文名和规则框以外的英文规则句，留待全书补英文时处理。", "本章不涉及加州法条，没有写 :::ca。"]}, "conlaw/F-1": {"chars": 17198, "diagrams": 8, "examples": 21, "check_passed": true, "corrections": ["F.2 联邦豁免的理由：旧笔记写成“州选民不对联邦负责”，把代表关系说反了。改为 McCulloch v. Maryland 的原意：州议会只对本州选民负责，州对联邦征税时负担落在全国人民身上，而全国人民在该州议会里没有代表。", "F.1 州对联邦税的豁免（旧“应试口径”）：旧笔记称征税领域“现代主要看是否歧视州”，刷题要点又把“歧视”和“州独有的征税对象”混成一条（“对州议会大楼、州税收征收歧视性税负”）。改为：New York v. United States (1946) 没有多数意见，Frankfurter 的意见看税源是否为州所独有（州议会大厦、州的税收），另四位大法官看不歧视的税是否不当干扰州的基本政府职能；两种表述并存，在商业经营上结论相同；“是否歧视州”与“征税对象是否为州独有”是两个独立的判断点。", "F.2 三项例外中的第三项：旧笔记把“实质妨碍关联方履行联邦职能”当作与“歧视”并列的独立豁免规则。保留这一表述，但写明现代判例（North Dakota v. United States；United States v. Washington (2022)）中政府间豁免只问“是否直接规制联邦”和“是否歧视联邦或与联邦往来的人”，妨碍联邦职能的情形通常按与联邦法律冲突（优先适用）处理，以 Leslie Miller v. Arkansas 为例。", "联邦办公楼锅炉例题：旧写法容易使人以为现实中联邦设施不受州大气排放标准约束。例题改为明确“假定国会未同意”，并补充国会已在 42 U.S.C. § 7418 中要求联邦设施像非政府主体一样遵守州和地方的大气污染防治要求（含许可和处罚）。", "刷题要点把“航空机票税”系于 South Carolina v. Baker，该案没有这一内容。改为 Massachusetts v. United States (1978) 的民用航空器年度登记税（按使用费维持）；Baker 按其实际内容写入：要求州债券记名不是征用，州债券利息并非当然免征联邦所得税。", "刷题要点把 Kern-Limerick v. Scurlock 的免税理由概括为“美国是唯一买方、以美国信用承担价款、所有权直接归美国”。按 United States v. New Mexico 修正：所有权归联邦、资金来自联邦单独都不足以免税，起决定作用的是订单写明买方是合众国、承包商对卖方不负付款义务、每笔采购须经联邦机构批准。", "刷题要点称国家公园特许经营者一题中最高条款“最强”，并断言州占用税“实质妨碍联邦目的”。保留“四项依据中最有力”的结论，但补充：对私人使用联邦财产的权益征收不歧视的税一般有效（United States v. City of Detroit；United States v. County of Fresno），最有力不等于必然胜诉。", "刷题要点称休眠商业条款下把传统公共职能交给公有设施垄断经营“可豁免歧视性审查”。按 United Haulers 改为：这类条例对本州和外州的私人企业同等对待，因此不按歧视州际商业处理，并不是一项豁免。", "旧表格把附条件拨款一律标为“合宪”。新表标为“不构成强制时合宪”，并用 Dole（扣减 5% 公路拨款）与 NFIB v. Sebelius（取消全部既有医疗补助拨款）说明界线。"], "additions": ["章首：两个方向不对称的原因（各州在国会有代表，全国人民在一州议会里没有代表），六步分析顺序，全章总图。", "第十修正案的定位：United States v. Darby 的“自明之理”；New York v. United States (1992) 的“同一问题的两面”；依有效条约制定的联邦法不受第十修正案阻挡（Missouri v. Holland）；国会对哥伦比亚特区和联邦土地的全面立法权。", "传统政府职能标准的来历：National League of Cities v. Usery (1976) 及其被 Garcia (1985) 推翻的理由（原则上站不住、实践中无法操作，州靠联邦政治程序保护）；Gregory v. Ashcroft 的“清楚无误”解释规则（密苏里州法官 70 岁退休）。", "反征用原则的三个判例的事实与理由（New York 的接收所有权条款、Printz 的布雷迪法背景审查、Murphy 的体育博彩）；Murphy 归纳的三点理由（结构性保护自由、政治问责、防止转嫁成本）；不作利益衡量、国会本可自行规制不是理由、州官员同意不能补正、地方政府同样受保护；单纯信息报送义务 Printz 未决定；能排除州法的联邦法必须规制私人行为。", "规制州自身活动的判例：South Carolina v. Baker、Reno v. Condon、Haaland v. Brackeen (2023)，以及 Murphy 的“一视同仁规制州和私人都从事的活动”；只规制州而不规制私人的联邦法是否合宪，Reno 未回答。", "国会的合宪手段：附条件优先适用与合作联邦制（Hodel），州法院适用联邦法及保存案件记录的义务（Testa v. Katt；Brackeen），附条件拨款的要件与 Dole、NFIB 的对比。", "个人可以主张联邦法侵入州保留权力（Bond v. United States (2011)）。", "州对联邦税的豁免：New York v. United States (1946) 的事实和各意见；Helvering v. Gerhardt（州雇员工资可征联邦所得税）；Massachusetts v. United States 的使用费三项条件；South Carolina v. Baker 关于两个方向规则基本相同的表述；判断流程图和州警直升机例题。", "平等主权原则（Shelby County v. Holder）和与中国法的对照两个补充说明。", "F.2 直接征税的对象：联邦工具性实体的定义和美国红十字会（Department of Employment v. United States）、联邦所有的财产、联邦债券（31 U.S.C. § 3124）；联邦机构从事商业经营仍然豁免（Graves）。", "F.2 直接规制的判例：Johnson v. Maryland、Mayo v. United States、Hancock v. Train、Ohio v. Thomas；联邦官员履职行为不受州刑事追究（In re Neagle）及其限度（一般交通规则仍须遵守）。", "国会的同意：须清楚而不含糊；现行法例子 4 U.S.C. § 111、42 U.S.C. § 7418、40 U.S.C. § 3172，以及 40 U.S.C. § 3312 对联邦建筑的有限安排；同意范围以法律文字为限；国会也可以扩大豁免。", "税负的法律归宿：United States v. New Mexico 的事实与标准；独立承包商与联邦采购代理人的区别（Alabama v. King & Boozer 与 Kern-Limerick）；James v. Dravo；成本加成采购的关系图。", "与联邦往来的三类私人（雇员、承包商、联邦财产的承租人和使用人）及 Graves、Detroit、Fresno；歧视的判断标准（两类人之间是否有重大区别，州的政策理由不相关）及 Davis、Dawson v. Steager、Phillips Chemical、United States v. Washington。", "政府间豁免与联邦法优先适用的对照表；州与联邦相互征税规则的对照表。", "依刷题要点新写的例题：校园附近贩毒的州刑法（与 Lopez 对比）、州警车的废旧轮胎、禁止州议会废除禁令、自行规制或由联邦接管、联邦彩票机构的毛收入税、办公楼租金税的两种写法、联邦疗养院食堂的卫生许可、成本加成合同下的古董采购、联邦专用账户付款的承包商、配给雇员私用的公车、国家公园特许经营者的占用税。"], "unverified": ["“与中国法的对照”引用的《中华人民共和国宪法》第三条（中央与地方职权划分）和第一百一十条（地方各级政府服从国务院）无法联网核对原文，条文序号和转述凭记忆写成，需复核。", "United States v. Darby 的判决原文页面未能取得（Cornell 该地址返回的是索引页），“自明之理”一语只通过 Cornell 的宪法注释（Constitution Annotated）核对。", "“州和地方政府不得对联邦所有的土地、建筑物征收财产税”一句未引判例名，只通过 United States v. City of Detroit 中对 Van Brocklin v. Tennessee、United States v. Allegheny County 的引述间接确认，未读这两案原文。", "州对联邦税的豁免中“选择题选项有时仍以‘不当干扰州的基本政府职能’为标准”这一应试提示沿用旧笔记的说法，NCBE 目前的出题口径无法核实。", "依刷题要点片段改写的假设例题（联邦彩票机构、办公楼租金税的两种写法、配给雇员私用的公车、国家公园特许经营者的占用税、联邦专用账户付款的承包商）原题事实不详，事实细节是自拟的；结论依 McCulloch、New Mexico、Graves、Detroit、Fresno 等判例推出。", "“配给雇员私用的公车”例题援引 4 U.S.C. § 111 时，假定雇主配车供私用的福利属于该条所说的薪酬（pay or compensation），条文本身未明说，需复核。", "国家公园特许经营者例题中“最高条款最有力但不必然胜诉”的限定是依 Detroit、Fresno 作出的判断，原题的标准答案理由（以象征性租金条款论证挫败联邦目的）未能见到原文。", "交叉引用指向的章节由其他文件撰写，无法确认其正文确有相应内容：[[D.2]]（Missouri v. Holland，旧笔记 D 章未提此案）、[[C.5]]（国会对哥伦比亚特区和联邦土地的立法权）、[[C.2]]（与 Shelby County 相关的执行权）、[[A.3]]（Testa v. Katt）、[[M.2]]、[[K.1]]。编号均在大纲中存在。", "本单元没有加州法内容，未引用任何加州法条。", "未运行 tools/build.mjs，成稿只经过 tools/check.mjs 检查（通过，无错误无提示）；图表另用项目自带的渲染函数在临时目录试渲染无报错，但未在浏览器中看过实际版式。"]}, "conlaw/H-1": {"chars": 15945, "diagrams": 9, "examples": 19, "check_passed": true, "corrections": ["旧例题“联邦重罪不用大陪审团，违宪”不完整：依 Fed. R. Crim. P. 7(b)，不是死罪的联邦重罪，被告当庭经告知后可以放弃大陪审团起诉，改用检察官起诉书。例题已补上“被告没有放弃并当即异议”，并写明死罪不能放弃。", "刷题要点称一致裁决适用于“州法院重罪定罪”：Ramos 的规则适用于一切严重犯罪（法定最高刑超过 6 个月），不限于重罪，已改正。", "刷题要点称 Thomas 是“唯一”主张经特权或豁免条款纳入的大法官：准确的情况是 McDonald 中只有 Thomas 以该条款为依据，Timbs 中 Gorsuch 也表示该条款也许才是恰当途径，但仍加入了以正当程序条款为依据的法院意见。已按此改写。", "刷题要点里“5 万美元的车、2 千美元最高罚金”是假设数字，不是 Timbs 的事实（越野车约 42,000 美元，最高罚金 10,000 美元）；Timbs 也只解决了条款是否约束各州，没收是否过度发回州法院。正文写真实事实，假设数字只留在例题里，结论写成“有很强的理由主张过度”。", "旧笔记的已纳入清单不全，正文完全没有第二修正案：改为按修正案逐条列全的表，补上第二修正案、新闻、集会、请愿、迅速审判、公开审判、公正陪审团、获知指控、对质、强制证人出庭、过高保释金等。", "刷题要点的第二修正案“四大判例”已过时，补上 2026 年的 United States v. Hemani 和 Wolford v. Lopez；“废弃两步利益权衡测试”容易与现行的文本、历史两步混淆，改写为 Bruen 否定的是手段与目的审查那一步；“别选合理基础”扩展为 Bruen 之后严格审查、中度审查和合理依据审查都不适用。", "旧笔记称联邦按外国人身份分类“仅受合理依据审查”，说得过宽：这种尊重只给国会和总统，联邦机关自行作出的分类不享有（Hampton v. Mow Sun Wong），已加限定。", "旧笔记对比表里“州法院不设陪审团”一类的表述没有区分轻微犯罪：第六修正案只对法定最高刑超过 6 个月的严重犯罪要求陪审团，已在正文、表格和例题中写明。", "旧笔记称第六修正案“陪审团来自犯罪地区”条款“也未判过”：保留并写准确，即最高法院未裁决、下级法院看法不一；第三修正案写明是“尚未纳入”而不是“被拒绝纳入”。", "译名统一：“禁止双重危险”改为“一事不再理”，“过高罚金”改为“过度罚金”，Information 由“起诉书”改为“检察官起诉书”（避免与大陪审团起诉书混淆），“合理基础”改为“合理依据审查”，与术语表一致。"], "additions": ["章首：两类保障约束两级政府的关系图、六步分析顺序（先认定行为主体，再找权利出处，再看是否纳入，最后看州宪法）。", "《权利法案》原本只约束联邦（Barron v. Baltimore 及其事实例题）、第十四修正案的三个条款、Slaughter-House 之后为何由正当程序条款承担纳入，以及 1833 至 2020 年的纳入历程时间线。", "纳入范围的三种主张（基本公正说、全部纳入说、选择性纳入）及 Palko、Adamson、Benton；纳入标准的三点细化：参照美国的制度（Duncan）、判断对象是权利本身而不是某一类适用（Timbs）、与未列举基本权利的标准同源。", "同一标准规则的依据（Malloy；Apodaca 到 Ramos；Wolford 关于地方态度的表述），以及纳入只是下限、州宪法可以提供更多保护（PruneYard、充分且独立的州法依据），附例题。", "按修正案逐条的纳入情况表和代表判例；过高保释金（Schilb 只是假定，McDonald 列为已纳入）；第九、第十修正案不发生纳入问题。", "大陪审团起诉：不名誉罪的含义、Fed. R. Crim. P. 7 的 1 年门槛和放弃规则、Hurtado 的事实和理由、Gerstein（羁押须由法官认定相当理由，起诉决定本身不需要）、Alexander（挑选大陪审员不得有种族歧视）、多数州不要求一切重罪经大陪审团。", "民事陪审：20 美元门槛、Bombolis 的事实（州法院审理联邦法请求也不适用，六分之五裁决）、州可以设小额法庭、少于 12 人和多数裁决、联邦法院审理州法案件照常适用（Simler、Byrd，附例题）、Fed. R. Civ. P. 48 的 6 至 12 人和一致裁决。", "刑事陪审与纳入有关的规则：轻微犯罪例外（Baldwin、Blanton、Lewis）、人数下限 6 人（Williams、Ballew、Fed. R. Crim. P. 23(b)）、6 人陪审团须一致（Burch）、Ramos 不溯及已终审案件（Edwards v. Vannoy）；刑事陪审与民事陪审对比表和三个例题。", "过度罚金条款的两步分析（是否至少部分出于惩罚，Austin；是否显著不成比例，Bajakajian）及流程图、Timbs 的事实；没收与征收的区别（Bennis、Tyler）配图、两个例题和一个易错点。", "第二修正案的完整规则：Heller 的范围与限度、推定合法的规制清单、Caetano、Bruen 的文本与历史传统两步检验和证明责任、Rahimi、2026 年的 Hemani 和 Wolford；六个判决时间线、检验流程图、四个例题和一个易错点。", "反向纳入的细节：Bolling 的事实和理由、Adarand、性别分类的中度审查、Mathews v. Diaz 与 Hampton v. Mow Sun Wong，以及与 Graham v. Richardson 对比的例题。", "不经纳入而适用的保障一览表（第一条第九款和第十款、契约条款、第四条特权与豁免条款、第十四修正案特权或豁免条款、第十三修正案）和宪法依据写法对照表，附论述题的英文写法。", "加州框（Cal. Const. art. I §§ 14, 16, 24：重罪的起诉方式、民事四分之三裁决、州宪法权利的独立性）和与中国法的对照框。", "数量上：图由旧笔记的 0 张增至 9 张，表 4 张，例题由 4 个增至 19 个，易错点 5 个；交叉引用 23 处，已对照 skeleton.json 逐个核对存在。"], "unverified": ["加州宪法条文凭通说写，LII 查不到原文：Cal. Const. art. I § 14（重罪以大陪审团起诉书起诉，或经治安法官预审并裁定羁押后以检察官起诉书起诉）、§ 16（民事案件四分之三陪审员可以作出裁决；刑事有罪裁决须一致）、§ 24（州宪法保障的权利不依赖联邦宪法）。", "United States v. Hemani（No. 24-1234，2026 年 6 月 18 日）和 Wolford v. Lopez（No. 24-1046，2026 年 6 月 25 日）：只依据 LII 上的判决文本写成，判决很新，对判旨和范围的概括以及此后有无新发展需要复核。", "Engblom v. Carey（2d Cir. 1982）认定第三修正案适用于各州：只通过 McDonald v. Chicago 脚注 13 的转述核实，没有读到原判决。", "第六修正案“犯罪发生地的州和司法区”条款是否纳入：LII 的 Constitution Annotated 只说最高法院未裁决、下级法院做法不一，“下级法院的看法不一”这一概括没有逐案核实。", "“多数州并不要求一切重罪都经大陪审团起诉”：依据是 McDonald v. Chicago 脚注 30（2010 年，引用 2004 年的统计），各州现状没有核实。", "与中国法的对照凭记忆写，未核对原文：《宪法》第 5 条的援引、合宪性审查由全国人大及其常委会负责、人民陪审员制度由法律规定而不是宪法权利。", "例题“没收运毒车辆”的结论（车价是最高罚金的 25 倍，被告有很强的理由主张过度）是按 Bajakajian 的标准作的推断，没有直接对应的最高法院判决；Timbs 本身未就是否过度作出认定。"]}, "conlaw/K-1": {"chars": 35458, "diagrams": 22, "examples": 41, "check_passed": true, "corrections": ["旧笔记称“唯一稳定过关的迫切利益是补救自身具体歧视”。已改：最高法院还承认监狱安全等利益（Johnson v. California），2026 年 Louisiana v. Callais 又确认遵守经正确解释的《投票权法》第 2 条可以构成迫切利益。", "练习题材料和旧笔记称依《投票权法》只需证明歧视性结果、与意图无关（Allen v. Milligan）。已按 2026 年 Callais 改写：第 2 条的责任限于全部情况足以有力推断有意歧视的情形，Gingles 框架有三处更新（示范选区图不得使用种族并须满足州的全部划界目标、极化投票分析须控制党派因素、综合判断着眼于当前的有意歧视）；Milligan 未被推翻。", "练习题材料把 Turner v. Safley 归入严格审查。该案是按审查监狱管理措施的宽松标准认定结婚禁令无效的，正文已改。", "练习题材料把 Mathews v. Diaz 的项目写成“联邦医疗补助（Medicare）”。该案涉及的是联邦医疗保险（Medicare）B 部分，条件是取得永久居留并连续居住 5 年。", "旧笔记称 Batson 规则约束“政府一方”。已改为同样约束刑事被告人（Georgia v. McCollum）和民事诉讼中的私人当事人（Edmonson），并说明这是因为借助法院的遴选程序构成州行为。", "旧笔记把歧视目的定义为“正是为了”造成不利。已补正为“至少部分地为了”（作为动机因素之一即可），并补上政府“即使没有该目的也会作出同一决定”的抗辩（Feeney、Arlington Heights）。", "练习题材料称 Moore v. City of East Cleveland 适用严格审查。该案依据是正当程序条款，多数意见没有采用严格审查的公式；正文表格改为“严于合理依据的审查”，并注明依据。", "练习题材料把“州内/州际”迁徙都列为基本权利。最高法院只确认了州际迁徙权，正文只写州际迁徙。", "旧笔记的流动摊贩例题以“连续经营 20 年以上”为豁免条件并当作 Dukes 的事实。判例中的祖父条款是经营满 8 年（获豁免的两名摊贩经营超过 20 年）；例题保留 20 年的假设，正文写明判例的真实数字。", "旧笔记把 Affirmative Action 译为“平权措施”，审查公式中混用“必需/限制最少手段”“须有充分依据”等说法。已按术语表统一为“优惠措施”“精确剪裁”“实质相关”等固定用语。", "删去“作文题几乎每次必考”“考试不必硬背审查标准”之类没有依据的应试说法；Lawrence 一条改为说明判决依据是正当程序、没有说明适用哪一档审查。", "旧笔记对 2026 年路易斯安那州选区案只写了结论（使用种族缺乏迫切利益）。已补上理由：第 2 条并不要求增设第二个黑人选民占多数的选区，因此州没有迫切利益。"], "additions": ["章首：全章结构图、四步分析顺序、确定审查标准的流程图、“营业许可的三种条件”例题、与中国法的对照。", "K.1 条款依据：平等保护、正当程序、第四条特权与豁免、第十四修正案特权或豁免、休眠商业条款、契约条款的约束对象与保护主体对照表（公司和外国人各能援引哪些条款）。", "歧视目的的证明：Arlington Heights 的各项因素和举证责任转移，Feeney、Yick Wo、Gomillion、Hunter v. Underwood、McCleskey 判例表，与《民权法》第七章差别影响规则的区分。", "Batson 异议的三个步骤、Powers v. Ohio（异议方不必与被排除者同种族）、有因回避与无因回避的区别、第六修正案的公平横截面要求（Taylor v. Louisiana）。", "外国人身份：Cabell 的两步检验；Sugarman、Griffiths、Flores de Otero、Bernal、Nyquist、Graham 的分组；联邦行政机关的限制（Hampton v. Mow Sun Wong）；Plyler 的标准；州执行联邦统一规则时的标准未决；与联邦法优先的关系。", "性别：United States v. Virginia、Orr、Morales-Santana、Michael M.、Rostker、Nguyen、Webster 的对照图；怀孕分类（Geduldig、Dobbs）；2026 年 West Virginia v. B.P.J. 和 2025 年 Skrmetti 的具体内容和例题。", "非婚生子女：Trimble、Levy、Cahill、Clark v. Jeter、Lalli。性取向：Romer、Lawrence、Windsor、Obergefell、Bostock、Skrmetti、B.P.J. 的时间线和各自依据。", "合理依据审查的四个特点（Beach Communications、Lee Optical、Railway Express、Murgia）；敌意类判例 Moreno；“一人类别”（Olech、Engquist）；与教育有关的三个判例、合住与集体住所的三个判例对照。", "限制基本权利的分类：结婚的三类规定（Zablocki、Turner、Jobst）、州际迁徙（Shapiro、Memorial Hospital、Zobel、Sosna、Saenz）、诉诸法院（Griffin、Douglas、Boddie、M.L.B.、Kras、Ortwein）、基本权利与非基本权利对照表。", "K.2：Croson 的事实和三项要件、Wygant、Paradise、Milliken、Freeman、Fisher、Parents Involved（含肯尼迪协同意见）、法律上的隔离与事实上的隔离、《民权法》第六章、SFFA 对申请文书和军事院校的说明、Schuette、性别优待和私营雇主；各种理由的比较表；高等教育招生时间线。", "K.3 选民资格与选举规则：保障投票权的宪法条款表；《投票权法》的识字测验禁令和总统选举居住期限规定（52 U.S.C. §§ 10501、10502）；Kramer、Turner v. Fouche、Carrington、Salyer、Ball、Richardson v. Ramirez、Holt、Lassiter、Marston；Anderson-Burdick 标准和流程图；Crawford、Timmons、Bush v. Gore；候选人登上选票的条件（Williams v. Rhodes、Jenness、Anderson、Bullock、Lubin、Clements）。", "K.3 选区：一人一票的数字规则（Wesberry、Karcher、Tennant、10% 推定、Brown v. Thomson、Harris、Mahan、Evenwel、Lucas、Avery）；种族选区划分的直接与间接证据（Shaw、Miller、Bethune-Hill）、Alexander 的替代选区图推断、Abbott v. LULAC；投票稀释的宪法与制定法依据（Mobile、Rogers、Gingles、Milligan、Callais、Brnovich、Shelby County）；选区规则近期变化时间线；Powell v. McCormack。", "加州：Cal. Const. art. I, § 7、Sail'er Inn、In re Marriage Cases、Serrano 的对照表；第 13 号提案的 1% 和 2% 规则；第 209 号提案的三项例外及其与 Schuette 的关系。", "新增例题约二十个，包括联邦与州的同一项限制、陪审员的公民资格、已申请入籍者的助学金、女子田径队的参赛资格、未成年人的激素治疗、婚后终止的残疾子女给付、新居民的福利等待期、申请文书中的个人经历、按种族分配高中名额、候选人的报名费、两种人口偏差、党派动机的抗辩、增设少数族裔占多数的选区。"], "unverified": ["加州判例无法在 LII 读到原文：Sail'er Inn, Inc. v. Kirby (1971) 5 Cal.3d 1 把性别定为可疑分类（案名和引注经 Craig v. Boren 的引用确认，要旨凭通说）；In re Marriage Cases (2008) 43 Cal.4th 757 把性取向定为可疑分类；Serrano v. Priest 认定教育是基本利益、按学区财富分配经费须经严格审查（引注经 Rodriguez 的引用确认，要旨凭通说）；Cal. Const. art. I, § 7 作为州平等保护条款的条文。", "Cal. Const. art. I, § 31（第 209 号提案）的条文措辞和三项例外（性别的真实职业资格、生效时已有的法院命令或同意令、保持联邦项目资格），以及“联邦上诉法院认定其不违反联邦平等保护条款”（第九巡回法院 Coalition for Economic Equity v. Wilson，1997；案名经 Schuette 的引用确认，未读到判决原文）。", "章首“与中国法的对照”中的条文序号和表述未经一手来源核对：《宪法》第 4、32、33、34、48 条；合宪性审查由全国人大及其常委会负责；《就业促进法》《妇女权益保障法》；平等就业权纠纷案由。", "2025 至 2026 年的新判例依据 LII 的判决摘要写成，建议对照正式判决全文复核措辞：Louisiana v. Callais（2026 年 4 月）对第 2 条的限缩解释和 Gingles 三处更新的准确表述；West Virginia v. B.P.J.（2026 年 6 月）；United States v. Skrmetti（2025）；Abbott v. LULAC（2025 年 12 月，紧急程序中的裁定，先例效力有限）。", "“州只是执行国会制定的全国统一规则时是否仍受严格审查，最高法院没有裁决”一句凭记忆写成，下级法院的分歧情况未核对。", "“第四条特权与豁免条款的限制通常也认为不能由国会授权免除”来自练习题材料，没有找到最高法院的直接判例，正文保留了“通常认为”的限定。", "州立大学可以为州内学费设置居住期限（Starns v. Malkerson、Vlandis v. Kline）和“出国旅行不是基本权利”（Haig v. Agee、Califano v. Aznavorian）两点未读原文，正文没有引案名。", "易错点“契约条款与契约自由”中对契约条款审查标准的一句概括（私人合同：重大而正当的公共目的加合理手段；州自己订立的合同审查更严）是为保留练习题的对比而写，详细规则应以 M.4 节为准并与之核对一致。"]}, "conlaw/N-1": {"chars": 23177, "diagrams": 15, "examples": 31, "check_passed": true, "corrections": ["旧笔记把“神职人员例外”列在“两条制定法补注（非宪法规则）”之下，定性有误。它是宪法规则，依据是两个宗教条款（Hosanna-Tabor），制定法不能取消，在诉讼中是积极抗辩而不是管辖权问题。新稿移入“教会自治与神职人员例外”并改正。", "练习题解析把 United States v. Seeger 当作“不得审查是否信奉人格神”的宪法依据。Seeger 是对兵役法良心拒服兵役条款的制定法解释。新稿改以 Torcaso 脚注 11、Frazee、Thomas 作宪法依据，并注明 Seeger 只是制定法解释。", "旧笔记称 2022 年之后“强制是主要因素”。Kennedy 的标准是历史实践与理解，强制是建国时期确立宗教的特征中最突出的一项，不是唯一或独立的检验。新稿据此改写，并把教派偏袒、移交政府权力列为与强制并列的专门规则。", "旧笔记对中立且普遍适用的法律写“不做利益衡量（有解析称合理依据）”，表述含糊。新稿明确为合理依据审查，由原告证明法律与正当的政府目的没有合理联系。", "表述精确化（不算硬伤）：旧笔记把教派偏袒的严格审查写成“必需、精确剪裁、限制最少手段”三项并列，新稿按 Larson 写为迫切利益加精确剪裁，并补充界限：按世俗标准划线、只是对各教派影响不同的，不属于教派偏袒（Gillette）。", "表述精确化（不算硬伤）：练习题把“市政府只许立世俗墓碑”的反面情形挂在 Trinity Lutheran、Carson 名下，这两案讲的是公共福利项目的宗教排除。新稿改按宗教自由行使和观点歧视说明，不引这两案。", "表述精确化（不算硬伤）：练习题称原告“必须证明政府刻意针对或压制”才能触发严格审查，容易让人以为歧视意图是唯一途径。新稿在易错点中写明三条途径：针对宗教、设有个别豁免机制、优待可比的世俗活动，后两条不要求证明敌意。"], "additions": ["章首：两个条款经第十四修正案纳入的时间（Cantwell 1940，Everson 1947）和州行为要件；Kennedy 所说两个条款相辅相成；“play in the joints”三区域图；五步分析顺序。", "N.1 审查方法：Lemon 三项要求和认可检验的来历，1947 至 2022 年的演变时间线；Kennedy 所引 Gorsuch 在 Shurtleff 协同意见中归纳的建国时期确立宗教的六项特征。", "N.1 教派偏袒：Larson 的事实，Catholic Charities Bureau v. Wisconsin (2025)，Gillette 的界限；退税请求与纳税人起诉资格的区别，Flast 例外的范围和 Valley Forge。", "N.1 历史实践：Marsh 的历史依据，Town of Greece 的四项界限，American Legion 的理由，Van Orden，McCreary。", "N.1 公立学校：Engel、Schempp、Wallace、Stone、Epperson、Edwards、McCollum、Zorach，以及这些 Lemon 时期判决在 Kennedy 之后的地位；Lee、Santa Fe、Kennedy 的事实；学校主办与个人表达对照图；平等使用规则（Widmar、Rosenberger、Lamb's Chapel、Good News Club、Equal Access Act 和 Mergens）。", "N.1 宗教展示：Lynch、Allegheny 对照表；政府言论与私人展示的区分（Summum、Pinette、Shurtleff）和分类树图。", "N.1 资助与税收优惠：Everson、Mueller、Witters、Zobrest、Agostini、Mitchell、Zelman 的“真正的私人选择”；Walz 与 Texas Monthly 的对照；三种情形对照图。", "N.1 移交政府权力与宗教便利：Larkin 的理由，Kiryas Joel；便利安排及其两项限制（Amos、Cutter、Caldor），McGowan。", "N.2 信仰与行为：Cantwell 的二分，Reynolds，Smith 列举的四项绝对禁止，Torcaso，第六条宗教测验条款。", "N.2 宗教的范围与真诚性：Torcaso 脚注 11、Frazee、Seeger、Hobbie（信仰形成的时间）、Thomas、Ballard；“某项活动在该宗教中是否居于核心”不得审查。", "N.2 中立且普遍适用的法律：Sherbert、Yoder 到 Smith 的演变时间线；被维持的法律一览表（Reynolds、Prince、Braunfeld、United States v. Lee、Bob Jones、Goldman、O'Lone、Swaggart）；政府内部事务和公有土地不构成负担（Bowen v. Roy、Lyng）；与 Washington v. Davis 的对应。", "N.2 针对宗教与不普遍适用：判断法律对象的三个方面（文字、实际运作、制定和适用过程）；Masterpiece 对裁决者中立的要求；Fulton 的两条路径（有豁免机制即足够，不问是否用过；迫切利益须具体到拒绝给这名当事人例外）；Tandon 的可比性标准；Roman Catholic Diocese v. Cuomo；严格审查下的举证责任；两类法律对照表。", "N.2 父母的宗教教养：Yoder 的事实和混合权利的解释；Mahmoud v. Taylor 的负担标准和要件图；Mirabelli v. Bonta（2026 年紧急程序裁定）；已受理待决的 St. Mary Catholic Parish v. Roy。", "N.2 公共福利：Trinity Lutheran、Espinoza、Carson、Locke 对照表，身份与用途的区分及 Carson 对 Locke 的限定；McDaniel；学费补助流向图；Drummond 4 比 4 的含义。", "N.2 教会自治：Watson、Hull Church、Milivojevich、Jones v. Wolf 的中立法律原则；神职人员例外的范围、效果、性质和未决问题（Our Lady of Guadalupe），适用流程图。", "N.2 制定法：宪法、RFRA、RLUIPA、《民权法》第七章对照表；Boerne、O Centro、Hobby Lobby、Holt v. Hobbs、Groff v. DeJoy 的“过度困难”标准；州版宗教自由恢复法的提示。", "新增加州框（Cal. Const. art. I § 4、art. XVI § 5、art. IX § 8，Fox v. City of Los Angeles，Catholic Charities of Sacramento，North Coast Women's Care，加州没有本州的宗教自由恢复法）和中国法对照框（《宪法》第三十六条、《教育法》第八条、《宗教事务条例》）。", "图 15 张，表 6 张，例题 31 个，易错点 7 条。旧笔记的例题全部保留；12 道练习题的判断点和对比都写进了正文、例题或易错点。"], "unverified": ["Tandon v. Newsom：LII 上没有该案全文，“任何可比的世俗活动”“可比性按政府主张的利益和活动的风险判断，不看聚集的原因”“家庭聚会不超过三户”等内容凭记忆写成，需对照原文。", "加州内容全部无法联网核对：Cal. Const. art. I § 4 的措辞（不受歧视、不受偏袒；不为放荡或有害本州安宁与安全的行为开脱；禁止确立宗教一句），art. XVI § 5 和 art. IX § 8 的内容；Fox v. City of Los Angeles (1978) 的结论和依据；Catholic Charities of Sacramento (2004) 和 North Coast Women's Care (2008) 未就州宪法的审查标准下结论；“加州没有本州的宗教自由恢复法”。", "中国法对照部分（《宪法》第三十六条、《教育法》第八条的文字，《宗教事务条例》的场所登记要求）凭记忆写成，未核对法条原文。", "Kennedy 之后 Lemon 时期“立法目的”判例（Wallace、Stone、Epperson、Edwards、McCreary）的效力：正文写“没有被推翻，结论仍可照用”，这是通行看法，最高法院没有明确表态。新设的节日展示，正文写“目前没有确定的答案”。", "St. Mary Catholic Parish v. Roy：LII 的预览页显示 2026 年 11 月 3 日开庭，当时查不到判决。正文写“截至 2026 年底尚未判决”，判决作出后需更新“普遍适用”的标准和 Carson 的适用范围两处。", "Mirabelli v. Bonta (2026) 是紧急程序中的裁定，正文已注明不是终局判决；后续有实体判决的需更新。", "“军队着装和监狱管理后来由国会立法放宽”一句（指 10 U.S.C. § 774 和 RLUIPA）凭记忆写成，正文没有引条文。", "正文没有区分的细节：Texas Monthly 和 Mitchell v. Helms 是相对多数意见；Lukumi 中引用立法史的部分只有两位大法官加入，正文以 Masterpiece 多数意见支持“看制定和适用过程”这一点。", "第六条宗教测验条款是否及于州的公职，Torcaso 没有决定。正文写“第六条的文字只涉及联邦公职；州对本州公职提出这类要求的，依第一修正案处理”。", "国有林地例题提到“批准修建滑雪场”这一事实变体并按宪法规则作答，依据是 Lyng；第九巡回法院的 Navajo Nation 案是依 RFRA 判的，正文没有引用。", "篇幅：23,177 字，约为旧笔记加练习题（12,304 字）的 1.88 倍，略高于 1.2 至 1.8 倍的参考范围。", "英文：按本步骤指定的命令（不带 --english）检查通过，0 错误 0 提示。英文只写了两个规则框和加州框各一句以及术语括注；小标题、图表和正文的英文没有加，带 --english 的检查目前通不过，留给后续的英文步骤。", "过程说明（非法律内容）：项目内只写了 /home/user/mbe/bar-study-notes/content/conlaw/N-1.md，没有改动其他文件，没有运行 tools/build.mjs。早先在仓库之外的共享草稿目录里误覆盖了另一代理的辅助脚本 /tmp/claude-0/s/947319725202/scratchpad/bin/lii.py，已按同目录的 .pyc 还原成字节码一致的版本，注释和排版可能与原件不同；另在该目录留有我建的 /tmp/claude-0/s/947319725202/scratchpad/bin/ctx.py。"]}, "conlaw/O-3": {"chars": 25284, "diagrams": 17, "examples": 33, "check_passed": true, "corrections": ["旧笔记称模糊与过宽“均为表面挑战”。改正：过宽只能作为表面挑战提出；模糊既可作表面挑战也可在适用挑战中提出（FCC v. Fox, 2012），且行为明显在禁止之列的人一般不能以法律对他人模糊为由免责（Hoffman Estates、Holder v. HLP），但法律不因存在明显被禁止的行为就免于模糊（Johnson v. United States, 2015）。", "旧笔记把对媒体禁言令的标准直接写成“严格审查”。改正：Nebraska Press 采用的是三点审查（审前报道的性质和范围、其他措施能否消除影响、禁言令能否有效）加上命令须精确；正文说明其要求不低于严格审查，并补上“公开庭审中出现的内容不得禁止报道”。", "旧笔记称对“诉讼参与人（律师和当事人）”一律适用“实质偏见的实质可能”标准。改正：Gentile 只针对律师；对当事人和证人最高法院没有确定统一标准（Sheppard 只有附带意见），正文已分开写。", "旧笔记的“许可制度三要件”把“拒发时迅速获得法院最终裁决”列为一切许可制度的要件，又在易混点里说内容中立许可不需要全套保障，前后不一致。改正：按三类制度分别写明（Freedman 的内容审查；FW/PBS、Littleton 的成人营业许可；Thomas 的内容中立公共论坛许可），并相应修正了规则框的中英文表述。", "旧笔记把“无视许可条例”与“无视禁令”作两分。补正为三种情形：表面违宪的许可法可以不理会；表面有效的许可法被错误适用时须寻求司法审查、径行表达可受罚（Poulos）；法院禁令须先遵守（Walker），并补上 Walker 的三项例外（法院无管辖权、禁令明显无效、寻求审查遭拖延或阻挠）。", "旧笔记把 O'Brien 第四项写成“对表达的附带限制不超过实现该利益所必需”而未说明含义。补正：依 Albertini、Ward，只要没有该规制时政府利益会实现得较差、且规制没有明显超出需要即满足，不是限制最少的手段。", "旧笔记称“过宽”挑战的特殊起诉资格是“特殊豁免”。补正：放宽的只是第三方起诉资格的限制，挑战者仍须有自己的事实上的损害。", "旧笔记和刷题要点笼统称“商业言论不适用过宽挑战”。改正为 SUNY v. Fox 的两层规则：只限制商业言论的法律不因过宽而表面违宪；法律同时波及非商业言论的，商业言论者也可以提出过宽挑战（航空公司例题即属此类）。", "旧笔记称针对信息的规制适用严格审查“通常违宪”，未说明条文表面不提内容时的处理。补正：Eichman 认定删去“冒犯”要件的《国旗保护法》仍与压制表达有关；另补 Texas v. Johnson 案情（焚旗地点为达拉斯市政厅前）。"], "additions": ["O.13：Spence 标准的情境判断；Hurley（绘画、音乐、游行不要求特定信息）；表达性的边界（O'Brien、Dallas v. Stanglin、Rumsfeld v. FAIR、Wisconsin v. Mitchell、裸体舞蹈的边缘地位）；主张表达性的人负证明责任（Clark）；纠察和街头示威是言论与行为的结合。", "O.13：Texas v. Johnson 中州的两项利益及法院的逐项否定；United States v. Eichman；Schacht、Tinker、R.A.V.、Virginia v. Black；“受罚的行为就是传达信息”时不适用 O'Brien（Cohen、Holder v. HLP），以及 2026 年 3 月 31 日的 Chiles v. Salazar（已在 LII 核对判决提要）。", "O.13：O'Brien 四项要求逐项讲解（不追究立法动机；“假设行为人无意表达”的判断办法；与时间、地点、方式限制标准的关系，Turner）；Arcara（受罚行为无表达成分时不作第一修正案审查）；选择性执法的提示；审查强度四层次图和主要判例表。", "O.14：事前限制的定义（Alexander）与受敌视的四点理由；违宪推定（Bantam Books、Keefe）；非正式审查（Bantam Books）；暂时性不减轻负担、不经通知的命令（Carroll）、立即上诉审查（Skokie）。", "O.14：Near v. Minnesota 的案情和例外清单；五角大楼文件案的 6 比 3 和 Stewart 标准；申请禁令失败不妨碍事后追诉；事后处罚也须通过审查（见 P.2）。", "O.14：其他允许限制的情形（已认定淫秽的物品 Kingsley Books / Vance；扣押规则 Heller / Fort Wayne Books；Pittsburgh Press；Snepp 的出版前送审；诽谤禁令与 Tory v. Cochran）；不按事前限制处理的措施表（Alexander 没收、Madsen / Schenck 内容中立禁令及其标准、Seattle Times 保护令）。", "O.14：Nebraska Press 的三点审查流程图；Sheppard v. Maxwell 的替代措施；Oklahoma Publishing；Gentile 的理由及其规则因模糊无效的另一半；不公开审理的标准（Richmond Newspapers、Globe、Press-Enterprise I 和 II）；新增例题（公开听证中的信息、发现程序保护令、不公开的陪审员遴选、诊所门前的禁令）。", "O.14(a)：Cox v. New Hampshire、Lovell、Watchtower；“因缺乏标准而无效的许可制度”表（Cantwell、Saia、Kunz、Niemotko、Staub、Shuttlesworth、Lakewood）；标准须见于条文、有约束力的解释或确立已久的实践；收费规则（Cox、Murdock、Forsyth County，上限也不能补救）。", "O.14(a)：Freedman 程序时间线；Times Film（送审本身不当然违宪）；Conrad；三类许可制度程序保障对照表；Thomas 条例的具体内容（五十人、十四天可延长十四天、书面理由、申诉和司法审查）及“偏袒适用”的提示；不经申请即可提表面挑战（Lakewood）及其理由；1963 年伯明翰游行时间线（Walker 与 Shuttlesworth）。", "O.15：表面挑战与适用挑战的区别，Salerno 一般规则与过宽例外，Moody v. NetChoice（2024）；模糊的两种情形和第三重危害（Grayned、Kolender、Johnson 2015、Connally、Dimaya）；明确程度的影响因素（Hoffman Estates）；Williams 对“模糊”的界定；被认定为模糊的用语表（Coates、Morales、Kolender、Papachristou、Goguen、Interstate Circuit、Gentile）；限缩解释及其不得事后追溯（Shuttlesworth）；资助场合要求较低（NEA v. Finley）。", "O.15：过宽原则的理由（寒蝉效应）和起诉资格；实质性标准（Broadrick、Hansen 2023、Hicks、Ferber）；四步分析流程（Williams、Osborne、Stevens、Brockett）；过宽的效果；被认定为过宽的法律表（Gooding、Houston v. Hill、Jews for Jesus、Erznoznik、Stevens、Ashcroft v. Free Speech Coalition、Reno v. ACLU）；商业言论两层规则（Bates、SUNY v. Fox）；模糊与过宽比较表扩充为八项。", "O.15：保护未成年人立法的三个问题（Winters、Butler v. Michigan、Ginsberg、Brown v. EMA）和 Memoirs / Miller 标准的更替；过宽、模糊、事前限制三者并列图；新增例题（机场一切言论活动、边缘上的越界、州法院的限缩解释、行为明显在禁止之列、可能对未成年人有害的材料）。", "章末新增“与中国法的对照”：人格权禁令与出版许可、集会游行许可的程序、法律明确性的落实方式。"], "unverified": ["对当事人和证人发布禁言令的标准：最高法院没有直接判例，正文写“下级法院采用的门槛不一，但都低于对媒体的要求”，下级法院的情况无法在 LII 上核对。", "“与中国法的对照”中的中国法内容无法在本环境核对原文：《民法典》第 997 条（人格权侵害禁令）；《集会游行示威法》关于申请许可、逾期不通知视为许可、申请复议的规定（正文未写条号）；《刑法》第 3 条与明确性要求、立法解释和备案审查的表述；出版物和电影实行事前许可与内容审查的概括说法。", "Chiles v. Salazar（2026 年 3 月 31 日）只核对了 LII 上的判决提要（syllabus），未通读多数意见全文；正文对其的概括限于提要所载内容（适用于谈话咨询时规制的是言论且区分观点，下级法院只作合理依据审查有误）。", "选举虚假信息例题：正文只说“事后罚款不是事前限制，合宪与否按规制言论内容的一般规则判断”，没有对该类法律是否合宪下结论；如要给出结论需另行核对（Alvarez、Minnesota Voters Alliance v. Mansky 的附带意见）。", "Barnes v. Glen Theatre 和 City of Erie v. Pap's A.M. 均无多数意见，正文按通说写为“适用 O'Brien 检验、法律合宪”；理由部分（公共秩序与道德、附带效应）出自相对多数意见和协同意见。", "“选择性执法”一句（内容中立的法律只对某一观点执行时，被告须证明执法者因其观点而起诉）按 Wayte v. United States 的通说写，未逐句核对原文。", "Spence 案在表格中的概括（“州的利益与表达有关，不适用 O'Brien 检验”）是对该案法庭意见的归纳，该案实际以“州的各项利益均不足以支持定罪”作结。", "“推定信托”（constructive trust，Snepp 案）一词术语表里没有，采用通行译法；“反有组织犯罪法（RICO）”同。", "2025 年以后可能出现的、涉及事前限制或过宽原则的新判决未能系统检索（只能访问 LII，无法全面查新）；已纳入的最新判例为 Moody v. NetChoice（2024）、Hansen（2023）和 Chiles（2026）。"]}}
const DONE = {"conlaw/F-1": {"law": {"findings": [{"quote": "区分直接征税和对私人征税，看的是**税负的法律归宿**（legal incidence）：州法规定由谁承担纳税义务，税务机关可以向谁追缴。", "problem": "把法律归宿定义为“州法指定的纳税人、税务机关可以向谁追缴”，最高法院明确否定过这一定义。United States v. Mississippi Tax Comm'n (1975) 指出，下级法院把 legal incidence 界定为“不缴税时依法可被强制执行的责任”是错误的，法律归宿并不总是落在依法负责缴款的人身上；州法要求卖方把销售税加入价款并向买方收取的，法律归宿在买方（First Agricultural Nat. Bank v. State Tax Comm'n (1968)）。本节自己引用的 Kern-Limerick 和 King & Boozer 正是这种税：Arkansas 法规定卖方是 taxpayer 并“shall collect the tax … from the purchaser”，税实际是向卖方 Kern-Limerick 征收的，法院仍认定税落在买方合众国身上。按笔记的定义，读者遇到“联邦机构直接向商家购货，州销售税由卖方缴纳但依法须向买方收取”的事实，会以纳税人是卖方为由判州税有效，结论错误；这一定义也解释不了 Kern-Limerick 的结果。", "fix": "改为：法律归宿看州法把税加在谁身上，不以谁向州缴款、税务机关向谁追缴为准。州法要求卖方把税款加入价款并向买方收取的（通常的销售税），法律归宿在买方；买方是联邦政府或其采购代理人的，州不得征收，即使名义上的纳税人是卖方。州法不要求转嫁、纳税人只是自行把税计入价格的（毛收入税、出租人缴纳的租金税），法律归宿在纳税人，转嫁只是经济负担。同时修改两处：F.2 判断图第一个节点的说明“看州法规定的义务人”改为“看州法把税或义务加给谁”；“办公楼租金税的两种写法”例题的第二种写法补一句“州法不要求出租人向承租人另行收取税款”。", "severity": "medium", "confidence": "certain", "basis": "United States v. Mississippi Tax Comm'n, 421 U.S. 599, 607–609 (1975)；First Agricultural Nat. Bank v. State Tax Comm'n, 392 U.S. 339, 347–348 (1968)；Kern-Limerick, Inc. v. Scurlock, 347 U.S. 110 (1954)；Alabama v. King & Boozer, 314 U.S. 1 (1941)。四案均已在 LII 查证原文。"}, {"quote": "判断标准是州法规定的纳税人是谁，不是成本最后由谁承担。", "problem": "易错点把同一个不准确的定义当作判断标准又写了一遍。州法规定的“纳税人”（负责向州缴款的人）与法律归宿可以不一致：销售税由卖方缴纳、但州法要求向买方收取的，归宿在买方。读者照这句话作答，会在联邦政府自己是买方的销售税题目上答错。", "fix": "改为：“判断标准是税的法律归宿，即州法把税加在谁身上（州法要求卖方向买方收取的销售税，归宿在买方），不是成本最后由谁承担。”后一句“只有联邦自己是买方、承包商仅以联邦代理人的身份下单时，税才落在联邦身上”可以保留。", "severity": "medium", "confidence": "certain", "basis": "同上：421 U.S. 599, 607–609；392 U.S. 339, 347–348。已在 LII 查证。"}, {"quote": "建造联邦房屋时，`40 U.S.C. § 3312` 只要求联邦机构考虑地方的分区和建筑规定并与地方官员协商，同时规定不得因此对联邦政府起诉、罚款或者收取审查费。", "problem": "对法条内容的概括不准确。§ 3312(b) 对建筑规范的要求不是“考虑地方的建筑规定”，而是在可行的最大限度内遵守一部全国公认的示范建筑规范（nationally recognized model building codes）以及全国公认的电气、消防、管道等规范。§ 3312(c) 要求“考虑”的是州和地方的分区法，以及景观、空地、退界距离、建筑高度、历史保护、外观等法律的实体要求（程序要求除外）。(d) 除协商外，还要求应请求提交图纸供审查（不超过 30 天）并允许地方官员按惯常安排检查。(a)(2) 另规定，机构首长认定适用本条会损害国家安全的建筑不适用本条。结论（州不能强制联邦申领许可或收费）不受影响。", "fix": "改为：“`40 U.S.C. § 3312` 要求联邦机构建造或改建房屋时，在可行的最大限度内遵守全国公认的示范建筑规范，并考虑州和地方的分区及类似土地使用法律的实体要求；为此应与地方官员协商，应请求提交图纸，并允许检查。该条同时规定，不得因未遵守这些要求对联邦政府起诉或处以罚款，州和地方为审查图纸、检查、发放建筑许可所做的工作也不得向联邦政府及其承包商收费。”", "severity": "low", "confidence": "certain", "basis": "40 U.S.C. § 3312(a)–(g)，已在 LII 查证原文。"}, {"quote": "纳税义务虽然落在私人承包商身上，但该税专门挑出与联邦往来的人征收，构成歧视。", "problem": "把“法律上只以联邦承包商为纳税人”直接等同于歧视，过度概括。Washington v. United States (1983) 维持了一种只对联邦工程承包商征收的销售税：该州对非联邦工程向业主征收同一种税（税基更大），只是因为不能向联邦业主征税才改由承包商纳税。法院称，重要的不是州在确定法律归宿时是否区别对待，而是由此产生的经济负担是否歧视；州只有在对别人比对联邦及与联邦往来的人更好时才构成歧视，判断要看州的整体税制。例题在给定事实下结论正确（州工程和私人工程一方没有人负担相当的税），但理由的写法会让读者在遇到 Washington 型事实时答错。", "fix": "分析改为：“州税无效。该税只对承建联邦工程的承包商征收，承建州工程和私人工程的承包商、业主都不负担相当的税，联邦承包商的待遇差于处境相同的其他人，构成歧视。”并在“三项例外”第二项补一句：判断歧视要看州整体税制下的经济负担，不只看法律上的纳税人是否只有与联邦往来的人；州对非联邦工程向业主征同等或更重的税，对联邦工程因不能向联邦征税而改向承包商征收的，不构成歧视（*Washington v. United States* (1983)）。", "severity": "low", "confidence": "likely", "basis": "Washington v. United States, 460 U.S. 536, 544–546 (1983)；Phillips Chemical Co. v. Dumas Indep. School Dist., 361 U.S. 376, 383 (1960)（须考察州的整体税制）。已在 LII 查证。判例内容确定；考试中出现的可能性不高，故标为 likely。"}], "missing": [{"topic": "明示优先适用条款与征用的区分：看实质，不看措辞", "rule": "判断联邦法是征用还是有效的优先适用，看条文的实质。明示优先适用条款通常写成“任何州不得制定或执行有关某事项的法律”，表面上也是对州下命令；只要它实质上规制的是私人行为，即给私人设定联邦法上的限制，或者赋予私人不受州法约束地从事某种活动的联邦权利，就是有效的优先适用，不是征用。Murphy 以《航空业放松管制法》禁止各州制定有关航空公司价格、航线、服务的法律为例：该条赋予航空公司一项联邦权利，不要被条文的措辞迷惑。PASPA 的条款无效，是因为它既没有赋予私人权利，也没有对私人设限。现有例题只说“只规定州议会不得如何立法，是对州立法机关的直接命令”，读者容易把一切“州不得立法”的联邦条款都当成征用。（Murphy v. NCAA 原文已在 LII 查证。）", "where": "F.1「反征用原则」，“禁止州议会废除禁令”例题之后，写成易错点，并引 [[G.3]]"}, {"topic": "内战修正案执行权与第十修正案", "rule": "国会依第十三、十四、十五修正案的执行条款立法时，第十修正案和联邦制原则不构成障碍。这些修正案本身以州为约束对象，是对联邦权力的扩张和对州主权的限制，国会可以制定专门约束州和地方政府的法律，例如《选举权法》对州选举规则的事先报批（South Carolina v. Katzenbach；City of Rome v. United States：联邦制原则必然让位于执行内战修正案的权力），以及允许私人起诉州索赔（Fitzpatrick v. Bitzer）。对这类立法的限制来自执行权自身（一致性与相称性，见 [[C.2]]）和平等主权原则（Shelby County），不来自“只规制州”这一点。正文“只规制州、不规制私人的联邦法是否合宪，Reno v. Condon 没有回答”只适用于依商业条款等第一条权力的立法，应当写明这一区别。（City of Rome, 446 U.S. 156, 178–180 已在 LII 查证。）", "where": "F.1「规制州自身的活动」末段，紧接 Reno v. Condon 的保留问题之后"}, {"topic": "联邦飞地和联邦区域内的州税与州法（Buck Act）", "rule": "联邦飞地和其他联邦区域内的私人并不当然免缴州税。Buck Act（4 U.S.C. §§ 105–107）规定：任何人不得以销售或使用发生在联邦区域内为由免缴州的销售税、使用税（§ 105），也不得以居住在联邦区域内或者收入来自该区域内的交易、劳务为由免缴州所得税（§ 106），州在联邦区域内的征税权与区域外相同；但这不授权对合众国及其工具性实体征税（§ 107）。因此住在军事基地里的联邦雇员、在基地内经营的私人商家照缴州税；基地内军人俱乐部等联邦工具性实体的采购，州不得征税（United States v. Mississippi Tax Comm'n）。规制方面，州割让专属管辖权的飞地内，只有取得时已有的州法继续适用，此后制定的州法除非州在割让时保留了权力或者国会同意，否则不适用（Paul v. United States；James Stewart & Co. v. Sadrakula）；40 U.S.C. § 3172 就是国会同意的例子。属于次要考点。（法条和三个判例均已在 LII 查证。）", "where": "F.2「国会的同意」列举现行法例子处，并引 [[C.5]] 的飞地条款"}, {"topic": "选举条款：国会可以直接规定各州办理联邦选举的办法", "rule": "国会依选举条款（U.S. Const. art. I, § 4, cl. 1）规制国会议员选举时，可以直接规定各州办理联邦选举的办法，州必须照办。该条款本身把规定选举时间、地点和方式的义务加给各州，并授权国会随时制定或变更这些规则；国会的规则取代州的规则，也不适用反对优先适用的推定（Arizona v. Inter Tribal Council of Arizona (2013)，已在 LII 查证）。据此制定的《全国选民登记法》要求各州在办理驾照时一并办理选民登记，下级联邦法院一致驳回了以反征用原则提出的质疑（下级法院判例凭记忆，未能在 LII 核实）；最高法院尚未直接就这一点作出判决。属于次要考点，写一两句即可，避免读者把一切要求州机关办事的联邦法都判为征用。", "where": "F.1「国会可以使用的手段」之后，作为补充说明"}, {"topic": "州受联邦法约束与私人能否起诉州（交叉引用 A.1）", "rule": "联邦法能否适用于州（Garcia）与私人能否起诉州是两个问题。依商业条款制定的联邦法约束州政府，但国会不能凭第一条权力废除州主权豁免，雇员等私人不能在联邦法院或本州法院起诉未同意的州请求金钱赔偿（Seminole Tribe；Alden v. Maine）；联邦政府可以起诉州，私人可以起诉州官员请求禁令。[[A.1]] 已有完整论述和例题，F.1 只需在“州政府作为雇主要遵守联邦的工资工时法”处加一句并引用，避免读者把“州必须遵守”等同于“私人可以起诉州索赔”。", "where": "F.1「传统政府职能标准的放弃」“现行规则”一段之后"}]}}}
const head = (u) => {
  const file = `content/${u.subject}/${u.name}.md`
  const codes = u.codes.length ? u.codes.join(', ') : '（本章不分节）'
  const fm = [`subject: ${u.subject}`, `chapter: ${u.chapter}`, `part: ${u.part}`].concat(u.continues ? [`continues: ${u.continues}`] : []).join(' / ')
  const check = `node tools/check.mjs ${file}` + (u.codes.length ? ` --codes "${u.codes.join(',')}"` : '')
  return { file, codes, fm, check }
}

const writerPrompt = (u) => {
  const h = head(u)
  const opening = u.part === 1
    ? `这是本章的第 1 部分（共 ${u.parts} 部分）。文件以章标题 “# ${u.code} ${u.title} | ${u.en}” 和 :::intro 开头；旧笔记章首的导语、总图和通用分析方法，重写后放在第一个 ## 之前（章首应当有一张概括全章结构的图）。`
    : u.continues
      ? `这是本章的第 ${u.part} 部分（共 ${u.parts} 部分），接着上一个文件继续写 ${u.continues} 节的小节。文件头要有 “continues: ${u.continues}”，正文直接从第一个 ### 小节开始，不写章标题、导语和 ## 标题。`
      : `这是本章的第 ${u.part} 部分（共 ${u.parts} 部分）。正文直接从第一个 ## 开始，不写章标题和导语。`
  return `你要为一份中文的加州律师考试（California Bar Exam）笔记重写一个单元。这份笔记原来写得杂乱、应试腔重，现在要改写成一本行文干净、层级分明、内容完整准确、图表清楚的教材。

工作目录：${ROOT}（下面的路径都相对于它）

动笔之前把这些文件全部读完：
1. content/AUTHORING.md —— 编写规范，必须严格遵守。
2. content/exemplar.md —— 样章。行文、层级、例题、易错点和图表的写法以它为准。
3. content/outline/${u.subject}.txt —— 本科目全部章节的编号和标题。交叉引用只能用其中存在的编号；其他科目的编号见同目录下的其他文件。
4. content/glossary/${u.subject}.tsv —— 术语译名表。
5. content/_source/${u.subject}/${u.name}.old.txt —— 旧笔记里本单元的全部内容，是改写的对象。
6. content/_source/${u.subject}/${u.name}.drills.txt —— 旧笔记附在这些节后面的刷题要点，要并入正文。

本单元：${u.subjectName}，第 ${u.code} 章「${u.title}」（${u.en}）
包含的编号（一个都不能少，顺序不变）：${h.codes}
输出文件：${h.file}
文件头：${h.fm}
${opening}

怎么做：
- 先把旧笔记和刷题要点逐条读懂，列出本单元要讲的全部规则、例外、数字、判例和例题，再按 AUTHORING.md 第三节的顺序重新组织。不要照着旧笔记的句子改字，要用自己的话把规则讲清楚。
- 内容只增不减：旧笔记里的每条规则、例外、期限、因素、判例、加州规定、与中国法的对照和每个例题都要保留；刷题要点里的每个判断点和对比都要在正文、易错点或例题里体现。旧笔记在本单元范围内漏掉的重要规则要补上。旧笔记有错的地方改正。
- 每个 ## 节的 :::rule 要有准确的英文规则表述（black-letter rule）。
- 多画图。每一节都考虑规则的结构能画成哪一种图（要件、判断流程、分类、并列比较、时间线、等级、包含关系、权衡、当事人关系），通常一节两三张；表格用于逐项比较。图里只写短语。
- 对没有十足把握的规则、数字、法条编号和判例，查原始资料核实后再写。联网只能访问 www.law.cornell.edu（用 WebFetch 或 curl）：联邦规则 /rules/fre/rule_803 、/rules/frcp/rule_12 ，法典 /uscode/text/28/1332 ，UCC /ucc/2/2-207 ，宪法注释 /constitution-conan/ ，最高法院判决 /supremecourt/text/304/64（卷号/页码），术语条目 /wex/hearsay 。其他网站（加州法院、Justia、leginfo、FindLaw、CourtListener、维基百科等）在这个环境里都打不开，不要尝试。加州法条查不到原文，按可靠的通说写，并在最后的报告里列为需要复核。
- 写完后在 ${ROOT} 下运行：
  ${h.check}
  把“错误”全部改正，“提示”逐条处理，直到通过。然后从头到尾通读一遍成稿，改掉不通顺、啰嗦、有应试腔或 AI 腔的句子。
- 只写这一个文件，不要修改其他任何文件，不要运行 tools/build.mjs。

最后按要求的结构回复：成稿的字数、图和例题的数量；你改正的旧笔记错误；你补充的旧笔记没有的内容；仍然没有把握、需要复核的法律内容。`
}

const lawPrompt = (u) => {
  const h = head(u)
  return `你是一位严格的美国法审稿人，熟悉 MBE 七科和加州法。请审查一份中文的加州律师考试笔记中一个单元的法律内容是否准确。读者把它当唯一的教材，错误会直接导致丢分，所以要逐句核对。

工作目录：${ROOT}
要审查的文件：${h.file}（${u.subjectName}，第 ${u.code} 章「${u.title}」，编号 ${h.codes}）
可以参考：content/outline/${u.subject}.txt（全科章节），content/scope/${u.subject}.txt（加州考试官方范围提纲）。

逐项核对：
- 每个规则框的中文表述和英文表述（black-letter rule）是否准确、完整，两者是否一致。
- 要件、例外、适用范围、效果；数字、期限、金额、票数；法条和规则编号；判例名及其判旨。
- 多数规则与少数规则、普通法与成文法（UCC、FRE、FRCP、Restatement）的归属是否写对；是否反映现行法。
- “加州”框里的加州规则是否准确（法条出处是否正确）。
- 每个例题的结论和理由是否正确；图和表里的内容是否与规则一致。
- 有没有把有条件的规则说成无条件的，或者遗漏了会改变结论的限制条件。

有疑问的地方查原始资料核实。联网只能访问 www.law.cornell.edu（用 WebFetch 或 curl）：联邦规则 /rules/fre/rule_803 、/rules/frcp/rule_12 ，法典 /uscode/text/28/1332 ，UCC /ucc/2/2-207 ，宪法注释 /constitution-conan/ ，最高法院判决 /supremecourt/text/304/64（卷号/页码），术语条目 /wex/hearsay 。其他网站（加州法院、Justia、leginfo、FindLaw、CourtListener、维基百科等）在这个环境里都打不开，不要尝试。查不到时凭可靠的通说判断，并如实标明把握程度。

只报告法律内容的问题：错误、过时、过度概括、有误导性、遗漏关键限制、例题结论或理由错误。不要报告文风和排版问题，不要为了凑数报告无关紧要的措辞差异。没有问题就返回空列表。
另外单独列出：按 MBE 考试大纲和加州考试范围，这几节范围内应当讲而没有讲的重要规则。

不要修改任何文件。`
}

const coverPrompt = (u) => {
  const h = head(u)
  return `你是一份中文法学教材的责任编辑。一位作者刚把旧笔记的一个单元重写成新稿，请你对照旧稿检查新稿有没有丢内容，并检查文风和图表。

工作目录：${ROOT}
新稿：${h.file}（${u.subjectName}，第 ${u.code} 章「${u.title}」，编号 ${h.codes}）
旧稿：content/_source/${u.subject}/${u.name}.old.txt
旧的刷题要点：content/_source/${u.subject}/${u.name}.drills.txt
规范：content/AUTHORING.md（先读完）；样章：content/exemplar.md

检查四件事：
1. 覆盖。逐段对照旧稿，找出新稿里缺失或被弱化的内容：规则、例外、数字、期限、考虑因素、判例、加州规定、与中国法的对照、例题。逐条对照刷题要点，找出其中的“判断点”和“对比”在新稿任何地方都没有体现的。旧稿中表述有误而新稿已改正的不算缺失。
2. 文风。通读新稿，找出违反规范第一节的句子：问句或口号式标题、应试腔、套话、空洞的总结句、堆砌的排比、滥用“不是……而是……”、没有信息量的过渡句、滥用加粗、读起来像机器写的句子。每处给出改写。
3. 图表。指出：只是把段落装进框里、没有表达结构的图；与正文矛盾的图；用错类型的图；文字过长的节点；该有图而没有图的地方（说明建议用哪种类型、画什么）。
4. 结构。层级是否清楚，小标题是否恰当，例题是否紧跟它说明的规则，易错点是否具体。

只报告确实存在的问题，每条都要具体到可以直接照改。不要修改任何文件。`
}

const fixPrompt = (u, r) => {
  const h = head(u)
  return `你是一份中文的加州律师考试笔记的定稿编辑。文件 ${h.file}（工作目录 ${ROOT}；${u.subjectName}，第 ${u.code} 章「${u.title}」，编号 ${h.codes}）刚由作者写完，两位审稿人分别从法律准确性和“覆盖、文风、图表”两方面提了意见。请你逐条处理并定稿。

先读 content/AUTHORING.md 和 content/exemplar.md，再读这个文件，然后处理下面的意见。

法律审稿人的意见（JSON）：
${JSON.stringify(r.law ?? { findings: [], missing: [] })}

覆盖与文风审稿人的意见（JSON）：
${JSON.stringify(r.cover ?? { missing: [], style: [], diagrams: [], structure: [] })}

作者自己标出的没有把握的内容：
${JSON.stringify(r.write?.unverified ?? [])}

处理规则：
- 法律问题：每一条先自己核实，审稿人说得对就改正，说错了就不改，并在报告里写明理由。作者标出没有把握的内容同样要核实。联网只能访问 www.law.cornell.edu（用 WebFetch 或 curl）：联邦规则 /rules/fre/rule_803 、/rules/frcp/rule_12 ，法典 /uscode/text/28/1332 ，UCC /ucc/2/2-207 ，宪法注释 /constitution-conan/ ，最高法院判决 /supremecourt/text/304/64（卷号/页码），术语条目 /wex/hearsay 。其他网站（加州法院、Justia、leginfo、FindLaw、CourtListener、维基百科等）在这个环境里都打不开，不要尝试。
- 审稿人指出应当补充的规则和旧稿中丢失的内容：核实后补进合适的位置（旧稿原文在 content/_source/${u.subject}/${u.name}.old.txt 和 ${u.name}.drills.txt）。
- 文风、图表、结构方面的意见：合理的都采纳。
- 不要删减已有的正确内容，不要引入新的错误。
- 改完后在 ${ROOT} 下运行：
  ${h.check}
  直到没有错误。最后把全文从头到尾再读一遍，确认通顺、前后一致。
- 只修改这一个文件，不要运行 tools/build.mjs。

最后按要求的结构回复。`
}

const verifyPrompt = (u, r) => {
  const h = head(u)
  return `你是一位严格的美国法审稿人，熟悉 MBE 七科和加州法。一份中文的加州律师考试笔记中有一个单元已经过一轮审稿和修订，现在由你做定稿前的第二轮法律核对。读者把它当唯一的教材，任何一处错误都会直接导致丢分。

工作目录：${ROOT}
要核对的文件：${h.file}（${u.subjectName}，第 ${u.code} 章「${u.title}」，编号 ${h.codes}）
刷题要点：content/_source/${u.subject}/${u.name}.drills.txt（来自真题的解析，每条有“判断点”和“对比”）
可以参考：content/outline/${u.subject}.txt，content/scope/${u.subject}.txt

做三件事：
1. 不看别人的意见，先自己把全文从头到尾核对一遍：每个规则框的中英文表述，要件、例外、数字、期限、法条编号、判例名和判旨，多数规则与少数规则的归属，加州规则及其出处，每个例题的结论和理由，每张图和每张表的内容。特别留意修订时新加进去的段落，它们没有被审过。
2. 逐条对照刷题要点：笔记里的说法是否与每条“判断点”“对比”一致。不一致时判断哪一边正确（刷题要点也可能有错），把笔记错的地方报告出来。
3. 对照下面第一轮的意见和修订报告，确认每条确实已经正确处理，修订没有引入新的错误，被驳回的意见驳回得有道理。

第一轮法律意见（JSON）：
${JSON.stringify(r.law ?? { findings: [], missing: [] })}

修订报告中驳回的意见和存疑的问题（JSON）：
${JSON.stringify({ rejected: r.fix?.rejected ?? [], open_questions: r.fix?.open_questions ?? [] })}

有疑问就查原始资料。联网只能访问 www.law.cornell.edu（用 WebFetch 或 curl）：联邦规则 /rules/fre/rule_803 、/rules/frcp/rule_12 ，法典 /uscode/text/28/1332 ，UCC /ucc/2/2-207 ，宪法注释 /constitution-conan/ ，最高法院判决 /supremecourt/text/304/64（卷号/页码），术语条目 /wex/hearsay 。其他网站（加州法院、Justia、leginfo、FindLaw、CourtListener、维基百科等）在这个环境里都打不开，不要尝试。存疑的问题要给出结论；加州法条查不到原文的，凭可靠的通说判断并标明。

只报告仍然存在的法律问题：错误、过时、过度概括、有误导性、遗漏关键限制、中英文不一致、例题或图表与规则矛盾。不报告文风问题，不凑数。没有问题就返回空列表。不要修改任何文件。`
}

const polishPrompt = (u) => {
  const h = head(u)
  return `你是一位挑剔的中文法学图书编辑。下面这个文件是一本加州律师考试教材的一个单元，已经修订过一轮。请你像读者一样把它从头到尾读一遍，找出读起来不像一本编辑过的教科书的地方。

工作目录：${ROOT}
文件：${h.file}（${u.subjectName}，第 ${u.code} 章「${u.title}」，编号 ${h.codes}）
规范：content/AUTHORING.md（先读完，尤其是第一节“文风”和第四节“图表”）；样章：content/exemplar.md

要找的问题：
- 机器腔和应试腔：空洞的总结句、没有信息量的过渡句、堆砌的排比、滥用“不是……而是……”、口号式的判断、对读者喊话、反复出现的同一种句式。
- 啰嗦和重复：同一条规则在相邻段落里说了两遍；例题的分析只是把事实重复一遍；图和正文、表和正文逐字重复。
- 不清楚：一句话里塞了三层意思；指代不明；术语前后译名不一致；先用了术语后面才解释；生硬的直译。
- 层级：小标题不是名词短语；小标题之下只有一句话；例题没有紧跟它说明的规则；易错点只是把规则再说一遍，没有说明错在哪里。
- 图表：节点是句子而不是短语；一张图想表达两个结构；颜色没有含义；图与正文矛盾；还有哪一节的规则结构明显可以画出来却没有图（说明用哪种类型、画什么）。

每个问题都要引用原文，并给出可以直接替换的改写。不改变法律内容。只报告值得改的地方，不凑数。不要修改任何文件。`
}

const finalPrompt = (u, v) => {
  const h = head(u)
  return `你是一份中文的加州律师考试笔记的定稿编辑。文件 ${h.file}（工作目录 ${ROOT}；${u.subjectName}，第 ${u.code} 章「${u.title}」，编号 ${h.codes}）已经修订过一轮，第二轮审稿又提了下面的意见。请逐条处理并定稿。

先读 content/AUTHORING.md，再读这个文件。

第二轮法律核对的意见（JSON）：
${JSON.stringify(v.law2?.findings ?? [])}

文字编辑的意见（JSON）：
${JSON.stringify(v.polish?.issues ?? [])}

处理规则：
- 法律问题：每一条先自己核实，意见正确就改正，不正确就不改并写明理由。改规则时，规则框的中英文表述、相关的例题、图和表要一起改，保持一致。联网只能访问 www.law.cornell.edu（用 WebFetch 或 curl）：联邦规则 /rules/fre/rule_803 、/rules/frcp/rule_12 ，法典 /uscode/text/28/1332 ，UCC /ucc/2/2-207 ，宪法注释 /constitution-conan/ ，最高法院判决 /supremecourt/text/304/64（卷号/页码），术语条目 /wex/hearsay 。其他网站（加州法院、Justia、leginfo、FindLaw、CourtListener、维基百科等）在这个环境里都打不开，不要尝试。
- 文字和图表方面的意见：合理的都采纳，改写时不改变法律内容。
- 不要删减已有的正确内容，不要引入新的错误。
- 改完后在 ${ROOT} 下运行：
  ${h.check}
  直到没有错误。
- 只修改这一个文件，不要运行 tools/build.mjs。

最后按要求的结构回复。`
}

const WRITE_SCHEMA = {
  type: 'object',
  properties: {
    chars: { type: 'number' },
    diagrams: { type: 'number' },
    examples: { type: 'number' },
    check_passed: { type: 'boolean' },
    corrections: { type: 'array', items: { type: 'string' }, description: '改正的旧笔记错误' },
    additions: { type: 'array', items: { type: 'string' }, description: '补充的旧笔记没有的内容' },
    unverified: { type: 'array', items: { type: 'string' }, description: '没有把握、需要复核的法律内容' },
  },
  required: ['chars', 'diagrams', 'check_passed', 'corrections', 'additions', 'unverified'],
}
const LAW_SCHEMA = {
  type: 'object',
  properties: {
    findings: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          quote: { type: 'string', description: '有问题的原文片段' },
          problem: { type: 'string' },
          fix: { type: 'string', description: '应当改成什么' },
          basis: { type: 'string', description: '依据：法条、判例或通说，是否查证过' },
          severity: { type: 'string', enum: ['high', 'medium', 'low'] },
          confidence: { type: 'string', enum: ['certain', 'likely', 'unsure'] },
        },
        required: ['quote', 'problem', 'fix', 'severity', 'confidence'],
      },
    },
    missing: {
      type: 'array',
      items: {
        type: 'object',
        properties: { topic: { type: 'string' }, rule: { type: 'string', description: '应当补充的规则内容' }, where: { type: 'string', description: '建议放在哪一节' } },
        required: ['topic', 'rule'],
      },
    },
  },
  required: ['findings', 'missing'],
}
const COVER_SCHEMA = {
  type: 'object',
  properties: {
    missing: {
      type: 'array',
      items: {
        type: 'object',
        properties: { source: { type: 'string', enum: ['old', 'drills'] }, item: { type: 'string', description: '缺失或被弱化的内容' }, where: { type: 'string', description: '建议补在哪里' } },
        required: ['source', 'item'],
      },
    },
    style: {
      type: 'array',
      items: { type: 'object', properties: { quote: { type: 'string' }, problem: { type: 'string' }, rewrite: { type: 'string' } }, required: ['quote', 'problem'] },
    },
    diagrams: { type: 'array', items: { type: 'object', properties: { issue: { type: 'string' }, suggestion: { type: 'string' } }, required: ['issue'] } },
    structure: { type: 'array', items: { type: 'string' } },
  },
  required: ['missing', 'style', 'diagrams', 'structure'],
}
const FIX_SCHEMA = {
  type: 'object',
  properties: {
    check_passed: { type: 'boolean' },
    law_fixed: { type: 'number' },
    content_restored: { type: 'number' },
    style_fixed: { type: 'number' },
    diagrams_changed: { type: 'number' },
    rejected: { type: 'array', items: { type: 'object', properties: { item: { type: 'string' }, reason: { type: 'string' } }, required: ['item', 'reason'] } },
    open_questions: { type: 'array', items: { type: 'string' }, description: '仍然存疑、需要人工复核的法律问题' },
    final_stats: { type: 'string', description: '检查脚本输出的统计行' },
  },
  required: ['check_passed', 'rejected', 'open_questions', 'final_stats'],
}

const VERIFY_SCHEMA = {
  type: 'object',
  properties: {
    findings: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          quote: { type: 'string', description: '有问题的原文片段' },
          problem: { type: 'string' },
          fix: { type: 'string', description: '应当改成什么' },
          basis: { type: 'string', description: '依据：法条、判例或通说，是否查证过' },
          severity: { type: 'string', enum: ['high', 'medium', 'low'] },
          source: { type: 'string', enum: ['own_review', 'drills', 'round1_unresolved', 'introduced_by_revision'] },
        },
        required: ['quote', 'problem', 'fix', 'severity'],
      },
    },
    drills_checked: { type: 'number', description: '核对过的刷题要点条数' },
    resolved_open_questions: { type: 'array', items: { type: 'string' }, description: '对存疑问题的结论' },
  },
  required: ['findings'],
}
const POLISH_SCHEMA = {
  type: 'object',
  properties: {
    issues: {
      type: 'array',
      items: {
        type: 'object',
        properties: { quote: { type: 'string' }, problem: { type: 'string' }, rewrite: { type: 'string' }, kind: { type: 'string', enum: ['style', 'repetition', 'clarity', 'structure', 'diagram'] } },
        required: ['quote', 'problem'],
      },
    },
    overall: { type: 'string', description: '一两句话的总体评价' },
  },
  required: ['issues'],
}
const FINAL_SCHEMA = {
  type: 'object',
  properties: {
    check_passed: { type: 'boolean' },
    law_fixed: { type: 'number' },
    style_fixed: { type: 'number' },
    rejected: { type: 'array', items: { type: 'object', properties: { item: { type: 'string' }, reason: { type: 'string' } }, required: ['item', 'reason'] } },
    open_questions: { type: 'array', items: { type: 'string' }, description: '仍然存疑、需要人工复核的法律问题' },
    final_stats: { type: 'string', description: '检查脚本输出的统计行' },
  },
  required: ['check_passed', 'rejected', 'open_questions', 'final_stats'],
}

const id = (u) => `${u.subject}/${u.name}`
const results = await pipeline(
  units,
  async (u) => {
    const w = WRITES[id(u)]
    if (!w) throw new Error(`no writer result: ${id(u)}`)
    return w
  },
  async (w, u) => {
    const d = DONE[id(u)] || {}
    if (d.law && d.cover) return { write: w, law: d.law, cover: d.cover }
    const [law, cover] = await parallel([
      () => d.law ? Promise.resolve(d.law) : agent(lawPrompt(u), { label: `law ${id(u)}`, phase: 'Review', schema: LAW_SCHEMA }),
      () => d.cover ? Promise.resolve(d.cover) : agent(coverPrompt(u), { label: `cover ${id(u)}`, phase: 'Review', schema: COVER_SCHEMA }),
    ])
    return { write: w, law, cover }
  },
  async (r, u) => {
    const d = DONE[id(u)] || {}
    if (d.law && d.cover && d.fix) return { ...r, fix: d.fix }
    const fix = await agent(fixPrompt(u, r), { label: `fix ${id(u)}`, phase: 'Fix', schema: FIX_SCHEMA })
    return { ...r, fix }
  },
  async (r, u) => {
    const d = DONE[id(u)] || {}
    if (d.law && d.cover && d.fix && d.verify && d.polish) return { ...r, law2: d.verify, polish: d.polish }
    const [law2, polish] = await parallel([
      () => agent(verifyPrompt(u, r), { label: `verify ${id(u)}`, phase: 'Verify', schema: VERIFY_SCHEMA }),
      () => agent(polishPrompt(u), { label: `polish ${id(u)}`, phase: 'Verify', schema: POLISH_SCHEMA }),
    ])
    return { ...r, law2, polish }
  },
  async (r, u) => {
    const n2 = (r.law2?.findings?.length ?? 0) + (r.polish?.issues?.length ?? 0)
    const fin = n2 ? await agent(finalPrompt(u, r), { label: `final ${id(u)}`, phase: 'Finalize', schema: FINAL_SCHEMA }) : null
    const law = r.law?.findings ?? []
    const law2 = r.law2?.findings ?? []
    return {
      unit: id(u),
      writer: { chars: r.write.chars, diagrams: r.write.diagrams, corrections: r.write.corrections, additions: r.write.additions },
      review: {
        law: law.length, high: law.filter((f) => f.severity === 'high').length, lawMissing: r.law?.missing?.length ?? null,
        coverMissing: r.cover?.missing?.length ?? null, style: r.cover?.style?.length ?? null, diagrams: r.cover?.diagrams?.length ?? null,
        lawReviewed: !!r.law, coverReviewed: !!r.cover,
      },
      fix: r.fix ?? null,
      verify: {
        lawReviewed: !!r.law2, law: law2.length, high: law2.filter((f) => f.severity === 'high').length,
        medium: law2.filter((f) => f.severity === 'medium').length,
        polishReviewed: !!r.polish, polish: r.polish?.issues?.length ?? null, overall: r.polish?.overall,
      },
      final: n2 ? fin : 'not needed',
      stats: fin?.final_stats || r.fix?.final_stats || null,
      open: (fin ? fin.open_questions : r.fix?.open_questions) ?? [],
      detail: false ? { law: r.law, cover: r.cover, law2: r.law2, polish: r.polish } : undefined,
    }
  },
)
const done = results.filter(Boolean)
log(`${done.length}/${units.length} units finished`)
return { finished: done.length, total: units.length, failed: units.filter((u, k) => !results[k]).map(id), units: done }
