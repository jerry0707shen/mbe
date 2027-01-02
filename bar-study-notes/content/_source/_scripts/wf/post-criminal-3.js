export const meta = {
  name: 'review-criminal-3',
  description: 'Review, fix, verify and finalize rewritten units of the bar notes (criminal, group 3)',
  phases: [
    { title: 'Review', detail: 'law accuracy and coverage/style reviewers per unit' },
    { title: 'Fix', detail: 'one editor per unit applies verified findings' },
    { title: 'Verify', detail: 'second law check against sources and drill points, plus a copy-editing read' },
    { title: 'Finalize', detail: 'apply second-round findings where any remain' },
  ],
}

const ROOT = '/home/user/mbe/bar-study-notes'
const units = [{"subject": "criminal", "subjectName": "刑法与刑事诉讼法", "name": "B-1", "chapter": "B", "code": "B", "title": "杀人罪", "en": "Homicide", "part": 1, "parts": 1, "codes": ["B.1", "B.1(a)", "B.1(b)", "B.2", "B.3", "B.3(a)", "B.3(b)", "B.4"], "continues": "", "oldChars": 9755, "drillChars": 13079}, {"subject": "criminal", "subjectName": "刑法与刑事诉讼法", "name": "C-3", "chapter": "C", "code": "C", "title": "其他犯罪", "en": "Other Crimes", "part": 3, "parts": 3, "codes": ["C.9", "C.10", "C.11"], "continues": "", "oldChars": 3272, "drillChars": 5538}, {"subject": "criminal", "subjectName": "刑法与刑事诉讼法", "name": "E-1", "chapter": "E", "code": "E", "title": "犯罪参与人", "en": "Parties to Crime", "part": 1, "parts": 1, "codes": ["E.1", "E.1(a)", "E.2", "E.3"], "continues": "", "oldChars": 6118, "drillChars": 10028}, {"subject": "criminal", "subjectName": "刑法与刑事诉讼法", "name": "G-1", "chapter": "G", "code": "G", "title": "逮捕、搜查与扣押（第四修正案）", "en": "Arrests, Searches, and Seizures (Fourth Amendment)", "part": 1, "parts": 2, "codes": ["G.1", "G.2", "G.3", "G.4", "G.5"], "continues": "", "oldChars": 9267, "drillChars": 7359}, {"subject": "criminal", "subjectName": "刑法与刑事诉讼法", "name": "I-1", "chapter": "I", "code": "I", "title": "获得律师帮助的权利", "en": "Right to the Assistance of Counsel", "part": 1, "parts": 1, "codes": ["I.1", "I.2", "I.3"], "continues": "", "oldChars": 4068, "drillChars": 2546}, {"subject": "criminal", "subjectName": "刑法与刑事诉讼法", "name": "L-1", "chapter": "L", "code": "L", "title": "公正审判与认罪答辩", "en": "Fair Trial and Guilty Pleas", "part": 1, "parts": 1, "codes": ["L.1", "L.2", "L.3", "L.4", "L.5", "L.6", "L.7"], "continues": "", "oldChars": 11485, "drillChars": 9446}, {"subject": "criminal", "subjectName": "刑法与刑事诉讼法", "name": "O-1", "chapter": "O", "code": "O", "title": "上诉与审判错误", "en": "Appeals and Trial Errors", "part": 1, "parts": 1, "codes": ["O.1", "O.2", "O.3"], "continues": "", "oldChars": 4436, "drillChars": 2157}]
const WRITES = {"criminal/B-1": {"chars": 26202, "diagrams": 22, "examples": 39, "check_passed": true, "corrections": ["刷题要点称“入室的唯一目的是打人或杀人时，加州适用合并原则排除重罪谋杀”，这一说法已过时：People v. Farley（2009）推翻了 People v. Wilson，Penal Code § 189 列举的重罪不适用合并限制。正文改为“少数法院合并、多数法院不合并”，加州框内写明 Chun 与 Farley 的分工。", "旧笔记把“持致命武器攻击不能作为基础重罪”放在“固有危险重罪”一步，并说成“按普通法”。真正的原因是合并限制（独立重罪要求），已移到合并一节，并据此解释俄罗斯轮盘案为何不能按重罪谋杀起诉。", "旧笔记把“刑事过失致死”列为与“轻率致死”并列的第四种非故意杀人，并写成“部分州承认”，表述含混。现改为：过错基础是轻率或刑事过失（各州最低要求不一，MBE 的普通法题目按刑事过失即可成立作答），另有轻罪致死和不合格的重罪致死两类不法行为致死。", "旧笔记写不完全自卫“同样将谋杀减轻”，没有说明并非各州都承认；已加限定，并补上 MPC § 3.09(2) 的不同处理（按轻率或过失的杀人罪处罚）以及它对挑起冲突者的适用。", "旧笔记称依致命武器规则陪审团“可直接推断杀人故意”，没有说明这只是允许性推断；已写明法官不得指示陪审团“法律推定”被告有杀人故意（见 N.1(b)）。", "旧笔记近因理论一栏笼统写“任何人造成的可预见死亡均负责”，与刷题要点的 Redline 规则不一致；现用四种情形的表分别写明：同伙被警察或被害人合法击毙的，多数州（含一部分近因理论州）不成立；同伙误杀同伙的，多数法院认定成立。", "旧对比表把普通法充分挑衅的合理性判断写成“纯客观合理人标准”，容易让人忽略四项条件中有两项是主观条件；正文和图写明两项针对挑衅、两项针对冷静期，各有一客观一主观。", "刷题要点中多处把“MPC”误替换成了“**谋杀（Murder）** 则将其归入……”“非预谋杀人（Manslaughter）抛弃了……”，意思不通；已按 MPC § 210.2、§ 210.3 的内容改写（MPC 不单列重伤故意；EMED 取消言词、冷静期和挑衅类别的限制）。", "刷题要点译名混乱且有误导（把 voluntary/involuntary manslaughter 译成“自愿/非自愿过失杀人”，另有“过失非预谋杀人”“堕落之心”“疏忽杀人罪”“激愤杀人”等）；全部统一为术语表译名：非预谋故意杀人、非故意杀人、过失杀人（仅指 MPC 的 negligent homicide）、极端漠视人命的谋杀，并在中国法对照中说明 manslaughter 不等于过失致人死亡。", "旧笔记 MPC 推定重罪写“以暴力实施的异常性交”，MPC 原文为“以暴力或暴力威胁”（by force or threat of force）；已改，并写明共七类、推定可以反驳。", "旧笔记结构性错误：五步排查的编号错乱（“1. 第四步”“2. 第五步”），代理理论与近因理论的表格被例题拆成两半，小标题用问句；已重排为“五项检查”流程图加各自小节。"], "additions": ["章首：普通法、分级州法、MPC 三套规则的适用顺序；杀人罪常用的因果规则（加速死亡、因被告制造的危险而引起的介入原因与独立介入原因）；一年零一天规则及 Rogers v. Tennessee；转移故意及预谋的一并转移；全章分类树和分析顺序流程图。", "B.1：活着出生规则与死亡的认定；不作为致死须有作为义务且仍须有恶意（法定报告义务例）；被害人同意的有效范围与动机和故意的区别；亲手致死、协助自杀、撤除维生治疗三分（Cruzan、Glucksberg、Vacco v. Quill、MPC § 210.5）；恶意预谋是技术概念，明示恶意与默示恶意。", "B.1(a)：重伤故意与轻微伤害故意的界限；谋杀未遂只接受杀人故意（含严格责任犯罪的未遂）及四种指控最低犯意的对比表；极端漠视人命的主观标准与客观标准之分、自愿醉态不能否定恶意、典型行为清单；试枪误杀、靶后游乐场（上诉审查证据充分性）、索表走火（权利主张只否定财产犯罪）、借保安之手（因果关系，不必借助转移故意）等例题。", "B.1(b)：willful、premeditated、deliberate 三词各自的含义，“看反思的程度而不是时间长短”，推断预谋的三类证据；设局挑衅构成一级谋杀及最初侵害人三种情形表；自愿醉态只能把一级降为二级；法定手段不能代替恶意；自拟法条把重罪谋杀列为较低等级时的处理；Schad v. Arizona（陪审团不必就预谋或重罪谋杀的理论达成一致）；MPC 不单列重伤故意、要求实际意识到风险。", "B.2：对基础重罪的抗辩（权利主张、占有人同意、胁迫）使重罪谋杀落空；固有危险的两种判断方法；候选基础重罪的核对表与“烧毁自己的建筑”的对照（法律不能）；以殴打为目的的入室是否合并的分歧；重罪持续期间的时间线，致命行为在重罪中而死亡在后仍成立；Redline 规则和四种情形对照表；重罪谋杀不成立时仍可按极端漠视人命定罪；Enmund 与 Tison 的案名和流程图；纽约式的积极抗辩；Whalen、Hunter、Harris 以及被害人事后才死亡的例外。", "B.3：激情不限于愤怒、合理人标准不因被告暴躁或醉酒而降低；告知事实的言词与单纯辱骂之分、通奸的几种变体、损坏财物不够；重新激起的挑衅（十日时间线）；杀死的不是挑衅者时的三种情形；Mullaney 与 Patterson 下的证明责任分配；刑事过失与普通过失的界限（塑料蛇、卸弹手枪、一拳致死三例）；轻罪致死规则的 malum in se 与 malum prohibitum 限制；驾车致死的三档；MPC 三种杀人罪的等级、废除轻罪致死规则、EMED 在言词、被害人、证明责任上的比较，以及其保留的客观一面。", "B.4：要件检验（Schmuck）、Fed. R. Crim. P. 31(c)、Keeble 标准、Stevenson（有一些证据即交陪审团）、Sansone 与 Hopper（区分要件须有争议）、死刑案件中的 Beck 与 Hopkins v. Reeves、Green 的默示无罪、Jackson v. Virginia 与 Rule 29；证据来源和证人多少无关的例题；检方也可以请求指示；把指示当作对证据评价的易错点。", "加州内容：§ 187 把杀害胎儿定为谋杀，§ 188 的明示与默示恶意及 People v. Watson，§ 194 的三年零一天推定，§ 189(d)(e)(f) 与 § 188(a)(3)，挑衅行为谋杀规则，People v. Chun 与 People v. Farley，§ 192 及 Berry、Beltran、Flannel，People v. Breverman 的主动指示义务。", "四处“与中国法的对照”（旧笔记本单元没有）：故意杀人罪不分级、故意伤害致人死亡与重伤故意谋杀、结果加重犯与重罪谋杀、实行过限、情节较轻与防卫过当、过失致人死亡与交通肇事、法院直接改判罪名与陪审团指示。", "图表：22 张图（分类树 2、流程 6、要件 2、并列比较 5、当事人关系 2、时间线 3、等级 2）和 7 张表；旧笔记只有一张加州总图和几张表。"], "unverified": ["MPC 条文在 Cornell LII 上查不到原文，按通行文本写，需对照原文复核：§ 210.2 的七类推定重罪及“可以反驳”；§ 210.3、§ 210.4 与谋杀、非预谋杀人、过失杀人分别为一级、二级、三级重罪；§ 210.5 促使自杀限于暴力、胁迫或欺骗；§ 2.08(2) 自愿醉态仍按轻率处理；§ 3.09(2)；EMED 的说服责任在检方（依 Patterson 案反对意见对 § 1.12 的描述）。", "加州法条和判例均未能核对原文（leginfo 与加州法院网站打不开）：Penal Code § 187、§ 188（含 (a)(3)）、§ 189(a)(d)(e)(f)、§ 192、§ 194（三年零一天的可反驳推定）；SB 1437 于 2019 年生效；People v. Watson、People v. Anderson、People v. Chun（仅在 Wex 条目中得到印证）、People v. Farley 推翻 People v. Wilson、挑衅行为谋杀规则、People v. Berry、People v. Beltran、People v. Flannel、People v. Breverman。", "州法院判例和“多数/少数”标签未能核对：Commonwealth v. Malone（俄罗斯轮盘，正文只称其为这类案件的代表）、Commonwealth v. Redline；代理理论为多数规则；同伙被合法击毙时多数州不成立而近因理论州不一；同伙误杀同伙多数法院认定成立；以殴打为目的的入室盗窃多数法院不合并；极端漠视人命要求被告实际意识到风险是多数规则（按刷题要点写）。", "N.Y. Penal Law § 125.25(3) 积极抗辩的各项条件（未能核对原文），以及“少数州”设有这一抗辩的说法。", "最初侵害人三种情形的自卫权恢复条件（尤其是先用非致命武力者“多数州当即恢复、少数州要求先尝试退避”）按刷题要点写，需与 F.4(a) 单元核对一致。", "轻罪致死规则的 malum in se 与 malum prohibitum 限制是“多数法院”的做法；“各州对非故意杀人最低要求轻率还是刑事过失不一”；“联邦法院和多数州只在当事人请求时才指示较轻罪名”；“多数州已废除或放宽一年零一天规则”；死亡认定的两项标准（按《统一死亡判定法》）。这些是按通说写的概括。", "权利主张否定抢劫故意的例题按刷题要点处理；部分州在抢劫罪中不承认权利主张抗辩，正文没有展开这一分歧。", "中国法部分：刑法第 232、233、234 条第 2 款、第 20 条第 2 款、第 263、236、115、133 条，以及第 239 条按刑法修正案（九）之后的表述（杀害被绑架人或故意伤害致其死亡为加重情节）；法院可改变指控罪名并应在判决前听取控辩双方意见，出自最高法院适用刑事诉讼法的解释，正文未写条文序号；“受嘱托杀人通常认定为情节较轻”是对司法实践的概括。", "交叉引用的编号都在提纲中存在，但对应单元是否确有所指内容需在全书验收时核对：M.1(a)（默示无罪）、M.2（基础重罪无罪后不得追诉重罪谋杀）、N.1(b)（推定）、N.1(c)（证据充分性标准）、F.1（胁迫）、D.2（法律不能）、C.10（放火罪的恶意）、C.5（推定破门）、A.6（预谋随故意转移）。", "篇幅 26202 字，约为旧笔记本单元的 2.7 倍，超过规范所说的 1.2 到 1.8 倍，原因是刷题要点（约 1.3 万字符、26 题）比旧笔记本身还长；与旧笔记加刷题要点的合计相比约为 1.1 倍。是否需要压缩请验收时判断。"]}, "criminal/C-3": {"chars": 13673, "diagrams": 12, "examples": 23, "check_passed": true, "corrections": ["绑架的定义：旧笔记把“非法拘禁 + 移动或藏匿”标为绑架的“普通法”定义，并说仓库勒赎案“普通法与 MPC 均构成绑架”。已改为：早期普通法的绑架要求把被害人强行带出本国（Wex kidnapping 词条已核对）；“拘禁 + 移动或藏匿”是现代多数规则，也是题目未给法条时的默认规则；仓库案按现代多数规则和 MPC 成立。", "属地管辖：旧笔记只写“任一要件发生在某州该州即可追诉”，未说明这是现代成文法和 MPC 的规则。已补明普通法只承认犯罪地（以结果定义的犯罪看结果发生地），隔州开枪案按普通法只由子弹击中被害人的内华达州管辖。", "MPC 绑架的四种目的：旧笔记写得过简。已按 MPC § 212.1 补全为：勒索赎金或酬金、或把被害人当作掩护或人质；便于实施任何重罪或事后逃跑；伤害被害人或他人身体、或恐吓被害人或他人；干扰政府职能或政治职能。行为要件中的“工作场所”改为“营业场所”（place of business）。", "推定持有：旧笔记写“只要被告对存放物品的地方拥有支配和控制即可”。已按 Henderson v. United States 改为“有支配该物品的能力和意图”，并写明仍须知道物品存在，仅仅能进入共用场所不够。", "骗保烧房例题：旧笔记称行为人为“房东”，且只以“不是他人的住宅”为由。已改为“房主”，并补明空置房屋本身也不是住宅，两项要件都欠缺。", "McFadden 规则：drill 材料把它写成“knowingly possess a CSA”的持有罪，并把途径一概括为“知道这东西犯法”。已按判决改为 21 U.S.C. § 841(a)(1) 下的明知要求，途径一是“知道该物质受联邦毒品法管制”（只知道受某种法律规制不够），途径二是知道使其成为类似物的特征。", "术语统一为词表译名：“实际占有”“推定的占有”改为“实际持有”“推定持有”；“烧毁（Burning）”改为“焚烧”，charring 用“烧焦”。"], "additions": ["C.9 结构：非法拘禁、绑架、加重绑架的包含关系（nest 图）；非法拘禁是被包含的较轻罪名及相应的陪审团指示（见 B.4）。", "C.9 拘禁与不法：拘禁的三类手段（物理阻隔、暴力或威胁、欺骗）；门未上锁不排除拘禁；只挡一条路或只是不让进入不是拘禁；普通法无最短时间要求；法律授权的情形（合法逮捕、父母管教、店主的调查性留置）；三类无效同意。", "C.9 事实认识错误的限制：假定事实如行为人所信，行为须合法（大衣例、养老院访客例）。", "C.9 绑架：三种定义对照表（早期普通法、现代多数规则、MPC）；加重绑架的四种情形及儿童无同意能力；MPC § 212.1 对“不法”的定义（暴力、威胁、欺骗；未满 14 岁或无行为能力者未经监护人同意）、等级与安全释放减等；MPC § 212.2 和 § 212.3 两个较轻罪名。", "C.9 附随移动规则：移动超出完成该罪所必需并明显增加被害人危险才另成立绑架；该限制只在伴有另一犯罪时适用；两栏对比图和两道例题。", "C.9 假绑架的罪名落点（敲诈勒索、诈骗取财未遂）及变式；绑架作为一般故意犯罪的后果（自愿醉态、事实认识错误）；绑架是重罪谋杀的基础重罪；绑架是持续犯。", "C.9 属地管辖：普通法的犯罪地规则；MPC § 1.03 的其他管辖根据（州外未遂、共谋的外显行为在本州、本州境内对他州犯罪的未遂/教唆/共谋、不履行本州法定义务）；杀人罪“结果”的含义；双重主权与 Heath v. Alabama 的事实；18 U.S.C. § 1201 及 24 小时可反驳推定；跨州劫车时间线图。", "C.9 易错点：拘禁不等于上锁；MPC 的目的要件不能套用到多数规则；侵权法与刑法非法拘禁的区别。", "C.10 恶意：技术含义与四级心态阶梯图；恶意犯罪在抗辩上同一般故意犯罪；撞断加油机例题（放火罪、极端漠视人命的谋杀、重罪谋杀）及树图；烟蒂例题（过失不成立）。", "C.10 焚烧、住宅、他人的：受热变色不够、爆炸引起火灾才算、因果关系、放火未遂；住宅与入室盗窃同义、暂时外出与长期空置、庭院内附属建筑、住商混合楼；房东、承租人、所有人三种情形；焚烧自宅的普通法轻罪（houseburning）；火势蔓延到邻居住宅。", "C.10 现代成文法与 MPC § 220.1 对照表（以毁坏为目的点火或引爆即成立、骗保、轻率焚烧罪）；MBE 题目常默认放火罪已扩及非住宅建筑；与重罪谋杀、法律不能的关系；恶意毁坏财物的细节和砸橱窗例题的完整分析。", "C.11 基础：持有型犯罪无结果要件、不涉及因果关系；处罚行为而非身份（Robinson v. California）；持有不要求所有权；实际、推定、共同持有的定义（Henderson v. United States）和三栏图；单纯在场或靠近不够，共用场所需要另外的证据；共同持有例题。", "C.11 自愿行为：MPC § 2.01(4) 的两种情形；立即丢弃或退回只是短暂接触；有机会终止而选择留下时持有成立，事后丢弃不能撤销；接过海洛因例题和时间线图。", "C.11 明知：对象是事实不是法律；不必知道是哪一种管制物质；故意视而不见；间接证据；Staples v. United States、Rehaif v. United States；“明知”适用于每一实质要件（见 A.5）；判断持有的流程图。", "C.11 管制物质类似物：21 U.S.C. §§ 802(32)、813、841(a)(1)；McFadden v. United States 的两条证明途径及树图；“浴盐”陪审团指示例题；持有并意图分销（特定故意）、买家不是贩卖罪共犯、持有未遂与事实不能。", "三个 :::ca 框：加州的绑架与非法拘禁（Cal. Penal Code §§ 236、237、207(a)、209、209(b)(2)，People v. Daniels）；加州的放火罪（§§ 451、452）；加州的持有毒品罪（Health & Safety Code §§ 11350、11377，可供使用的量，People v. Mijares、People v. Martin）。", "三个与中国法的对照：刑法第 238、239 条；第 114、115、275 条；第 348、128 条。", "全篇共 12 幅图、2 张表、23 道例题、8 个易错点。"], "unverified": ["MPC 条文：§ 212.2、§ 212.3、§ 220.1、§ 2.01(4)、§ 1.03 在 Cornell LII 上没有原文，按通说转述；只有 § 212.1 通过 Wex kidnapping 词条的引文核对过。", "加州部分全部无法查原文：Cal. Penal Code §§ 236、237、207(a)、209、209(b)(2)、451、452；Cal. Health & Safety Code §§ 11350、11377 及“可供使用的量”要件；判例要求 § 207 的移动达到相当距离；People v. Daniels 的附随移动标准；People v. Mijares、People v. Martin 的短暂持有抗辩及由被告以优势证据证明。", "中国刑法条文：第 238、239 条（含为索债扣押他人按非法拘禁处理）；第 114、115、275 条；第 348 条（海洛因、甲基苯丙胺十克以上的入罪数量）；第 128 条罪名。", "附随移动规则写成“多数法院”的规则（超出该罪所必需并明显增加危险），各州标准不一，需要复核表述。", "现代多数规则下“有移动即可、不问距离”的说法来自备考通说，部分州要求实质性移动。", "普通法属地管辖的犯罪地规则（杀人罪以致命打击落在被害人身上的地点为准）和绑架属于持续犯的说法，按通说写，没有找到可核对的原始出处。", "放火罪的几个普通法细节：住宅庭院内的附属建筑算住宅；承租人烧自己租住的房屋不成立；受热变色不算烧焦；自愿醉态不能否定恶意；“普通法没有拘禁最短时间”也属同类未核对的通说。", "“MBE 题目常默认放火罪已扩及住宅以外的建筑物”出自备考资料的提示，不是法律规则。", "现代成文法对放火罪心态和损害程度的概括（各州不一），以及恶意毁坏财物的恶意包括轻率、损坏即可。", "短暂接触（立即丢弃或退回）不成立持有：正文按 MPC § 2.01(4) 的逻辑和原题结论写成一般规则，但各法域不一，联邦多数上诉法院不承认独立的短暂持有抗辩。", "21 U.S.C. § 802(32) 的条文已核对，但三项之间用“or”连接；正文按通行解读写成“结构实质相似，并且药效实质相似或更强（或被宣称、意图具有）”，McFadden 没有就这一点作出裁决。"]}, "criminal/E-1": {"chars": 21343, "diagrams": 15, "examples": 31, "check_passed": true, "corrections": ["自然而可能的后果规则：旧笔记写共犯对正犯实施的“一切可以预见的犯罪”负责，范围过宽。改为：对正犯在实施目标罪过程中另外犯下的、可以合理预见的犯罪负责，与目标罪性质迥异的犯罪不归于共犯；并写明这是普通法和许多州的规则（Gonzales v. Duenas-Alvarez），联邦最高法院在 Rosemond 中未表态，MPC 不采。", "从知情推断故意：旧笔记把“所帮助的犯罪非常严重”写成确定的第三种例外。改为“部分法院认为”（Lauria 的附带意见、Backun 的少数立场），补上旧笔记漏掉的“交易量与正当需求明显不相称”因素（Direct Sales），并写明 MBE 按“单纯知情不够”作答。", "普通法四类参与人表：旧笔记只说事前从犯须正犯先被定罪。实际上这一限制适用于事前、事后两种从犯，不适用于二级正犯（Standefer 的历史叙述）。旧表把二级正犯限定为“在犯罪现场”，现补入推定在场（门外望风、街角接应），否则与旧笔记自己的银行抢劫例题（门外接应的朋友是二级正犯）矛盾。", "事后从犯的要件：旧笔记漏掉“帮助时重罪必须已经完成”（致命伤之后、死亡之前帮助逃走的，不是谋杀的事后从犯），目的要件只写“逃避逮捕、审判或定罪”；现补上完成要求，并按 18 U.S.C. § 3 补上“处罚”。", "刷题要点相互矛盾：CRL-0152 的对比称司机在劫匪到达安全地点前知情即为抢劫共犯，NCBE-058 的结论是警铃响起才知情的司机只是事后从犯。正文按 NCBE 题的结论写 MBE 的通常处理，把“抢劫持续到暂时安全的地方”写成加州（People v. Cooper）和部分联邦法院的不同规则。", "刷题要点把“向卧底杀手付定金”与朝尸体开枪等并列为一律成立未遂。改为：对方是卧底属于事实不能，但付定金是否已达未遂取决于标准，按 MPC 可以构成实质步骤（与 D.5 的写法一致）。", "旧例题“路人捡起劫匪掉落的手表构成收受赃物罪”保留原结论，补充说明有的法域把拾得并据为己有按盗窃处理。", "旧笔记“帮助不论大小”的表述容易被理解为无效的帮助也算：现区分“帮助不必是必要条件”（Tally）与“暗中帮助且完全无效”（普通法不成立共犯，MPC § 2.06(3)(a)(ii) 成立）。"], "additions": ["章首：三种参与身份总览图；共犯责任、共谋、教唆三栏对照表（旧表只有共犯与共谋两栏三行）；六步分析顺序。", "E.1 派生责任：正犯未着手时不成立共犯，MPC § 5.01(3) 按未遂处理；雇凶案补充 MPC § 5.05(3)（未遂与共谋只能定一罪）。", "E.1 行为要件：帮助不必是必要条件、不必为正犯所知（State ex rel. Attorney General v. Tally）；促成一个要件即可（Rosemond）；鼓励必须传达给正犯；“够与不够”对照图。", "E.1 在场与不作为：按事先约定到场即为鼓励（Hicks v. United States）；负有法律义务而故意不阻止构成不作为的帮助（MPC § 2.06(3)(a)(iii)），并与 A.2 的五种义务来源衔接。", "E.1 双重故意：Peoni / Nye & Nissen 的表述；Rosemond 的“事先知情、来得及退出”要求；假意参与者不是共犯（Wilson v. People，新增例题“帮同伙翻窗后报警”）。", "E.1 知情与故意：少数立场（Backun）、纽约便利犯罪罪（N.Y. Penal Law § 115.00）、Rosemond 对枪店老板问题不表态；Lauria / Direct Sales 的四项推断因素及判断流程图。", "E.1 轻率与过失犯罪的共犯：State v. McVay、MPC § 2.06(4)；未遂和共谋不存在过失形态的对比。", "E.1 责任范围：范围嵌套图；废除重罪谋杀的法域（People v. Aaron）下仍可依极端漠视人命加共犯规则定谋杀；MPC 对抢劫参与者的可反驳推定；与 Pinkerton 责任的对照表。", "E.1 不成立共犯的人：MPC § 2.06(6)、Gebardi、Abuelhawa；与 Wharton 规则的区别。", "E.1 正犯未被定罪或罪名不同：Standefer v. United States、18 U.S.C. § 2、MPC § 2.06(7)；“正犯的处境对共犯责任的影响”表；假意配合的正犯（State v. Hayes）；共犯罪责可重于或轻于正犯；MPC § 2.06(5)。", "E.1(a)：MPC § 2.06(6)(c)；退出判断流程图；退出不影响已成立的共谋和教唆；与 MPC 未遂、教唆、共谋的放弃抗辩的区别。", "E.2：推定在场；普通法的五项程序后果；现代法的处理（18 U.S.C. § 2、按正犯起诉可依帮助犯理论证明、Bollenbach）；无辜代理人的法条依据（18 U.S.C. § 2(b)、MPC § 2.06(2)(a)）、三种类型、未遂（MPC § 5.01(2)(g)）；实施者只有较轻心态的情形；四先例对照表；四张关系图和流程图。", "E.3：重罪须已完成；联邦法不限于重罪；联邦刑罚（正犯最高刑的二分之一，最高 15 年）；不能既是正犯或共犯又是事后从犯；近亲属豁免；MPC § 242.3；隐瞒重罪罪（18 U.S.C. § 4）和私了犯罪罪；接应司机判断流程图及法域分歧；相邻罪名对照表。", "加州框四个（旧笔记本章没有加州内容）：Cal. Penal Code §§ 30、31、971、1111、188(a)(3)，People v. Beeman；CALCRIM No. 401 的退出要求；§§ 32、33、972 和 People v. Cooper。", "中国法对照三处：共同犯罪的主从犯与实行过限、共同过失不以共同犯罪论处；间接正犯；窝藏包庇罪等（刑法第 25 至 29、307、310、312 条）。", "刷题要点并入的新例题：朝尸体开枪的杀手、没有用上的撬棍、暗中撬门没有撬开、围观头目行凶、殴打中的喊声与事后的催促、高价出租的铺面、磨除指纹的手术、植发的技师、已经废除重罪谋杀的州、悬崖边的计划、买方与行贿人、谷仓里的马鞍、不知情的朋友与未成年女孩、珠宝店外等候的女友、警铃响起时才知情的司机。"], "unverified": ["加州法全部凭通说写，未能查原文：Cal. Penal Code § 30（两类参与人）、§ 31（含唆使不满 14 岁儿童或精神上无能力者、胁迫他人犯罪者为正犯）、§ 32、§ 33（5,000 美元、一年郡监狱、§ 1170(h)、可并处）、§ 971、§ 972、§ 1111（共犯证言须印证）、§ 188(a)(3)（2019 年生效，自然而可能的后果规则不再适用于谋杀）。", "加州判例和陪审团指示凭记忆：People v. Beeman（帮助犯须有便利犯罪的故意）、People v. Cooper（就帮助犯责任而言抢劫持续到赃物到达暂时安全的地方）、CALCRIM No. 401 的退出两要件及检方须排除合理怀疑地证明未退出。", "MPC 条文 LII 上没有，凭记忆转述：§ 2.06(2)(a)、(3)(a)(ii)(iii)、(4)、(5)、(6)、(7)，§ 5.01(2)(g)、§ 5.01(3)，§ 5.05(3)，§ 242.3，§ 210.2(1)(b) 的推定。", "州法院和下级联邦法院判例凭记忆引用，未核对原文：State ex rel. Attorney General v. Tally、United States v. Peoni、Backun v. United States、People v. Lauria、State v. McVay、Wilson v. People（含例题所用的翻气窗后报警的事实）、State v. Hayes、People v. Aaron；N.Y. Penal Law § 115.00 的构成要件。", "接应司机的法域分歧：正文写“传统规则以暴力取财完成为界，MBE 通常按此作答；加州和一些联邦法院认为抢劫持续到暂时安全的地方”。前半句的依据只有一道 NCBE 题，联邦法院的“逃离阶段属于抢劫”一说凭记忆。另外 content/criminal/C-1.md 第 829、840 行倾向于“逃离阶段未结束时提供帮助仍可成立共犯”，与本章的主次写法不完全一致，建议统一。", "“多数法域承认轻率或过失犯罪（如非故意杀人）的共犯”沿用旧笔记的多数与少数划分，未找到可核对的原始资料。", "事后从犯的细节：普通法上妻子窝藏丈夫不构成、部分州豁免近亲属；致命伤之后死亡之前提供帮助的人“至多是伤害重罪的事后从犯”（前半句有 Wex 依据，后半句是推论）。", "路人捡走劫匪掉落的手表定收受赃物罪是旧笔记的结论；严格说部分法域要求从他人处收受，可能按盗窃处理，正文已加限定语。", "“雇主向卧底杀手付定金按 MPC 可以构成实质步骤”各州判例不一，正文用了“可以”。", "中国法条文编号凭记忆：刑法第 25 条至第 29 条、第 307 条第 2 款、第 310 条（含第 2 款事前通谋）、第 312 条。", "检查范围说明：本章按任务给定的命令（不带 --english）检查通过，无错误无提示。写作期间仓库新增了 content/ENGLISH.md 和 --english 检查；本章目前只有规则框的英文规则句和术语括注，#### 英文名、正文英文规则句、:::ca 英文行和图表英文尚未补，带 --english 会报错，留待补英文的步骤处理。"]}, "criminal/G-1": {"chars": 33749, "diagrams": 20, "examples": 37, "check_passed": true, "corrections": ["旧笔记把 Terry 拦截的合理怀疑写成怀疑犯罪“正在发生”，过窄。改为：正在或即将发生的犯罪，以及已经完成的重罪（United States v. Hensley，含依其他警局通报拦截）。", "旧笔记把“无合理隐私期待的 8 类情形”列在申请资格（G.1）之下。这是“是否构成搜查”的问题，已移到 G.2，并在 G.1 说明：对任何人都不构成搜查的行为，被告无从挑战。", "旧笔记和做题记录把手机位置记录写成“长期/多日 CSLI”“七天以上”才受保护。按 Chatrie v. United States（2026 年 6 月 29 日，已在 LII 核对判决原文）更新：调取手机位置信息即构成搜查，时间长短不是标准（该案为两小时的谷歌位置历史），第三方原则不适用；地理围栏令状是否符合相当理由和特定性，发回下级法院。", "做题记录称黑客第二次入侵因“违反联邦拦截法”而排除。排除的理由是黑客已成为政府代理人、属于无令状的政府搜查，该说法没有依据，未采用。", "做题记录写 Minnesota v. Carter 的被告停留“2.5 小时”，旧笔记例题写“3 个小时”，两处不一致。例题保留三小时的假设事实，正文注明 Carter 案约两个半小时。", "旧笔记关于私人搜查“不适用第四修正案排除”的表述含糊。改为：私人自行实施的搜查根本不受第四修正案约束（不等于搜查合法，搜查者可能承担民刑事责任），并写明政府代理人和“警察不得超出私人搜查范围”两项限制。", "旧笔记例题写“甲起诉要求驳回”。改为被告提出驳回起诉的动议、法院驳回该动议；并区分违法逮捕的两种后果（不影响审判权；排除由其取得的证据）。", "旧笔记只写“在嫌疑人自己家里逮捕需要逮捕令”。补足 Payton 的两个条件：该处是嫌疑人的住所，并且有理由相信他此刻在屋内；钉木板空屋的例题按此分析，同时说明空置房屋不等于遗弃。", "旧笔记把“除非出于一时兴起或任性，否则可以随时请求提供信息”写成一般规则。改为注明这是纽约州 People v. De Bour 的州法标准；联邦标准下自愿接触不需要任何怀疑。", "旧笔记“无令搜查例外”表把拦截和拍身的依据合写在一行。改为两项各自独立的合理怀疑（拦截：涉及犯罪；拍身：持械并且危险），并按大纲 G.7 至 G.14 的节重新对应，补上特殊需要一行。", "旧笔记把“公共道路上的行踪无隐私期待”写成没有限制的规则。改为：限于对一段行程的信标跟踪（Knotts）；在车上安装 GPS 依物理侵入检验构成搜查（Jones），信标进入住宅后的监测构成搜查（Karo），手机位置记录另有规则。"], "additions": ["章首：第四修正案条文的两个分句及其关系；通过第十四修正案适用于各州（Wolf、Mapp）；搜查、对物扣押（Jacobsen）、对人扣押的定义；四步分析顺序图；依据等级的阶梯图；令状三要件与 Franks；按 G.7 至 G.14 列出的令状例外一览表；与中国法的对照。", "G.1 政府行为：公职人员（T.L.O.）；政府代理人的判断（Skinner 及下级法院的两点考虑）；私人搜查后警察查看的范围限制（Jacobsen、Walter）及现场化学检测；保安人员的身份；域外适用的限度（Verdugo-Urquidez）。", "G.1 申请资格：资格是实体问题、证明责任在被告（Rakas、Byrd、Rawlings）；旅馆住客（Stoner）、偷车人、社交访客（Carter 各意见）、Byrd 未决的欺诈租车问题；违法窃听时的资格（Alderman，已核对）；已被否定的资格理论（合法在场、搜查目标、自动资格 Salvucci、共谋者 Padilla、共同被告 Alderman）；Payner；Simmons 及弹劾问题；遗弃须出于自愿；车内乘客三个对象的对照图。", "G.2：Katz 两要件；Jones 说明两项检验并存；默示许可与 knock and talk、Collins、Grady；Kyllo 三要素；Dunn 四因素及该案事实；Dow Chemical；Knotts 与 Karo；Bond（捏摸行李）；Riley v. California（手机数据）；Carpenter 的理由和保留范围（实时定位、基站转储）；Chatrie 的三点结论；错付信任（Hoffa、Lewis、White）及与第六修正案的关系；Place 的扣押限制（90 分钟）；Florida v. Harris；人身检查（Schmerber、Skinner、King）；“相邻事实的不同结论”对照表。", "G.3：扣押成立的两条途径（Hodari D.、Torres 及其持续时间、Brower、County of Sacramento v. Lewis、Chesternut）；相当理由的定义（Beck、Gates）、客观标准（Devenpeck）、线人信息、认错人的逮捕（Hill v. California，已核对）、Ybarra；Atwater 及“当面实施”问题、Moore；Gerstein/McLaughlin 的 48 小时规则及时间线；Santana、Welsh、Lange、Olson；武力使用（Graham、Garner、Barnes v. Felix 2025）；Alvarez-Machain、Crews、Lopez-Mendoza（已核对）；Brown v. Illinois 的因素；New York v. Harris；Utah v. Strieff（已核对）。", "G.4：Mendenhall 标准及扣押的迹象、Bostick/Delgado 的“拒绝并结束接触”标准、Drayton；合理怀疑的判断方法（Cortez、Arvizu、Sokolow）；匿名举报三案对照（J.L.、Alabama v. White、Navarette）与 Adams；拦截时间（Sharpe）；对物品的短暂扣留（Place，已核对）；Hiibel；事实上的逮捕（Hayes、Dunaway、Royer）；Berkemer；Sibron、Ybarra；Terry 原案事实的例题；扣押成立时间与丢弃物的时间线。", "G.5：Prouse、Heien（合理的法律错误）、Glover（吊销驾照车主的推断）、Navarette；Whren 排除的三项考虑及平等保护条款；Mimms/Wilson、Johnson（拍身及无关提问）、Long（车厢内的武器检查）；Rodriguez 对拦停任务的界定与时间线；Robinette；Knowles 与 Atwater 的对照；搜车的四条依据；乘客两种主张的区分。", "五个加州提示框：证据求真条款与申请资格（In re Lance W.、People v. Martin、§ 1538.5）；加州宪法隐私与 CalECPA；§ 836、Ramey、§ 825、People v. McKay；In re Tony C.、People v. Souza、Kolender；Veh. Code § 2806.5 与种族定性禁令。", "与中国法的对照四处（章首、G.2、G.3、G.4）：搜查证和逮捕的批准主体、扣押的用语、非法证据排除规则、技术侦查、拘留与批捕期限、当场盘问与继续盘问。", "图 20 张（树 2、流程 6、阶梯 1、时间线 4、分栏 6、嵌套 1）、表 4 张、例题 37 个、易错点 21 个。"], "unverified": ["加州法全部未能核对原文（环境只能访问 Cornell LII），按通说写成，需复核：Cal. Const. art. I, § 28(f)(2)（证据求真条款的现行条款号及“两院各三分之二”的表述）、In re Lance W.、People v. Martin、Cal. Penal Code § 1538.5。", "Cal. Const. art. I, §§ 1、13；People v. Krivda；CalECPA（Cal. Penal Code § 1546 以下）的令状要求、排除救济，以及“以三分之二多数通过故不受证据求真条款限制”的说法。", "Cal. Penal Code § 836 的三种情形及家庭暴力等例外；People v. Ramey 与 Ramey warrant 的含义；§ 825 的 48 小时及“星期日和法定假日不计入”；People v. McKay 的结论。", "In re Tony C.、People v. Souza 的表述；原 Cal. Penal Code § 647(e) 与 Kolender v. Lawson（Kolender 已在 LII 核对）；“加州现在没有要求被拦截者说出姓名的一般性法律”这一判断。", "Cal. Veh. Code § 2806.5（2024 年生效、说明拦停理由及例外）的具体用语；Cal. Penal Code § 13519.4 与拦停数据上报制度。", "纽约州 People v. De Bour 四级标准的表述（州法，未核对原文）。", "中国法条号和内容需复核：《宪法》第 37、39、40 条；2018 年《刑事诉讼法》第 56、58、80、82、91、138、150 条；《人民警察法》第 9 条（24 小时、延长至 48 小时）；《居民身份证法》第 15 条；以及“搜查证由侦查机关负责人签发”“调取记录由侦查机关自行决定”的概括。", "属于下级法院多数意见或最高法院未决问题、正文已按此表述但需复核：政府代理人的两点考虑；排除听证上的证言能否用于弹劾（Simmons 之后未决）；被捕人本人能否援引 Steagald；乘客带下车的随身包按人身的延伸对待（Houghton 未决，仅 Breyer 协同意见，做题记录采此结论）；社交访客的资格（Carter 各意见的合计，不是判决）。", "Minnesota v. Carter 中“约两个半小时”：LII 文本此处字符缺损，按通行引述写成。", "以下判例的事实和结论凭记忆写成，本次没有重新调阅原文：Stoner、Grady、County of Sacramento v. Lewis、Brower、Dow Chemical、Hoffa、Lewis、White、Dionisio、Mara、Schmerber、Skinner、King、Graham、Alvarez-Machain、Brown v. Illinois、Sibron、Adams、Cortez、Arvizu、Sokolow、Robinette、Welsh、Verdugo-Urquidez、Draper、Beck、Wolf、Mapp、Franks、T.L.O.、Delgado。", "Chatrie v. United States（No. 25-112，2026 年 6 月 29 日）是新判例，正文依 LII 上的判决全文写成；其后下级法院的发回审理结果以及各辅导机构对该案的归纳尚无从核对。", "（格式事项）检查通过，剩 1 条提示：第 1150 行的“显而易见”出自术语表规定的译名“立即显而易见（immediately apparent）”，同章 G-2.md 也用这一译名，故保留。", "（格式事项）本文件按任务指定的 AUTHORING.md 写成，检查命令不带 --english。项目里后来新增的 content/ENGLISH.md（#### 英文小标题、正文英文规则句、图表英文）没有套用；同章的 G-2.md 已带英文小标题，两个文件在这一点上暂不一致，留待“全书补英文”一步处理。"]}, "criminal/I-1": {"chars": 24091, "diagrams": 15, "examples": 23, "check_passed": true, "corrections": ["I.1 对照表称第六修正案律师权“附着后自动存在，无需另外援引”，容易读成警察不得再接触被告。已改为：权利的存在不以请求为条件，但 Montejo v. Louisiana（2009，推翻 Michigan v. Jackson）之后警察可以主动接触已被指控、已有律师的被告，宣读 Miranda 警告后取得的有效放弃即可（Patterson v. Illinois）；被告要阻止讯问，仍须在讯问中明确要求律师。为此加了例题和易错点。", "I.2 把 McCoy v. Louisiana（律师不顾明确反对承认有罪）列为“推定不利影响的三大例外”之一，刷题要点又把它归在 Cronic 名下。McCoy 不是无效帮助的主张，侵害的是被告的自主权，属于结构性错误，不适用 Strickland 或 Cronic；它以被告明确反对为前提，被告沉默时按 Florida v. Nixon 回到 Strickland 检验。已单独成段并在图中另列一栏。", "I.2 的“三大例外”漏掉了 United States v. Cronic 本身的三种情形（关键阶段完全没有律师、完全没有对抗、任何律师都无法有效辩护的环境），已补上，并写明其范围很窄（Bell v. Cone；Cronic 本案并未推定）。", "I.2 称两项要件均证明后“判决必须撤销，被告获得重新审判”，过于绝对。已改为救济与受损害的范围相当：重新审判、重新量刑、撤销认罪答辩、恢复上诉机会，或者命令检方重新提出要约并由法院裁量如何处理原判决（Lafler v. Cooper）。", "I.2 称“实际利益冲突且影响表现，通常推定不利影响”，不完整。已区分两种情形：及时异议而法院置之不理的，定罪自动撤销（Holloway v. Arkansas）；没有异议的，被告须证明实际冲突并且冲突对律师表现有不利影响，才推定不利影响，仅有冲突的可能性不够（Cuyler v. Sullivan；Mickens v. Taylor）。", "I.3 例题标题写“小学学历”，正文写“初中未毕业”，前后矛盾。已统一为初中没有毕业。", "I.3 把“法官未作说明则放弃无效”写成绝对规则。已改为：宪法不要求固定的告知词（Iowa v. Tovar），审查的是整个记录能否证明放弃出于明知和明智；直接上诉时记录须显示有效放弃，附带攻击时由被告负证明责任。原例题保留，并在事实中写明记录里别无其他内容显示被告了解风险。", "刷题要点把“贫困被告无权指定指派律师”当作 Caplin & Drysdale 的判旨。该案判的是被告无权动用应当没收的财产支付律师费；正文改以 Gonzalez-Lopez 和 Morris v. Slappy 说明指派律师没有选择权，把 Caplin & Drysdale 放回律师费来源的问题。", "刷题要点把“律师睡着”列为 Cronic 案的情形。最高法院没有这样判，这是下级法院对 Cronic 第一类情形的适用，正文已注明。"], "additions": ["篇幅说明：成稿 24,091 字，约为旧笔记正文的 2.5 倍（连同刷题要点约 1.6 倍），超出规范所说的一般范围。旧笔记本单元只有一张对照表和若干要点，三节涉及的主导判例大多没有展开，所以补充较多。另外，同目录下已有的 H-1.md 对 H.4 讲得很细，I.1 与它有重叠，已删去与 H.4 重复的 Cobb 例题并改用交叉引用，重叠部分是否再压缩可由统稿决定。", "章首：全章结构图和六步分析顺序。", "I.1 第五修正案律师权：援引须明确（Davis）、不能在羁押讯问以外预先援引（McNeil）、Edwards 禁令的三个特点（Roberson、Minnick）、两种解除方式（Bradshaw；Shatzer 的 14 天）、律师来电未转告不影响放弃（Moran v. Burbine）、违反后可用于弹劾（Harris v. New York）。", "I.1 第六修正案律师权：指派律师的范围（Gideon、Argersinger、Scott、Shelton）、附着的时点（Kirby、Rothgery）及附着与关键阶段的区别、Blockburger 检验与 Texas v. Cobb、关键阶段与非关键阶段的分类（Wade、Gilbert、Kirby、Ash、Coleman、Gerstein、Hamilton、Mempa、Estelle v. Smith）以及辨认阶段违反的两层后果。", "I.1 定罪以后的程序：第一次当然上诉（Douglas、Evitts）、裁量上诉（Ross v. Moffitt）、附带程序（Pennsylvania v. Finley）、缓刑和假释撤销（Gagnon v. Scarpelli）、少年程序（In re Gault）。", "I.1 指控之后的讯问与线人：Massiah 标准与 Miranda“讯问”的区别、Fellers、Henry 与 Kuhlmann 的主动被动之分、政府代理人要件、Maine v. Moulton、Montejo 与 Patterson、Kansas v. Ventris 的弹劾例外、Nix v. Williams、无害错误审查；新增“牢房里的线人”“已有律师的被告接受讯问”两个例题和判断流程图。", "I.1 大陪审团：Hurtado（不适用于各州）、联邦大陪审团 16 至 23 人及 12 人同意、Rule 6(d)(1) 在场人员、Mandujano 与 Conn v. Gabbert、United States v. Washington、United States v. Williams（不必出示开脱性证据）、FRE 1101(c)(d)(2)、证人不负保密义务；新增例题和对照图。", "I.2 Strickland 检验的细节：适用范围（含第一次上诉 Evitts；无宪法律师权的程序无此主张 Torna）、两要件可任意先后、通常在附带程序提出（Massaro）、高度尊重与调查义务、构成与不构成缺陷的类型（Wiggins、Rompilla、Hinton、Kimmelman、Jones v. Barnes、Nix v. Whiteside）、不利影响的证明程度（Harrington v. Richter）及各阶段含义与救济对照表（Glover、Smith v. Robbins 等）。", "I.2 认罪阶段：Hill v. Lockhart 标准、Padilla 的明确与不明确两档义务、Rule 11(b)(1)(O)、Lee v. United States、Frye 与 Lafler 的四项证明内容和救济；新增 Lee、Frye、Lafler 三个例题和两步审查图。", "I.2 推定不利影响：Cronic 三类情形及其限制（Bell v. Cone）、法院妨碍律师帮助（Geders、Herring、Perry v. Leeke）、Flores-Ortega 与 Garza、Weaver v. Massachusetts；利益冲突的 Holloway、Cuyler、Mickens、Wheat 和 Rule 44(c)；被告与律师的决定权分配（McCoy、Florida v. Nixon、Jones v. Barnes）；新增 Cronic、Garza、共同代理三个例题。", "I.3：行使自行辩护权的四个条件、Johnson v. Zerbst 与 Carnley v. Cochran、Iowa v. Tovar、放弃的自愿性、Godinez v. Moran、请求的及时性、直接上诉无自行辩护权（Martinez）、因扰乱法庭而终止、备位律师的两条界线与无权要求混合代理（McKaskle v. Wiggins）、自行辩护者不得主张无效帮助、两个方向的结构性错误；新增备位律师例题和三张图。", "I.3 选择律师的权利：Wheat 的限制、Gonzalez-Lopez（结构性错误）、Caplin & Drysdale、Monsanto、Luis v. United States、Morris v. Slappy、更换指派律师的正当理由；新增 Gonzalez-Lopez 例题和对照图。", "三节各加了加州框和中国法对照框（旧笔记本单元没有这两类内容）。"], "unverified": ["加州法条和判例均无法联网核对，按通说写：Cal. Welf. & Inst. Code § 625.6（17 岁及以下未成年人羁押讯问前须与律师商量、不得放弃、违反只作为可采性的考虑因素）。", "Cal. Penal Code § 939.6(b)（大陪审团原则上只接受审判中可采的证据）、§ 939.71（检察官须告知开脱性证据），以及“加州重罪多数以检察官起诉书加预审听证起诉”的表述。", "People v. Ledesma、People v. Mendoza Tello、Cal. Const. art. I, § 15（加州无效帮助标准及应通过人身保护令提出）；Cal. Penal Code § 1016.5、§ 1016.3、§ 1473.7 的内容和条号。", "People v. Marsden、People v. Ortiz、People v. Windham（裁量因素的列举）、People v. Johnson（加州采纳 Edwards 标准）的判旨。", "中国法部分未核对原文：《刑事诉讼法》（2018）第 33、34、35、45、120、238、278 条的条号和内容；最高法司法解释关于应当指派辩护的案件中被告人拒绝指派律师的处理规则（正文未写条号）。", "正文标为下级法院做法、未查到最高法院判例的几处：律师在审判中睡着适用 Cronic 推定；自行辩护请求须在审判开始前提出、之后由法院裁量；一时牢骚不算明确请求；更换指派律师的“正当理由”标准（利益冲突、沟通完全破裂、无法调和的分歧）；现任律师不合格时迫使被告二选一不算自愿放弃；驱逐出境以外的附随后果一般不要求律师主动告知。", "大陪审团部分两处按通说写、未找到直接的原始出处：被调查的人无权到场或提出证据；联邦实务允许证人到室外与律师商量（仅见于 Mandujano 判决对事实的描述）。", "Montejo、Rothgery、Shatzer、Padilla、Indiana v. Edwards、Gonzalez-Lopez、Kansas v. Ventris、Harrington v. Richter 等在 Cornell LII 上只取到判决提要（syllabus），据此核对了判旨，没有通读全文。", "Hurtado v. California 只核对了部分原文，“大陪审团起诉的要求不适用于各州”按通说表述。", "例题中的数字除 Cronic（25 天、四年多）、Lafler（51 至 85 个月、185 至 360 个月）、Frye（90 天、三年）、Lee（十三岁来美、三十多年）取自判决外，其余（如要约十天有效、讯问间隔两小时）是为说明规则设定的事实。"]}, "criminal/L-1": {"chars": 53969, "diagrams": 30, "examples": 52, "check_passed": true, "corrections": ["L.1 陪审团审判权的门槛：旧笔记写“可判六个月以上”即享有陪审团审判权。改为法定最高刑“超过 6 个月”才是严重犯罪，正好 6 个月仍属轻微犯罪（Baldwin、Blanton），并写明看的是法定最高刑而不是实际判处的刑期。", "L.1 一致裁决：旧笔记把“6 人和 12 人陪审团都必须一致”一并归于 2020 年的判决。改为：6 人陪审团必须一致出自 Burch v. Louisiana（1979）；Ramos v. Louisiana（2020）确立的是州法院对严重犯罪定罪须一致裁决；并补 Edwards v. Vannoy（Ramos 不溯及已生效的判决）。", "L.1 Apprendi 规则的“先前定罪”例外：按 Erlinger v. United States（2024）收窄，只限于曾被定罪这一事实本身；前罪是否发生在不同场合等事实须由陪审团认定。", "L.2 Batson 第二步：旧笔记写检方的理由“必须真实、中立”。按 Purkett v. Elem 改为第二步只要求理由表面中立、不要求有说服力；理由是否真实（是否借口）属于第三步，说服责任始终在提出异议的一方。", "L.4 Bruton 规则：刷题要点的图用“同牢狱友转述共同被告的供述”作例子。对狱友私下说的话不是证言性陈述，Crawford 之后下级法院普遍认为不适用 Bruton；图改为警探转述共同被告向警方所作的供述，并加了一条易错点说明。", "L.6 认罪答辩的告知事项：旧笔记把“强制程序传唤证人的权利”与 Boykin 的三项权利并列为宪法要求，并说漏告一项答辩即无效。改为 Boykin 只列不自证其罪、陪审团审判、对质三项，其余告知事项出自 Fed. R. Crim. P. 11(b)；是否明知自愿看记录整体，偏离 Rule 11 的适用 11(h) 无害错误和 Dominguez Benitez 的标准。", "L.6 认罪阶段的律师无效帮助：旧笔记对损害一律用 Hill 标准（若无错误就不会认罪而会要求审判）。改为分情形：律师没有转告认罪条件或者错误建议拒绝的，适用 Missouri v. Frye、Lafler v. Cooper 的标准。", "L.7 智力障碍与死刑：刷题要点把智商 70 分当作固定分界线。按 Hall v. Florida、Moore v. Texas 改为必须考虑测量误差并依临床标准判断，另补适应能力缺陷、发育期发病两项要件。"], "additions": ["章首：全章结构图、刑事程序阶段时间线、各项权利的宪法依据与违反后果总表、分析顺序；新增“其他审判保障”一段，包括迅速审判（Marion、Lovasco、Barker 四因素、Doggett、Brillon、Strunk、Betterman、《迅速审判法》30 天和 70 天）、公开审判（Waller、Presley、Weaver）、公正法官（Tumey、Williams v. Pennsylvania）、被告作证与提出辩护的权利（Rock、Washington v. Texas、Chambers、Holmes）、囚服与戒具（Estelle v. Williams、Deck）。", "L.1：Blanton、Lewis（数罪不累加）、刑事藐视法庭（Bloom、Codispoti）、少年程序（McKeiver）；人数与一致（Williams v. Florida、Ballew、Burch、Ramos、Apodaca、Edwards v. Vannoy）；对犯罪手段不必一致（Schad、Richardson v. United States）；放弃陪审团须检方和法院同意（Singer、Rule 23）；Rule 31；Apprendi 体系（Blakely、Alleyne、Ring、Hurst、McKinney、Southern Union、Booker、Cunningham、Oregon v. Ice、Erlinger、Recuenco 的无害错误）；较轻罪名指示的三项规则（含 Keeble）；FRE 606(b) 与 Peña-Rodriguez。", "L.2：Duren 三要件与州的正当理由、Taylor v. Louisiana、Holland、Lockhart；平等保护路径（Strauder、Castaneda）；28 U.S.C. §§ 1861–1862；遴选提问中的种族偏见询问（Ham、Turner v. Murray）；审前报道（Irvin、Skilling、Rideau、Sheppard）；Rule 24(b) 的无因回避次数；遴选错误后果表（Ross、Martinez-Salazar、Rivera、Gray v. Mississippi）；Witherspoon/Witt、Morgan、Uttecht；Batson 适用范围表（Hernandez、J.E.B.、McCollum、Edmonson、Powers）和三步细节（Johnson v. California、Purkett、Miller-El、Snyder、Foster、Flowers、Pitchford v. Cain 2026）；大陪审团遴选歧视（Vasquez、Campbell）。", "L.3：Pate、Drope（法院主动调查的义务）、Medina 与 Cooper（证明责任与证明标准）、18 U.S.C. § 4241、Jackson v. Indiana、Sell 四要件、Riggins、Estelle v. Smith；受审能力与精神失常抗辩、认罪能力、自行辩护能力（Godinez、Indiana v. Edwards）、受刑能力（Ford、Panetti）的对照表。", "L.4：Crawford 分析流程；Davis/Hammon、Bryant、Ohio v. Clark、Melendez-Diaz、Smith v. Arizona（2024）、Street、Giles；交叉询问受限（Davis v. Alaska、Van Arsdall）；Bruton 五项条件表、Richardson v. Marsh、Gray v. Maryland、Samia、Cruz、Harrington、Rule 14；在场权的来源（Snyder v. Massachusetts、Stincer）、Rule 43、Taylor v. United States、Crosby、Allen 的三种办法；Coy、Craig、Pitts v. Mississippi（2025）；Rushen；结构性错误与无害错误对照图。", "L.5：Giglio、Bagley、Agurs、Kyles（累积判断、警方掌握的证据）、Strickler 三要件、Smith v. Cain、Turner；披露时间、Ruiz、Rule 5(f)、Osborne；Napue 标准（Glossip v. Oklahoma 2025）；证据保存（Trombetta、Youngblood、Fisher）；Brady、Napue、Youngblood 三规则对照表；Weatherford、Rule 16（按 2022 年修订后的专家开示表述）、Jencks 法与 Rule 26.2；辩方的对等告知义务（Williams v. Florida、Wardius）。", "L.6：答辩种类（含不抗辩答辩）；Brady v. United States、Henderson v. Morgan、Bradshaw v. Stumpf；Rule 11(b) 告知清单与事实基础；Alford 答辩；Bordenkircher 与报复性追诉（Blackledge、Goodwin）；Mabry；Rule 11(c) 三类协议、法官不得参与协商（Davila）、FRE 410；Santobello 的救济、Ricketts；Tollett 规则与认罪后放弃和保留事项表（McMann、Menna、Class）、有条件的认罪答辩 Rule 11(a)(2)；放弃上诉权的条款及其三点限制（Hunter v. United States 2026、Garza）；撤回认罪的时间线 Rule 11(d)、11(e)；律师无效帮助四种情形表（Hill、Padilla、Lee、Frye、Lafler）。", "L.7：适用范围（Ingraham、Bell v. Wolfish）、Trop 的“不断演进的文明标准”；死刑程序（Furman、Gregg、Woodson、Lockett）；执行方法（Baze、Glossip v. Gross、Bucklew）；监禁条件（Estelle v. Gamble、Farmer、Hudson）；Solem 三因素与监禁刑比例判例表（Rummel、Hutto、Solem、Harmelin、Ewing、Andrade）；Coker、Kennedy（及对针对国家犯罪的保留）；Enmund 与 Tison 的流程；Atkins、Hall、Moore；Ford、Panetti、Madison；未成年人判例时间线（Roper、Graham、Miller、Montgomery、Jones v. Mississippi）；Robinson、Powell、Grants Pass；过度罚金（Austin、Bajakajian、Timbs、Browning-Ferris）；过度保释金（Stack、Salerno、18 U.S.C. § 3142）。", "旧笔记本章没有加州内容和中国法对照：七节各新增一个加州框（Wheeler 与 CCP § 231.7、Penal Code § 1367 以下、Aranda、§ 1054 系列对等开示、Tahl/West 答辩、三振法与第 36 号提案、Lynch/Dillon 等）和一个“与中国法的对照”框（人民陪审员、回避、强制医疗、证人出庭、阅卷权、认罪认罚从宽、死刑限制等）。", "新增例题约三十个（旧笔记和刷题要点中的例子全部保留），例如：最高刑两年而实判六十天、五人陪审团、挥舞枪支与法定最低刑、幅度以内的酌定量刑、被驳回的有因回避申请、对比之下的借口、无法恢复能力的被告、相互吻合的两份供述、为反驳照抄的说法而提出、警告之后仍然吵闹、关键证人得到的承诺、重复的边缘细节、没有冷藏的衣物、只说了不必认罪、检方没有遵守承诺、被告拒绝作证、认罪后主张法律违宪、放弃上诉权之后的量刑错误、起诉后拖延三年、初犯持有大量毒品、小额空头支票与终身监禁、送同伙到银行门口的司机、智商 60 分的被告、十四岁被按成年人起诉。", "图表：全章 30 幅图（结构树 5、时间线 6、流程 7、分栏对照 8、要件 3、关系 1）和 21 张表，旧笔记的总览图全部重画；另有易错点 18 条。"], "unverified": ["加州法条（本环境打不开加州官方网站，按通说写，需逐条复核条号和内容）：Cal. Const. art. I §§ 16、17、27；Penal Code §§ 19.6、667(b)–(i)、939.71、1016、1016.5、1018、1043、1054.1/1054.3/1054.7（审判前 30 天）、1098、1170(b)、1170.12、1192.5、1192.7、1237.5、1347、1367–1370（含 2 年上限、有能力的推定和优势证据标准）、1538.5(m)、3051；Code Civ. Proc. §§ 231、231.7（生效和适用时间）；Evid. Code §§ 1043–1045；2012 年第 36 号提案；加州职业行为规则 3.8。", "加州判例（未能读到原文，按通说引用）：People v. Wheeler、People v. Aranda（及第 8 号提案之后的适用范围）、Johnson v. Superior Court、Pitchess v. Superior Court、In re Tahl、People v. Howard、People v. West、In re Lynch、People v. Dillon、People v. Anderson、People v. Caballero。", "加州死刑现状：正文写的是“加州至今保留死刑；2019 年，州长以行政命令宣布在其任内暂停执行”。2027 年 1 月州长换届后暂停执行是否延续，无法查证。", "中国法条文序号（凭记忆，未核对原文）：刑事诉讼法第 15、29、31、35、40、41、42、52、55、174、176、190、192、195、199、201、206、253、291、296、302 条；人民陪审员法第 9、16–19、21–23 条；刑法第 5、17、18、48、49、81、383、386 条；以及“认罪认罚案件多数适用速裁程序或者简易程序”这一概括。", "联邦最高法院没有裁决、按下级法院多数意见写的几点：Bruton 规则只适用于证言性陈述；法官审理的案件不适用 Bruton；仅仅失忆不等于没有受审能力；Brady 材料的披露时间（“足以让辩方有效使用”）；认罪之前是否必须披露开脱性证据（Ruiz 只解决了弹劾证据，各巡回法院有分歧）；以分设两个陪审团代替分案审理；无条件认罪是否放弃迅速审判的主张。", "没有在 LII 读到全文、凭通说引用的联邦判例：Apodaca v. Oregon、Strauder v. West Virginia、Furman v. Georgia、Gregg v. Georgia（LII 页面不完整）、Hammon v. Indiana（与 Davis v. Washington 合并判决）。", "2025–2026 年的新判例：Pitts v. Mississippi（2025 年 11 月 24 日）、Pitchford v. Cain（2026 年 5 月 28 日）、Hunter v. United States（2026 年 6 月 18 日）是在 LII 读到判决全文后写入的，建议再用正式判决文本核对一次表述；Hamm v. Smith 已被以不当受理为由驳回，没有写入。LII 没有可用的近期判决索引，2025–2026 开庭期与本章有关的其他新判例无法系统检索，可能有遗漏。", "Hunter 的“司法不公”例外针对的是联邦上诉法院执行放弃上诉权条款的情形，正文已写明“联邦上诉法院”；各州法院是否采用同一标准没有查证。"]}, "criminal/O-1": {"chars": 21124, "diagrams": 14, "examples": 18, "check_passed": true, "corrections": ["O.3 例题“排除动议一分为二审查”：旧笔记称“点头在法律上是否构成有效自愿同意”按重新审查。依 Schneckloth v. Bustamonte，同意搜查是否自愿是根据全部情况认定的事实问题，联邦上诉法院一般按明显错误审查；Ornelas 要求重新审查的是合理怀疑、相当理由的结论（另有羁押 Thompson v. Keohane、供述自愿性 Miller v. Fenton）。例题已改写为三层：是否越线、是否点头按明显错误；拦停有无合理怀疑重新审查；同意是否自愿一般按明显错误。", "O.2 把结构性错误写成无条件“自动撤销”，刷题要点还写“永远不算无害”。已改为：只有错误已经保全并在直接上诉中提出时才当然撤销；没有异议的仍要满足显见错误四项条件（Johnson v. United States、United States v. Cotton），经由无效帮助主张提出的须证明不利影响（Weaver v. Massachusetts）。", "O.2“公认清单共十项”把 Batson 违反和死刑案件错误排除陪审员都直接称为结构性错误。已改为：最高法院对这两类错误一贯不作无害错误审查而撤销（Gray v. Mississippi 只撤销死刑判决），但 Weaver 指出法院尚未明确把 Batson 类错误称为结构性错误；表格相应改称“不适用无害错误审查的错误”。", "O.3 四标准表把“法官在无陪审团审理中认定的事实”一概归入明显错误，把证据充分性只对应陪审团。已补正：法官审理后的有罪结论同样按 Jackson v. Virginia 的证据充分性标准审查（Jackson 本身是法官审理的案件），明显错误只适用于法官对具体事实的认定。", "O.3 把“陪审团指示内容”笼统列为重新审查。已细化：指示是否正确表述法律重新审查；是否作出某项指示及其措辞，多数法院按滥用裁量权审查。", "O.2 清单第 1 项“完全剥夺律师”没有说明限度，容易推出凡违反律师权都当然撤销。已补正：只有律师的缺席影响整个程序才不问影响；采纳违反第六修正案取得的供述、预审听证没有律师等适用无害错误审查（Satterwhite v. Texas、Milton v. Wainwright）。", "术语统一：substantial evidence 由“充分证据”改为术语表的“实质证据”；“律师无效协助”改为“无效的律师帮助”；区分“保全”“丧失”“放弃”，不再把没有异议称为“弃权”。"], "additions": ["章首新增“刑事上诉的基本框架”：上诉权来自成文法（McKane v. Durston）、免费审判记录（Griffin v. Illinois）、Anders 意见书、终局判决规则与 14 天上诉期限（Fed. R. App. P. 4(b)(1)(A)）、一事不再理裁定可立即上诉（Abney）、检方上诉的限制（18 U.S.C. § 3731、30 天、United States v. Wilson）、直接上诉与附带审查、撤销后的再审与 Pearce；另有章结构图、时间线和五步分析流程图。", "O.1：Fed. R. Crim. P. 52(a) 与 28 U.S.C. § 2111；Chapman 的案情和三点结论；审查对象是错误对本案裁决的影响而不是被告是否有罪（Sullivan、Neder）；Van Arsdall 五项因素；供述的特殊分量（Fulminante 在该案认定并非无害）；Kotteakos 标准的完整表述（实质而有害的影响、重大疑问即不能维持）及证明责任在检方（Olano）；United States v. Lane。", "O.1：本身包含不利影响要件的主张（Strickland、Brady 与 Kyles v. Whitley）不再另作无害错误审查；累积错误；人身保护令程序中的 Brecht 标准（Fry v. Pliler、Brown v. Davenport、O'Neal v. McAninch）；加州 Watson 标准与 Cal. Evid. Code § 353、§ 354。", "O.2：Fulminante 的审判错误与结构性错误二分；Weaver 归纳的三种理由；每项结构性错误的判例和限度（Gonzalez-Lopez、McCoy 与 Florida v. Nixon、Tumey 与 Williams v. Pennsylvania、Vasquez v. Hillery、Waller 与 Presley、Sullivan、Gray、Martinez-Salazar），以及界限判例 Mechanik、Ross v. Oklahoma、Rivera v. Illinois、Satterwhite；Waller 四项条件和救济范围。", "O.2：法官不得指示有罪裁决与民事法律上判决的对比（Martin Linen、Rose v. Clark、陪审团否决权）；适用无害错误审查的宪法性错误的完整清单（Milton、Chambers v. Maroney、Moore v. Illinois、Rushen v. Spain、Hasting、Pope、Carella、Hedgpeth v. Pulido、Recuenco）；Sullivan 与 Neder 两种指示错误的区别及其理由。", "O.2：保全规则的法条依据（Fed. R. Crim. P. 51(b)、30(d)、FRE 103 含 103(b)）、要求及时异议的理由（Puckett）、丧失与放弃的区别、自招错误；显见错误四项条件的判例（Olano、Johnson、Henderson、Griffith、Edwards v. Vannoy、Dominguez Benitez、Greer、Molina-Martinez、Rosales-Mireles、Cotton、Young）；没有保全的结构性错误；加州 Cal. Penal Code § 1259。", "O.3：各标准的判例（Gypsum、Anderson v. Bessemer City、Hernandez v. New York、Jackson、Glasser、Musacchio、Koon、Gall、Morris v. Slappy）；证据不足、审判错误、证明力三种撤销理由的再审后果（Burks、Lockhart、Tibbs，详见 M.1(a) 和 N.1(c)）；裁量决定建立在法律错误上即构成滥用裁量权。", "O.3：排除证据动议分别审查的依据和限制（Ornelas、Thompson v. Keohane、Miller v. Fenton、令状的 Illinois v. Gates 尊重标准、Schneckloth、混合问题的一般规则 U.S. Bank v. Village at Lakeridge）；认罪答辩之后上诉的范围（Tollett、Rule 11(a)(2) 的要件、Menna、Blackledge、Broce、Class）；加州 § 1538.5(m)、§ 1237.5；与中国法的对照（《刑事诉讼法》第 228、230、233、236、237、238 条）。", "新增例题 10 个：检方评论被告不作证、误采的传闻证据、法官指示陪审团裁决有罪、错误定义排除合理怀疑、遗漏要件而已经异议、律师没有异议的庭外陈述、审判之后才明确的法律、遴选陪审员时不许旁听、只有一名证人的指认、认罪之后主张法律违宪；旧笔记 8 个例题全部保留（点头同意搜车一例已改正）。", "图 14 张（旧笔记无图）：章结构树、上诉时间线、错误处理流程、两种无害错误标准、无害与否的衡量、三类错误的包含关系、Weaver 三种理由、民刑案件中法官代替陪审团的权限、异议三种状态的阶梯、显见错误四步、审判后法律改变的时间线、选用审查标准的流程、排除证据动议的分别审查、认罪后能否上诉的流程；表 3 张。"], "unverified": ["加州内容在 LII 查不到原文，按通说写，需要复核：Cal. Const. art. VI, § 13 与 People v. Watson 标准（没有错误则上诉人有合理的可能得到更有利的结果，由上诉人证明）；Cal. Evid. Code § 353、§ 354 的具体要求；Cal. Penal Code § 1259（没有异议也可审查影响实质权利的陪审团指示）；加州没有一般性显见错误规则、上诉法院可裁量审查未保全的纯法律问题。", "加州排除证据动议的审查标准（事实有实质证据支持即尊重，搜查是否合理由上诉法院独立判断）；Cal. Penal Code § 1538.5(m)（认罪后仍可就搜查扣押上诉）；Cal. Penal Code § 1237.5 相当理由证明书及“只针对量刑等认罪之后事项不需要证明书”的例外。", "“同意搜查是否自愿，联邦上诉法院一般按明显错误审查”：依据是 Schneckloth 把自愿性定为事实问题，各上诉法院和各州的具体做法未能逐一核对，有的州法院采重新审查。", "下级法院的通行做法，没有最高法院判例可以核对：多数法院承认累积错误主张；陪审团指示“法律表述重新审查、是否给予及措辞按滥用裁量权审查”；自招错误不予审查；无条件认罪答辩不放弃管辖权异议和量刑错误的上诉（认罪协议有效放弃上诉权的除外）；“第一次上诉通常是当然上诉”对各州的概括。", "中国法条文序号凭记忆写，未能核对原文：2018 年《刑事诉讼法》第 228 条（抗诉）、第 230 条（上诉和抗诉期限十日、五日）、第 233 条（全面审查）、第 236 条（二审的处理）、第 237 条（上诉不加刑）、第 238 条（程序违法发回重审及其五种情形的分类）。", "下列判例的要点只通过其他已核对判决（Fulminante、Weaver、McCoy、Satterwhite、Neder）的转述间接确认，没有逐一打开原文：Gideon v. Wainwright、McKaskle v. Wiggins、Batson v. Kentucky、J.E.B. v. Alabama ex rel. T.B.、Presley v. Georgia、Florida v. Nixon、Pope v. Illinois、Carella v. California、Rushen v. Spain、Moore v. Illinois、Milton v. Wainwright、Chambers v. Maroney、Coleman v. Alabama、Hedgpeth v. Pulido。", "检方上诉一段引 United States v. Wilson 说明“陪审团裁决有罪之后法官改判无罪的，检方可以上诉”：该案的裁定是裁决后撤销起诉书，规则同样适用于裁决后的无罪判决，正文是概括表述。", "“剥夺陪审团审判”一行把“被告没有有效放弃而由法官审理”列为当然撤销，依据是 Sullivan 和 Rose v. Clark 的推理及通说；最高法院没有专门就无效的陪审团放弃作出结构性错误的判决。"]}}
const DONE = {"criminal/B-1": {"law": {"findings": [{"quote": "合并限制方面，*People v. Chun* 认定攻击性质的重罪一律与杀人合并；`§ 189` 列举的重罪则不适用合并限制", "problem": "Chun 处理的是二级重罪谋杀（以 `§ 189` 未列举的固有危险重罪为基础）中的合并问题。SB 1437 之后，`§ 188(a)(3)` 规定除 `§ 189(e)` 的情形外，定谋杀必须证明被告本人有恶意，而 `§ 189(e)` 只覆盖 `§ 189(a)` 列举的重罪。加州上诉法院和陪审团指示范本据此认为二级重罪谋杀规则已不复存在。该框把 Chun 的规则当作现行法写，又没有交代加州现在只剩列举重罪中的重罪谋杀；读者结合 B.1(a)“在许多州，还包括发生在法条没有列举的固有危险重罪中的重罪谋杀”，会误以为加州仍可用未列举的危险重罪定二级重罪谋杀。", "fix": "在 B.2 的加州框补一句：2019 年改革后，加州的重罪谋杀只限于 `§ 189(a)` 列举的重罪，并受 `§ 189(e)` 限制；以未列举的固有危险重罪为基础的二级重罪谋杀，因 `§ 188(a)(3)` 要求恶意而不再成立。Chun 的合并规则只对改革前的案件还有意义；未列举的重罪中致人死亡的，检方须证明默示恶意（二级谋杀），否则按非预谋杀人处理。", "severity": "medium", "confidence": "likely", "basis": "Cal. Penal Code § 188(a)(3)、§ 189(e)（SB 1437）的文义；In re White (2019) 34 Cal.App.5th 933、People v. Frandsen (2019) 33 Cal.App.5th 1126 的说明；CALCRIM 已删去二级重罪谋杀的指示（541A–541C）。加州资料在本环境无法联网，凭记忆，判例出处和页码需复核。Chun 本身的判旨无误（LII Wex “felony murder rule” 条目可印证）。"}, {"quote": "\"text\": \"有没有充分挑衅或不完全自卫\"", "problem": "“致人死亡案件的分析顺序”流程图把这一步放在“是否具有四种恶意之一”之后，出口是“减为非预谋故意杀人”，没有任何限定，等于说重罪谋杀也能因充分挑衅或不完全自卫而减轻。这两种事由否定的是故意杀人中的恶意；重罪谋杀的恶意来自基础重罪，不因激情或不合理的自卫信念而减轻。本章 B.3(a) 也写明“非预谋故意杀人以杀人或重伤的故意为前提”，图与规则不一致。", "fix": "在该节点加注“重罪谋杀不因此减轻”，或在图前正文补一句：减轻事由只适用于以杀人故意或重伤故意为基础的谋杀，以重罪谋杀规则定罪的不能据此降为非预谋故意杀人。", "severity": "low", "confidence": "likely", "basis": "通说（LaFave, Substantive Criminal Law 关于 voluntary manslaughter 与 felony murder 的论述）；加州判例同旨（People v. Tabios 等，凭记忆）。未能联网查证。"}, {"quote": "甲是为了制造杀人的借口而挑起冲突的**最初侵害人**（initial aggressor），不能主张正当防卫", "problem": "例题中甲只是出言辱骂。按一般规则（本书 F.4(a) 也写明“仅仅出言辱骂不使人成为最初的挑衅者”），言词本身不使人成为 initial aggressor。甲丧失自卫权的依据是另一条规则：以造成死亡或重伤为目的而故意激起对方使用武力的，不得主张自卫（`MPC § 3.04(2)(b)(i)` 及普通法的同旨规则）。把甲称为“最初侵害人”，读者容易得出“骂人在先就不能自卫”的错误结论，也与 F.4(a) 矛盾。结论（一级谋杀，不得主张自卫或减轻）本身正确。另外术语表把 initial aggressor 定为“最初的挑衅者”，此处和其后的表题用“最初侵害人”，译名不一。", "fix": "改为：“甲以杀人为目的故意激起乙的攻击，属于蓄意挑衅，因此不能主张正当防卫，也不能以不完全自卫或‘受到挑衅’为由减轻。单纯辱骂本身并不使人成为最初的挑衅者（见 [[F.4(a)]]），甲丧失自卫权是因为他挑衅的目的。”表的第一行保留，表题和正文统一用“最初的挑衅者”。", "severity": "low", "confidence": "likely", "basis": "MPC § 3.04(2)(b)(i)；普通法通说；本书 F-1.md 第 971、980 行的表述；content/glossary/criminal.tsv 第 187 行。MPC 原文未能联网查证，凭记忆。"}, {"quote": "这些事实只在判断能否判处死刑时才有意义。", "problem": "说得过于绝对，并与同一节的内容矛盾。B.2 正文已经写明少数州（如 `N.Y. Penal Law § 125.25(3)`）给没有亲手杀人的同伙设有积极抗辩，其要件正是“本人没有携带致命武器、没有理由相信同伙带了武器”等；加州框也写明 2019 年后非亲手杀人者须有杀人故意或“重大参与并轻率漠视人命”才构成谋杀。在这些法域，没带枪、不在场等事实直接决定重罪谋杀能否成立。", "fix": "改为：“按普通法和多数州的规则，这些事实只在判断能否判处死刑时才有意义；在设有积极抗辩的少数州和 2019 年改革后的加州，它们还关系到重罪谋杀本身能否成立。”", "severity": "low", "confidence": "certain", "basis": "本文件 B.2「共犯的责任与死刑的限制」和加州框自身的表述；Cal. Penal Code § 189(e)；N.Y. Penal Law § 125.25(3)（凭记忆）。"}, {"quote": "动机只在量刑时考虑。", "problem": "过度概括。动机不是构成要件，良好的动机也不是抗辩，这一点正确；但动机证据在定罪阶段可以用来证明故意、预谋和行为人身份（`FRE 404(b)(2)` 明列 motive）。本章 B.1(b) 自己就把“动机和双方此前的关系”列为推断预谋的三类证据之一，加州框引 *People v. Anderson* 时也是如此，前后不一致。", "fix": "改为：“动机不是犯罪的构成要件，良好的动机不是抗辩；它可以作为证明故意、预谋或行为人身份的间接证据，也在量刑时考虑。”", "severity": "low", "confidence": "certain", "basis": "FRE 404(b)(2)（已在 LII 查证原文）；通说；本文件 B.1(b)「预谋与深思熟虑」的表述。"}, {"quote": "非预谋故意杀人是有杀人的故意、但因充分挑衅或不完全自卫而减轻的杀人。非故意杀人是没有杀人的故意，因刑事过失、轻率或者实施不法行为而致人死亡。", "problem": "B.3 规则框的中英文不一致。英文写的是 “or, in many states, in an honest but unreasonable belief…”，中文把不完全自卫写成无条件的减轻事由，而正文承认“并非所有的州都承认不完全自卫”。中文列了“轻率”，英文只有 criminal negligence 和 unlawful act。B.3(a) 规则框的后半句有同样的出入（中文“刑事过失或轻率”，英文只有 criminal negligence）。", "fix": "中文改为“因充分挑衅，或者在承认不完全自卫的州因不完全自卫而减轻”；英文改为 “caused by criminal negligence (or, in some states, recklessness) or by the commission of an unlawful act”，B.3(a) 的英文同样补上 recklessness。", "severity": "low", "confidence": "certain", "basis": "文件内部对照（第 820、822、883、1028、1049 行）；不完全自卫只在部分州得到承认是通说。"}], "missing": [{"topic": "不足以减为非预谋杀人的挑衅对谋杀等级的影响", "rule": "挑衅达不到“充分挑衅”的标准（例如只有言词）时，不能把谋杀减为非预谋故意杀人，但同一事实可以用来证明被告是一时冲动、没有预谋和深思熟虑，把一级谋杀降为二级谋杀。这是通说，也是加州的规则（CALCRIM No. 522；*People v. Thomas*、*People v. Valentine*，凭记忆，未能联网核实）。论述题中先否定 voluntary manslaughter、再用同一事实否定 premeditation 是常见的得分点，现有“牌桌上拔枪”例题只讲了冲动杀人，没有点明这条规则。", "where": "B.1(b)「预谋与深思熟虑」；B.3(a)「挑衅的种类」加交叉引用"}, {"topic": "合法行为不构成充分挑衅；重罪犯不能援引被害人的合法反抗", "rule": "对方的合法行为不构成充分挑衅，例如合法逮捕、对被告不法侵害的正当防卫或合法反抗。实施抢劫等重罪的人因被害人反抗而杀人的，既不能主张正当防卫或不完全自卫，也不能主张激情减轻；以重罪谋杀规则定罪的，也不因这两种事由降为非预谋故意杀人。现有正文只写了“为找借口而故意激怒对方”一种情形。", "where": "B.3(a)「充分挑衅」；B.2 加交叉引用"}, {"topic": "重罪谋杀中同伙杀人的“为推进重罪”要求", "rule": "其他参与人只对同伙为推进重罪（in furtherance of the felony）而实施、并且可以预见的致死行为负重罪谋杀的责任。同伙出于与重罪无关的私人目的另行杀人的（例如抢劫中认出仇人而将其杀死），一般不归责于其他人。可一并补充两点：重罪犯因自己的行为意外死亡（如放火者烧死自己）时，同伙是否负重罪谋杀责任，各州不一；共犯在致死行为发生之前有效退出的，不对其后的死亡负责（见 E.1(a)）。现有正文只写“可以预见的死亡”，B-1.md 和 E-1.md 都没有提到这一限制。", "where": "B.2「共犯的责任与死刑的限制」"}, {"topic": "加州非预谋故意杀人的心态", "rule": "加州的 voluntary manslaughter 不以杀人故意为必要：在激情或不完全自卫的情况下，被告有杀人故意，或者明知行为危及人命而有意识地漠视并致人死亡的，都成立（*People v. Lasko*、*People v. Blakeley*，凭记忆，未能联网核实）。这与正文“非预谋故意杀人以杀人或重伤的故意为前提”的一般规则不同，属于加州的特别规定，重要性次于前三项。", "where": "B.3(a) 的加州框"}, {"topic": "死刑案件中 Beck 规则的限度", "rule": "*Beck v. Alabama* 只禁止让陪审团在死刑罪名与无罪之间二选一。陪审团已经有第三种选择（例如二级谋杀）的，法院不必再指示证据所支持的其他较轻罪名（*Schad v. Arizona* 的第二项判旨，已在 LII 查证）。正文引了 Schad 的第一项判旨和 *Hopkins v. Reeves*，没有这一点；属于次要补充。", "where": "B.4「给出指示的条件」，紧接 Beck 与 Hopkins 一段"}]}}, "criminal/C-3": {"law": {"findings": [{"quote": "通行的表述还要求行为人知道这一限制没有法律根据。MPC 要求明知。", "problem": "（C.9「犯意与事实认识错误」，第 79–81 行）前后矛盾，并把法条型要件写成了普通法的通行规则。按普通法的一般故意分类，非法拘禁只要求有意实施拘禁，不要求行为人知道拘禁不法；误以为自己有权并不当然脱罪。「知道限制不法」是 MPC § 212.3（knowingly restrains another unlawfully）和仿 MPC 法条（如纽约州 with knowledge that the restriction is unlawful）的要求。在这类「明知」法条下，真诚的错误即使不合理也否定明知（MPC § 2.04(1)(a)）；紧接着的下一段却无条件地说「只有错误既真诚又合理，才否定犯意」。题目给出 MPC 式法条、被告的错误真诚但不合理时，读者会按「须合理」答错。", "fix": "改为：「普通法的一般故意只要求有意实施拘禁，不要求行为人知道拘禁不法。MPC 及仿照它的法条要求明知地不法限制他人，即行为人须知道使这一限制不法的事实。」下一段限定适用范围：「按普通法的一般故意规则，事实认识错误须真诚且合理；题目给出明知型法条（MPC）的，真诚的错误即使不合理也否定明知（MPC § 2.04(1)(a)，参见 [[F.7]] 中‘明知自己无权’的监护权例题）。」两种规则下都保留「按所信事实行为须合法」这一前提。", "severity": "medium", "confidence": "likely", "basis": "已查证：Cornell Wex「general intent」条目以非法拘禁为例——有意限制不愿意的人即满足犯意，即使行为人错误地相信自己有权这样做。MPC § 212.3、§ 2.04(1)(a) 凭记忆（Cornell 无 MPC 全文）。本书 A.4(a)、F.7 也把非法拘禁列为一般故意犯罪，F.7 另有「明知自己无权」法条下真诚错误即否定要件的例题，与此处不一致。"}, {"quote": "保安的错误真诚而且合理；假定顾客确实偷了东西，在合理的时间内以合理的方式留置核查是法律许可的。这一错误否定了非法拘禁的故意。", "problem": "（例题「警报响起后的留置」，第 86 行）结论正确，理由有误导。店主留置特权只以「有合理理由怀疑行窃」为条件，不以顾客确实行窃为条件，上文「不法与有效同意」一段也是这样写的。本案警报响起、带防盗标签的商品滑出，留置只有几分钟、方式合理，留置本身就有法律授权，「不法」要件不成立，不必借助事实错误。现在的写法把合法性建立在「假定顾客确实偷了东西」上，读者容易以为只有顾客真偷了东西留置才合法，并把这一理解带进侵权法的店主特权题。", "fix": "改为：「不成立非法拘禁。警报响起、带标签的商品从包里滑出，保安有合理理由怀疑行窃；留置只有几分钟，方式合理，属于店主特权许可的调查性留置，限制有法律授权，事后查明顾客无辜不影响这一结论。即使当地不承认这一特权，保安真诚且合理的事实错误也否定一般故意。」", "severity": "low", "confidence": "likely", "basis": "已查证：Cornell Wex「false imprisonment」条目——店主合理相信顾客行窃即可在合理时间内以合理方式留置调查。Restatement (Second) of Torts § 120A、Cal. Penal Code § 490.5(f) 为通说，凭记忆。"}, {"quote": "分析：按普通法不成立放火罪，按多数州的现代成文法和 MPC 成立。", "problem": "（例题「烧掉自己的空房骗保」，第 427 行；正文第 443 行同）把有条件的规则说成了无条件的。MPC § 220.1(1)(b) 的骗保型放火附有积极抗辩：行为没有轻率地危及他人的建筑物或有人使用的构筑物，也没有使他人面临死亡或身体伤害危险的，不成立放火罪。例题烧的是自己名下「空置的独栋房屋」，正是可能适用这一抗辩的事实。正文和对照表都没有提到这一抗辩。", "fix": "第 443 行补一句：「对骗保型放火，行为人可以主张积极抗辩：其行为没有轻率地危及他人的建筑物或有人使用的构筑物，也没有使他人面临死亡或身体伤害的危险。」例题改为：「按多数州的现代成文法成立；按 MPC，符合 § 220.1(1)(b)，但房主证明火灾没有轻率地危及他人的建筑或人身的，积极抗辩成立。」", "severity": "low", "confidence": "likely", "basis": "MPC § 220.1(1) 末句（It shall be an affirmative defense to prosecution under this paragraph that the actor's conduct did not recklessly endanger any building or occupied structure of another or place any other person in danger of death or bodily injury）。凭记忆，Cornell 无 MPC 全文，未能在线核对。"}, {"quote": "轻率地引起火灾在加州不是放火罪，而是另一个较轻的罪名，即不法引起火灾（`Cal. Penal Code § 452`）。这与普通法把轻率归入恶意不同。", "problem": "（C.10 加州框，第 476 行）条文引用无误，但漏掉了 § 451 与 § 452 的划界标准，对比有误导，读者会以为加州放火罪要求有烧毁该建筑的故意。加州最高法院认定 § 451 是一般故意犯罪：只要求故意实施点火行为，并且焚烧是该行为直接、自然、极可能的后果；不要求烧毁特定建筑或林地的特定故意，自愿醉态证据不得用来否定犯意（People v. Atkins）。也不要求行为人主观上意识到会烧起来，故意点燃爆竹扔向干草山坡即有恶意（In re V.V.）。§ 452 管的是并非有意点火的轻率事故，如在易燃物旁轻率划火柴。因此普通法上「有意点火、对烧到建筑只是轻率」的行为，例如本节「木屋里的火堆」，在加州多半仍是 § 451 的放火罪，而不是 § 452。", "fix": "加州框补充：「加州放火罪是一般故意犯罪：行为人故意点火，而焚烧是这一行为直接、自然、极可能的后果的，即成立，不要求有烧毁该建筑的故意，自愿醉态不是抗辩（People v. Atkins；In re V.V.）。§ 452 适用于并非有意点火、只是有意识地漠视起火风险的情形。」并把「这与普通法把轻率归入恶意不同」改为：「与普通法不同的是，加州把并非有意点火的轻率行为单列为较轻的罪；有意点火而并不想烧掉建筑的，仍按 § 451 处理。」", "severity": "medium", "confidence": "likely", "basis": "People v. Atkins (2001) 25 Cal.4th 76；In re V.V. (2011) 51 Cal.4th 1020；Cal. Penal Code § 450(e)、(f)。凭记忆，加州判例和法典在本环境无法联网核对。影响限于加州框，加州刑法论述题按一般原则作答。"}, {"quote": "`18 U.S.C. § 1201` 处罚把被害人运过州界的绑架", "problem": "（第 220 行）不完整，反映的是 2006 年修正前的连结点。现行 § 1201(a)(1) 除被害人被运过州界外，还包括行为人本人跨州旅行，或者在实施犯罪中使用邮件或任何州际商业的工具、设施；(a)(2)–(5) 另有海事与领土管辖、航空器、外国官员、联邦官员等连结点。条文还要求为赎金、酬金或其他目的而扣押，并把父母带走自己的未成年子女排除在外。24 小时推定只针对 (a)(1)，原文这一点无误。", "fix": "改为：「`18 U.S.C. § 1201` 处罚具有联邦连结点的绑架，最典型的是被害人被运过州界，行为人跨州旅行或者使用邮件、电话等州际商业工具实施的也包括在内；父母带走自己的未成年子女不在此列。被害人 24 小时内未获释的，可反驳地推定已被运过州界。」", "severity": "low", "confidence": "certain", "basis": "已在 Cornell 查证 18 U.S.C. § 1201(a)(1)–(5)、(b) 现行条文。"}, {"quote": "*People v. Martin* 把这一抗辩限于为处置违禁品而短暂持有的情形，由被告以优势证据证明。", "problem": "（C.11 加州框，第 707 行）判旨归属可能不准。Martin 的判旨是把 Mijares 抗辩限于片刻的、转瞬的持有，并否定了 People v. Cole 把它扩大到为处置而较长时间持有的做法；原句没有点出「时间必须极短」这一要点。「由被告以优势证据证明」据我所知出自 People v. Spry，并为 CALCRIM No. 2305 采用，不是 Martin 的判旨。规则本身（优势证据）与 CALCRIM 2305 一致。", "fix": "改为：「*People v. Martin* 把这一抗辩限于片刻的持有，持有时间较长的，即使目的是处置也不适用；按 CALCRIM No. 2305，抗辩由被告以优势证据证明（*People v. Spry*）。」", "severity": "low", "confidence": "unsure", "basis": "People v. Martin (2001) 25 Cal.4th 1180；People v. Mijares (1971) 6 Cal.3d 415；People v. Spry (1997) 58 Cal.App.4th 1345；CALCRIM No. 2305。全部凭记忆，无法联网核对加州判例；Martin 是否附带论及证明责任没有把握。"}], "missing": [{"topic": "加州普通绑架的手段限于暴力或恐惧", "rule": "Cal. Penal Code § 207(a) 要求以暴力或其他使人恐惧的手段带走被害人；单凭欺骗把成年人骗走不成立普通绑架（People v. Green；People v. Stephenson）。这与正文「欺骗与暴力、威胁一样」的一般规则和 MPC 不同，加州框只照录了条文，没有点出这一区别。例外：§ 207(b) 以虚假承诺诱走未满 14 岁儿童以实施猥亵的专款；对不能反抗的婴幼儿，只要求为非法目的把其带走相当距离所需的力量（In re Michele D.，§ 207(e)）。另外，§ 209(a) 的赎金、勒索型绑架「以任何手段」扣押即可，不要求移动。（凭记忆，未能联网核对。）", "where": "C.9 加州框"}, {"topic": "属地管辖的补充规则与再诉的成文法限制", "rule": "本科的 MBE 大纲「Jurisdiction」只在本节讲，宜补全。(1) MPC § 1.03(4)：在本州发现被害人尸体的，推定死亡结果发生在本州。(2) 共谋在协议地和任一外显行为地均可追诉；盗窃是持续犯，赃物被带入的每一州都可追诉。(3) 双重主权只说明宪法不禁止再诉；MPC § 1.10 和不少州的成文法禁止在他州或联邦就同一行为定罪或宣告无罪之后再行追诉，加州即是（Cal. Penal Code §§ 656、793）。本节用加州和内华达州作例子，又说两州「可以先后追诉」，应在此处或 M.1(b) 的加州框说明。(4) 加州的属地管辖条文：Cal. Penal Code § 27(a)(1)、§ 778a(a)；§ 778a(b) 规定在本州绑架后把人带到州外施暴或盗窃的，加州可以处罚州外的罪行。（MPC 和加州条文凭记忆。）", "where": "C.9「跨州犯罪的属地管辖」及加州框；或 M.1(b)"}, {"topic": "父母带走自己的子女", "rule": "有监护权的父母带走自己的子女原则上不构成绑架。违反监护裁定带走或藏匿子女的，各州通常另设妨害监护罪（MPC § 212.4；Cal. Penal Code §§ 278、278.5）；联邦 § 1201(a) 明文排除父母带走自己的未成年子女（已在 Cornell 查证）。正文「拐带儿童」一项宜说明其要件是意图使儿童脱离父母或监护人的照管，不要求使用暴力。", "where": "C.9「绑架的三种定义」加重绑架一段"}, {"topic": "放火罪恶意的三个常考边界", "rule": "(1) 实施其他犯罪的故意不能充当放火罪的恶意：入室行窃时失手引起火灾的，须另行证明对燃烧有故意或轻率（Regina v. Faulkner）。(2) 意外起火后负有灭火义务，为了让建筑烧掉而故意不灭火的，以不作为成立放火罪。(3) 故意可以在同类对象之间转移：想烧甲的房屋却烧了乙的房屋，仍成立放火罪。三点分别在 A.4(a)、A.2、A.6 讲过，但都是放火罪的典型考法，C.10 正文没有提及，也没有互见。", "where": "C.10「恶意」"}, {"topic": "MPC 放火罪的定义条款", "rule": "MPC § 220.1(4)：行为人以外的任何人对财产有占有性或所有权性利益的，即为他人的财产。这比普通法只看占有的标准宽，承租人烧房东的房屋在 MPC 下是烧他人的建筑。分户使用的建筑，行为人未占用的各户均为他人的。occupied structure 指适于过夜或在其中营业的构筑物、车辆或场所，不问当时有无人在。对照表「归属」一栏对 MPC 只写「他人的」，没有说明判断标准与普通法不同。（凭记忆。）", "where": "C.10「现代成文法与 MPC」"}, {"topic": "通过他人持有", "rule": "推定持有包括通过代理人、同伙控制物品：物品在他人手中而由被告指挥其去向的，被告仍为持有。Henderson 称推定持有使法律「reach beyond puppets to puppeteers」（已查证）；加州 CALCRIM No. 2304 表述为 personally or through another person。D.2 的收受赃物例题已经援引 C.11 说明「让朋友代为取货仍是推定持有」，但 C.11 正文没有这一规则。", "where": "C.11「支配和控制」推定持有一项"}, {"topic": "从在场推断持有的成文法推定", "rule": "正文说「单纯在场或靠近不等于持有」，但成文法可以规定从在场推断持有，例如车内查获枪支可推断全体乘员持有。这种推断只有是许可性的，并且推定事实比不存在更可能随基础事实而来，才符合正当程序（County Court of Ulster County v. Allen，已在 Cornell 查证）。优先级较低，可只作互见。", "where": "C.11「支配和控制」末尾，互见 N.1(b)"}]}, "cover": {"missing": [{"source": "drills", "item": "刷题要点“假绑架骗赎金”一条的对比写明了定敲诈勒索而不定抢劫的理由：威胁是在电话里作出的将来的伤害，不是当场的暴力。新稿第 199 行只写“成立敲诈勒索或其未遂……（见 [[C.4]]）”，理由没有写出来。", "where": "C.9 第 199 行例题“自导自演的绑架电话”的分析，在“成立敲诈勒索或其未遂”之后补一句：“威胁的是将来的伤害，钱也不是当场从父亲身上或面前取走的，所以不是抢劫。”"}, {"source": "drills", "item": "刷题要点三处（“绑架与非法拘禁”一条的判断点、对比和原图，“养老院”一条的对比）都把绑架的第二种情形写成“长时间隐匿于隐蔽处”“藏起来关一阵”。新稿的规则框、图“非法拘禁、绑架与加重绑架”、第 105 行表格和第 113 行只写“藏匿在隐蔽的处所”，没有交代时长是否要紧；第 92 行却写“长时间关在外人找不到的地方”，第 120 行的反例又同时改了地点（临街）和时长（十分钟）两个变量。读者无法判断多数规则是否要求藏匿持续一段时间。", "where": "C.9 第 113 行“藏匿”一项。通行的表述不含时长（LII Wex 的写法是 taken to another location or concealed；“相当长的时间”是 MPC 的要求），建议在该项补一句“通行的表述不规定藏匿须持续多久，要求相当长时间的是 MPC”，删去第 92 行的“长时间”，并把第 120 行的反例改成只变地点，如“锁在临街、行人看得见的办公室里”。如果决定沿用刷题要点的口径，就在规则框、嵌套图、表格和第 113 行统一补上时长。两种改法取其一，不能像现在这样两处不一致。"}], "style": [{"quote": "刑法上的非法拘禁有四个要件，下面逐一说明。", "problem": "“下面逐一说明”是没有信息量的过渡语，删掉后句子照样成立（C.9 第 32 行）。", "rewrite": "刑法上的非法拘禁有四个要件。"}, {"quote": "下面两例分别属于这两种情况。", "problem": "过渡句（C.9 第 81 行末）。两个例题的分析各自写明了属于哪一种情况，这句话不增加内容。", "rewrite": "删去这一句，该段到“认识错误不能成为抗辩。”为止。"}, {"quote": "两类情形的典型事实如下。", "problem": "只起指向图的作用，本身没有内容（C.9 第 150 行末）。样章引出图表的句子都带结论，全篇没有“……如下”式的空句。", "rewrite": "删去这一句，把图“抢劫、强奸过程中的移动”移到上一段（第 148 行，“多数法院因此区分两种情况……”）之后，第 150 行的前两句留在图的后面。"}, {"quote": "整个过程可以按时间排列如下。", "problem": "单独成段的空句，只指向图（C.9 第 234 行）。", "rewrite": "拘禁从 A 州的路口开始，越过州界时没有中断，到 B 州的空地才结束。"}, {"quote": "两项罪名的论证结构如下。", "problem": "单独成段的空句，只指向图（C.10 第 334 行）。", "rewrite": "两项罪名的依据不同：谋杀看甲对人命的漠视，放火罪看甲对起火风险的漠视。"}, {"quote": "四个时点的意义如下。", "problem": "单独成段的空句，只指向图（C.11 第 598 行）。", "rewrite": "起决定作用的是认出海洛因之后的选择：认出之前没有明知，选择留下之后再丢弃，已经不能撤销持有。"}, {"quote": "侵权法的题目多围绕店主的调查性留置特权展开（见 [[torts:B.2(c)]]），刑法的题目则着重于限制有没有法律授权、被害人的顺从是不是有效的同意。", "problem": "讲的是出题的侧重，不是规则，是考前讲义的口气（C.9 第 258 行，易错点“侵权法与刑法的非法拘禁”）。易错点应当写两个领域在规则上的差别。“调查性留置特权”也不是本书的译名。", "rewrite": "店主扣留有盗窃嫌疑的顾客，在侵权法里是一项抗辩，即店主特权（见 [[torts:B.2(c)]]）；在刑法里，同样的事实说明限制有法律授权，或者行为人没有非法拘禁的故意。"}, {"quote": "店主依成文法对有合理理由怀疑的行窃者作短暂的调查性留置", "problem": "译名不统一（C.9 第 69 行）。侵权法一科的术语表和正文用“店主特权”“扣留”，大纲 torts B.2(c) 的标题是“店主的调查性扣留”，本文第 55 行也用“扣留”；这里和第 83、86、258 行却用“留置”。“留置”在 C.1 里指留置权（lien），容易混淆。", "rewrite": "店主依成文法对有合理理由怀疑的行窃者作短暂的扣留调查（侵权法上称店主特权，见 [[torts:B.2(c)]]）。同时把第 83 行的例题标题改为“警报响起后的扣留”，第 86 行的“留置核查”改为“扣留核查”。"}, {"quote": "#### 他人的", "problem": "小标题不是名词短语，单看标题不知所指（C.10 第 414 行）。C.5 用的是“他人的住宅”，本节比较表里这一行叫“归属”。", "rewrite": "#### 住宅的归属"}, {"quote": "绑架是持续犯：从拘禁开始到被害人重获自由为止，犯罪一直在进行。", "problem": "“持续犯”是管辖部分的核心概念，全文出现四次（第 206、225、231、242 行），第一次出现时没有按规范写成“**中文**（English）”。", "rewrite": "绑架是**持续犯**（continuing offense）：从拘禁开始到被害人重获自由为止，犯罪一直在进行。"}], "diagrams": [{"issue": "C.11 图“持有的三种形态”（第 533–557 行）的分类与规则框矛盾。规则框和流程图的注都写“实际持有或推定持有，单独持有或共同持有”，这是两个维度（控制的方式、持有的人数）；这张图和第 531 行“持有有三种形态”却把实际、推定、共同并列成三类。例题“茶几上的毒品”正是既共同又推定的持有，放不进任何一栏。另外，图下的三条列表（第 559–561 行）几乎逐字重复图里的内容，只多了一个判例名和“持有不必是排他的”一句。", "suggestion": "改成两栏，把共同持有写进 head（已用 tools/lib/diagram.mjs 的校验函数验证通过）：{ \"type\": \"columns\", \"title\": \"实际持有与推定持有\", \"head\": \"两者都可以由一人单独持有，或由数人共同持有\", \"cols\": [ { \"title\": \"实际持有\", \"sub\": \"actual possession\", \"items\": [\"直接的身体控制\", \"在手里、口袋里或随身的包里\"] }, { \"title\": \"推定持有\", \"sub\": \"constructive possession\", \"items\": [\"物品不在身上\", \"有支配它的能力和意图\", \"自己的汽车、卧室、保险箱\"], \"foot\": \"仍须知道物品存在\" } ] }。第 531 行末句改为“持有按控制的方式分为实际持有和推定持有，两者都可以由一人单独持有，或由数人共同持有。”第 559–561 行的列表换成一段：“**实际持有**（actual possession）是对物品的直接身体控制。**推定持有**（constructive possession）是物品不在身上，但被告有支配它的能力和意图（*Henderson v. United States*），典型的情形是物品放在被告支配的空间里。持有不必是排他的：数人共同控制同一物品的是**共同持有**（joint possession），每个人都成立持有。”"}, {"issue": "C.10 图“撞断加油机案的两项罪名”（第 336–366 行）与例题的分析不一致。“谋杀”下的第二个节点“不是非故意杀人”是一句否定结论，不是谋杀的一类依据；分析里写明的第二条依据重罪谋杀（第 331 行末句），图里没有。“放火罪”下把“住宅”和“他人的”并成一个节点，与本节开头的四要件图不一致。", "suggestion": "“谋杀”下改为两条依据，“放火罪”下列全四个要件（已验证通过）：{ \"type\": \"tree\", \"title\": \"撞断加油机案：两项罪名的依据\", \"root\": { \"text\": \"故意驾车撞断加油机\", \"note\": \"引发爆燃，烧毁楼房，一人死亡\", \"children\": [ { \"text\": \"谋杀\", \"note\": \"两条依据，具备其一即可\", \"tone\": \"ok\", \"children\": [ { \"text\": \"极端漠视人命\", \"note\": \"明知有极高的致死危险仍然实施；不是非故意杀人\" }, { \"text\": \"重罪谋杀\", \"note\": \"放火是固有危险重罪，死亡发生在放火过程中\" } ] }, { \"text\": \"放火罪\", \"note\": \"四个要件齐备\", \"tone\": \"ok\", \"children\": [ { \"text\": \"恶意\", \"note\": \"轻率漠视明显的起火风险\" }, { \"text\": \"焚烧\", \"note\": \"爆炸引起大火，建筑被烧毁\" }, { \"text\": \"住宅\", \"note\": \"楼下是商店，楼上住人，整栋算住宅\" }, { \"text\": \"他人的\", \"note\": \"由店主一家占有和居住\" } ] } ] } }。图随例题一起移到“#### 住宅”之后（见结构意见第 3 条）。"}, {"issue": "C.11 图“类似物案件中明知的证明”（第 657–678 行）里，“知道物质的性质”的注写“两条途径，证明其一即可”，下面却挂了三个子节点，第三个“不能替代明知的说法”不是途径，与父节点的注自相矛盾。这个节点里的“只知道受某种法律规制”在正文、例题和易错点里都没有出现（那里只讲了严格责任和“公众普遍知道”），图的内容超出了正文。", "suggestion": "删去第三个子节点，改用整张图的 note：\"note\": \"严格责任、公众普遍知道、只知道受某种法律规制，都不能代替这两条途径。\"（改后的图已验证通过）。同时在第 653 行两条途径之后补一句正文：“被告只知道该物质受某种法律规制是不够的：‘管制物质’只包括联邦附表所列的物质，以及依类似物法按附表物质对待的物质。”这是 *McFadden* 驳回政府主张的部分，已对照 LII 上的判决摘要核实。"}, {"issue": "C.9 图“跨州劫车：管辖与绑架的成立”（第 236–247 行）把 ok 色和“MPC 的绑架成立”标在最后一个事件“抢走钱包、现金和汽车”上，读者容易理解为抢劫得手时绑架才成立。MPC 只要求带走被害人时怀有便于实施重罪的目的，抢劫是否完成不是绑架的要件；正文第 231 行也是从“带走了数英里”和“目的”两点得出结论的。此外标题和各条注同时讲管辖和绑架的要件，第三个事件的注里挤了三层意思。", "suggestion": "让这张图只讲绑架在两州的持续。标题改为“跨州劫车：绑架在两州持续”；第三个事件改为 \"note\": \"带走相当的距离，MPC 的绑架成立；B 州有管辖权\", \"tone\": \"ok\"；第四个事件去掉 tone，note 改为“抢劫另行成立；印证便于实施重罪的目的”。“危险超出抢劫本身”留在例题的分析里。改后的图已验证通过。"}, {"issue": "C.9 第 194 行说假绑架“要分开判断两件事：对‘人质’有没有拘禁，对第三人成立什么罪”，涉及三方当事人和两层关系，现在只有文字和一个例题。这是全文唯一适合 relation 图的地方，而且在只保留规则、图表和易错点的要点模式下，这部分内容完全看不到。", "suggestion": "在第 194 行之后、例题之前加一张 relation 图（已验证通过）：{ \"type\": \"relation\", \"title\": \"谎称绑架：分开判断两层关系\", \"nodes\": [ { \"id\": \"a\", \"text\": \"行为人\", \"note\": \"谎称绑架并索要赎金\", \"col\": 2, \"row\": 1 }, { \"id\": \"b\", \"text\": \"所谓的人质\", \"note\": \"自愿停留，随时可走\", \"col\": 1, \"row\": 2 }, { \"id\": \"c\", \"text\": \"第三人\", \"note\": \"接到索要赎金的电话\", \"col\": 3, \"row\": 2 } ], \"edges\": [ { \"from\": \"a\", \"to\": \"b\", \"label\": \"没有拘禁：无绑架\", \"style\": \"dashed\" }, { \"from\": \"a\", \"to\": \"c\", \"label\": \"威胁索财：敲诈勒索\" } ] }"}], "structure": ["C.9 里同意和犯意各讲了两遍，还有一个口袋标题。第 192 行（“有同意能力的人自愿随行或自愿停留的……”）重复了第 71–75 行的同意规则；第 204 行的一般故意和事实认识错误，重复了第 79–81 行、第 115 行和表格。“#### 绑架的犯意与相关规则”（第 202–206 行）下的三条互不相干。建议：删去第 192 行，把第 190 行的标题改为“#### 谎称绑架索取赎金”；取消第 202 行的标题，把“自愿醉态不是抗辩（见 [[F.6]]），事实认识错误须真诚且合理”并入第 115 行“普通绑架……是一般故意犯罪”之后，重罪谋杀一条接在第 115 行那一段的末尾，“绑架是持续犯”一条移到“#### 跨州犯罪的属地管辖”里第 216 行的列表之后（后面两个例题和时间线都要用到它）；“MPC 的绑架要求法定目的……至多成立较轻的罪”已见第 138 行和第 254 行，可以删去。", "C.9 的“#### 绑架的三种定义”（第 95–144 行）装得太多：一张表、早期普通法、多数规则、加重绑架、MPC 的两组列举、MPC 的罪名等级和两个例题都在一个小标题下。建议从第 123 行“MPC 的绑架同时要求特定的行为和特定的目的”起另立“#### MPC 的绑架”，C.4 已有“#### MPC 的抢劫罪”的先例。", "C.10 的例题“撞断加油机”（第 328–332 行）和它的图（第 334–366 行）放在“#### 恶意”下，但分析用到的两条规则在后面才讲：爆炸引起的火算不算焚烧（第 376–398 行），楼下营业、楼上住人的整栋楼算不算住宅（第 412 行）。它们还把“木屋里的火堆”与对照的“掉进干草堆的烟蒂”（第 368 行）隔开了。建议：“恶意”下只留木屋和烟蒂两个例题，前后相接；“撞断加油机”连同图移到“#### 住宅”末尾（第 412 行之后），作为普通法四个要件的综合例题。", "C.11 正文的顺序与流程图不一致，例题因此走在规则前面。图“判断持有是否成立”依次问支配和控制、两项明知、自愿行为，正文却把“#### 持有作为自愿行为”（第 577 行）排在“#### 两项明知”（第 613 行）之前；例题“递到手里的一小包”（第 592 行）的关键是“认出是海洛因”，即对物品性质的明知，这条规则要到下一个小标题才讲。建议把“#### 两项明知”整段（第 613–644 行）移到“#### 持有作为自愿行为”之前，旧稿也是先讲两项明知。", "C.10 关于按哪一套法律作答的说明分散在三处：第 294 行（题目写明普通法或给出法条）、第 445 行（没有给出法条时）和第 470 行的易错点。读者要把前两处拼起来才得到完整的规则。建议把第 445 行第一句并入第 294 行，写成“题目写明按普通法作答，或者没有给出法条的，四个要件逐一检查；给出法条的，以法条为准”，第 445 行只保留“考查恶意或焚烧的题目常常默认……”这一层意思。", "C.9 的三个易错点没有收入假绑架。刷题要点把它列为典型的出错之处，新稿只写成正文一句话和一个例题（第 194–200 行），在隐藏正文和例题的要点模式下看不到。建议加一个易错点（与图表意见第 5 条至少取其一，可以都做）：标题“索要赎金不等于绑架”，正文“‘被告索要了赎金，所以成立绑架或绑架未遂’这一说法是错的。所谓的人质自愿停留、行动自由的，没有拘禁；被告从未打算扣人的，也没有未遂所要求的故意。被告对交钱的人成立敲诈勒索，或者诈骗取财未遂。”其余七个易错点都写明了错误的说法和正确的规则，不需要改。"]}}}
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
