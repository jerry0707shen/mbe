export const meta = {
  name: 'fill-conlaw-f1b',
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
const units = [{"subject": "conlaw", "subjectName": "宪法", "name": "K-1", "chapter": "K", "code": "K", "title": "平等保护（第五与第十四修正案）", "en": "Equal Protection (Fifth and Fourteenth Amendments)", "part": 1, "parts": 1, "codes": ["K.1", "K.2", "K.3"], "next": "K.4", "overview": false}, {"subject": "conlaw", "subjectName": "宪法", "name": "E-1", "chapter": "E", "code": "E", "title": "联邦各分支之间的关系", "en": "Separation of Powers Among the Federal Branches", "part": 1, "parts": 1, "codes": ["E.1", "E.2", "E.3", "E.4"], "next": "E.5", "overview": false}, {"subject": "conlaw", "subjectName": "宪法", "name": "A-1", "chapter": "A", "code": "A", "title": "联邦法院管辖权的宪法限制", "en": "Constitutional Limits on Federal Court Jurisdiction", "part": 1, "parts": 1, "codes": ["A.1", "A.2", "A.3", "A.4"], "next": "A.5", "overview": false}, {"subject": "conlaw", "subjectName": "宪法", "name": "N-1", "chapter": "N", "code": "N", "title": "宗教自由（第一修正案）", "en": "Freedom of Religion (First Amendment)", "part": 1, "parts": 1, "codes": ["N.1", "N.2"], "next": "N.3", "overview": false}, {"subject": "conlaw", "subjectName": "宪法", "name": "G-1", "chapter": "G", "code": "G", "title": "联邦制对州权力的限制", "en": "Federalism Limits on State Power", "part": 1, "parts": 2, "codes": ["G.1", "G.1(a)", "G.1(b)", "G.2"], "next": "", "overview": false}]
const GAPS = {"K-1": [{"file": "K-1", "code": "K.3", "topic": "第十二修正案：选举人对总统和副总统分别投票（官方提纲 VII.B）", "kind": "missing", "severity": "medium", "detail": "官方提纲要求的是「各州选举人对总统和副总统分别投票」。宪法一科没有出现第十二修正案，分别投票的规则没有写；只有 E.2 表「一院或两院单独行使的权力」里两行讲到无人过半数时由众议院选总统、参议院选副总统，K.3 讲了州对选举人的控制。建议在 K.3「总统选举人与国会议员的资格」里 Chiafalo 一段之后加一段「第十二修正案：选举人的投票与计票」，E.2 表中两行加指引。内容：\n（1）背景。原第二条第 1 款第 3 项让每名选举人投两票而不区分总统和副总统，得票第二的人任副总统；1800 年 Jefferson 与 Burr 得票相同，1804 年批准的第十二修正案取代了这一项。\n（2）规则。选举人在各自的州集会，用分开的选票（distinct ballots）分别选举总统和副总统；所投的两个人选中至少有一人不得与选举人是同一州的居民；选举人对两个职位分别造册，签名、证明并密封，送交参议院议长；参议院议长在参众两院全体在场时开启，然后计票。\n（3）当选。获得被任命的选举人总数过半数的票当选，现在是 538 票中的 270 票（538 = 435 + 100 + 第二十三修正案给哥伦比亚特区的 3 票）。\n（4）无人过半数时的补选。总统：众议院从得票最多的不超过三人中立即投票选举，按州投票，每州一票，法定人数是三分之二的州有议员出席，须获全部州的过半数（26 州）。副总统：参议院从得票最多的两人中选举，法定人数是参议员总数的三分之二，须获参议员总数的过半数（51 票）。\n（5）副总统的资格。依宪法没有资格任总统的人，也没有资格任副总统。\n（6）相关条款。任期开始（1 月 20 日）时总统尚未选出的，由当选副总统代行总统职务直到总统产生（第二十修正案第 3 款，取代了第十二修正案原文中的 3 月 4 日规定）；国会决定选任选举人的时间和选举人投票的日期，投票日全国一致（Art. II, § 1, cl. 4）；国会议员和担任合众国受信任或有薪俸职务的人不得被任命为选举人（Art. II, § 1, cl. 2）；任命方式由州议会决定（McPherson v. Blacker），州可以要求选举人作出承诺并约束其投票（Ray v. Blair；Chiafalo，本节已讲）。\n（7）易错点。选举人不是投一张联名票，而是对两个职位各投一票，各自计票、各自须过半数；两个职位的补选机构、候选人范围和表决方式都不同（众议院、前三名、按州；参议院、前两名、按人）。", "evidence": "在 content/conlaw 检索「第十二修正案|Twelfth|选举人|第二十修正案|第二十三修正案」：没有出现「第十二修正案」；E-1 第 547、551 行（E.2 表）两行讲补选但未点明出处，也没有前三名、前两名和法定人数；K-1 第 1408–1440 行只讲 Art. II § 1 cl. 2 和 Chiafalo；K-1 第 1259 行一句「选举人团由宪法自己规定」。", "lens": "scope"}, {"file": "K-1", "code": "K.3", "topic": "第十二修正案：选举人分别投票选举总统和副总统", "kind": "missing", "severity": "low", "detail": "加州官方范围单列 Twelfth Amendment（总统、副总统由选举人分别投票），教材 K.3「总统选举人与国会议员的资格」只讲第二条第 1 款和 *Chiafalo*，各科通篇没有提到第十二修正案。建议在该小标题下补一段（不必另立一节）：（1）第十二修正案（1804 年）改变了选举人的投票方式。原先每名选举人投两票而不区分总统和副总统，得票最多者任总统、次多者任副总统；修正案要求选举人在各自的州集会，用不同的选票分别选举总统和副总统，所投的两人中至少有一人不是与选举人同州的居民；各州的结果签署封存后送交参议院议长，由其在参众两院面前开启，然后计票。（2）当选条件：得票最多，并且达到被任命的选举人总数的过半数。（3）无人过半数时的补充选举：总统由众议院在得票最多的不超过三人中立即选出，按州投票、每州一票，须有三分之二的州有议员出席才构成法定人数，获得全部州的过半数才当选；副总统由参议院在得票最多的两人中选出，法定人数是参议员总数的三分之二，须获参议员总数的过半数。（4）资格：依宪法没有资格担任总统的人，也没有资格担任副总统。（5）衔接：选举人如何任命由各州议会决定，州可以约束并处罚不按承诺投票的选举人（*Chiafalo*，本节已有）；选举人团不适用一人一票（本节已有）。", "evidence": "content/scope/conlaw.txt 第 119–120 行列有 Twelfth Amendment。检索 第十二修正案、Twelfth、12th、分别投票 在 content/ 各科的 .md 文件中均无命中；content/conlaw/K-1.md 第 1408–1440 行只引用 `U.S. Const. art. II, § 1, cl. 2` 和 Chiafalo。条文核对自 Cornell LII /constitution/amendmentxii。", "lens": "mbe"}, {"file": "K-1", "code": "K.3", "topic": "第十二修正案：全科没有点名，缺“分别投票”", "kind": "missing", "severity": "low", "detail": "全科没有出现“第十二修正案”（Content Map VII.B）。E-1.md:547、551 的表里有“无人获得选举人票过半数时众议院选总统、参议院选副总统”，K-1.md:1433 讲了第二条的选举人任命和 *Chiafalo*，但都没有点明出处，也没有“分别投票”这一条。在 K.3“总统选举人与国会议员的资格”加两三句即可：\n`U.S. Const. amend. XII`（1804 年）规定，选举人在本州集会，对总统和副总统分别投票，所投的两人中至少一人不得与选举人同为一州居民；当选须获得被任命的选举人总数的过半数。无人过半数时，众议院从得票最多的不超过三人中选举总统，每州一票，须有三分之二的州有议员出席、获全部州的过半数；参议院从得票最多的两人中选举副总统，须有全体参议员的三分之二出席、获全体参议员的过半数。依宪法没有资格任总统的人，也没有资格任副总统。修正案只规定选举人如何投票和计票，没有赋予选举人自行决定的权利，州可以约束选举人（*Chiafalo*，已有）。\n英文规则：Under the Twelfth Amendment, electors cast distinct ballots for President and Vice President. A candidate needs a majority of the electors appointed; failing that, the House chooses the President from the top three candidates, voting by state with each state having one vote, and the Senate chooses the Vice President from the top two.", "evidence": "grep “第十二修正案|amend. XII|Twelfth” 全科 0 次；grep “选举人票|选举人团” 只有 E-1.md:547、551 和 K-1.md:1259；K-1.md:1408–1441（K.3 末段）读过。scope/conlaw.txt 第 119–120 行列有 Twelfth Amendment。", "lens": "essay"}, {"file": "K-1", "code": "K.1", "topic": "契约条款的标准写“重大而正当的公共目的”，术语表和 M.4 写“重大且正当”", "kind": "contradiction", "severity": "low", "detail": "K.1 陷阱“契约条款与契约自由”写“只要是为重大而正当的公共目的采取的合理手段，即可维持”。术语表为“Significant and Legitimate Public Purpose 重大且正当的公共目的”，M.4（术语定义及 10 余处）和 G.1 都写“重大且正当的公共目的”。应改为“重大且正当的公共目的”。", "evidence": "K-1.md 第828行；glossary/conlaw.tsv 第249行；M-1.md 第612、644、661、664、759、764、766、786、793行；G-1.md 第332行。", "lens": "consistency"}, {"file": "K-1", "code": "", "topic": "全书术语译名统一（总编决定）", "kind": "contradiction", "severity": "medium", "lens": "terms", "detail": "全书七科的术语译名已经统一，下列术语在本文件里还有旧的译法，请改为统一的译名：指这一法律概念的地方都改（标题、规则框、正文、例题、图表、表格），第一次出现处写成“**译名**（English）”；作普通词语使用的不改；改后读一遍上下文，句子要通顺。术语表 content/glossary/conlaw.tsv 已按决定更新，以它为准。\n- penalty（合同法）：全书统一译作“惩罚性违约金”。本文件 第 935 行“罚金”、第 946 行“罚金”、第 948 行“罚金”、第 953 行“罚金”、第 957 行“罚金”。理由：采纳审稿人的意见。“罚金”在中国法里是刑罚，用来译合同里不可执行的 penalty 会混淆；它相对于 liquidated damages“约定违约金”，指数额过高、意在惩罚的违约金，译“惩罚性违约金”。contracts 28 处、property C-2、H-2 的“罚金”改从之；property J-2、J-3 的 prepayment penalty 改“提前还款违约金”（简称处写“违约金”）。合同条款自己写明“罚金”字样的例题（contracts H-2）可保留引号里的原文。例外：property J-2“第八修正案的过度罚金条款”是 fines，不改；conlaw、criminal、civpro 的“罚金”指刑事或法定罚金，不在此列。contracts、property 术语表 Penalty 相应改，property 新增 Prepayment Penalty；标题 contracts H.10 同步。\n- national origin（conlaw 正文）：全书统一译作“原国籍”。本文件 第 86 行“原籍国”、第 119 行“原籍国”、第 352 行“原籍国”、第 373 行“原籍国”、第 375 行“原籍国”、第 390 行“原籍国”、第 1190 行“原籍国”。理由：property 术语表和 conlaw C-1、M-1 作“原国籍”，是民权立法中译的通行写法；conlaw I-1、K-1 的“原籍国”指的是一国而不是个人的出身，改“原国籍”，并请在 K-1 首次出现处说明它指本人或祖先来自的国家。conlaw 术语表新增 National Origin。criminal I-1 的“原籍国”指遣返的目的国，不属此项。\n- consent decree：全书统一译作“合意判决”。本文件 第 1192 行“同意令”。理由：civpro、conlaw 已有 12 处“合意判决”；conlaw K-1“同意令”、civpro O-1“同意判决”改从之。"}, {"file": "K-1", "code": "", "topic": "术语与术语表不一致（检查工具发现）", "kind": "contradiction", "severity": "low", "lens": "terms", "detail": "检查工具发现本文件里下列“中文（English）”的中文与术语表或全科其他地方不一致。逐条判断：确实是同一概念的两种译法，就改成术语表的译名；只是句子里碰巧出现在括号前面的别的词，或者有意换一种说法解释这个术语，就不改，写明理由。\n- 第 375 行：“…按种族或原籍国（National Origin）”，术语表作“原国籍”。原文：按种族或原籍国（national origin）所作的分类是典型的**可疑分类**（suspect classification），一律适用严格审查。下列情况都不改变审查标准："}], "E-1": [{"file": "E-1", "code": "E.3", "topic": "司法豁免（官方提纲 IV.C 中的 judicial privileges and immunities）只有表格一行", "kind": "thin", "severity": "low", "detail": "行政（D.4）和国会（E.3）的豁免各有整节，司法豁免只有 E.3 表「三个分支人员的豁免」里一行（司法行为民事绝对豁免，除非明显完全没有管辖权，Stump；人事管理等行政行为至多有限豁免，Forrester）。建议在表后加一小段：\n（1）规则。法官就其司法行为享有绝对豁免，不承担民事赔偿责任，即使行为出于恶意、有严重的程序错误或者超出了权限（Bradley v. Fisher；Pierson v. Ray，§ 1983 诉讼同样适用；Stump v. Sparkman；Mireles v. Waco）。豁免是免于被诉，不只是免于赔偿。\n（2）两项例外。其一，行为不是司法行为：看它是不是通常由法官履行的职能、当事人是不是把法官当作法官来打交道（Stump）；解雇、降职法院工作人员是行政行为（Forrester v. White）；法院以制定规则的方式行事的，适用立法豁免的规则（Supreme Court of Virginia v. Consumers Union）。其二，法官明显完全没有管辖权：超越管辖权不够，须是对该类事项根本无权审理，例如遗嘱检验法官审判刑事案件。\n（3）豁免不及于的责任。刑事责任：法官受贿或故意侵犯宪法权利可以被起诉（O'Shea v. Littleton；Ex parte Virginia）。弹劾（E.4）。将来的禁令救济：Pulliam v. Allen (1984) 认定司法豁免不阻止针对法官的禁令和律师费；国会 1996 年修改 § 1983，对法官以司法身份所为的行为，只有在法官违反了确认判决或者无法获得确认救济时才可以发禁令。\n（4）比照司法职能的人员。检察官的公诉职能（表中已有）；证人就其证言，包括警察出庭作证和大陪审团证言（Briscoe v. LaHue；Rehberg v. Paulk）；行政法官和行使裁决职能的机关官员（Butz v. Economou）。法庭记录员没有绝对豁免（Antoine v. Byers & Anderson）。与法官共谋的私人不能分享法官的豁免（Dennis v. Sparks，I.1 已有）。\n（5）例题。州法官未经听证，单方批准一位母亲提出的对其未成年女儿实施绝育的申请，女儿成年后起诉法官——法官免责：批准申请是司法行为，普通管辖法院对此并非明显完全没有管辖权（Stump）。对照：法官因性别解雇缓刑官——行政行为，没有绝对豁免（Forrester）。", "evidence": "在 content/conlaw 检索「Stump|Mireles|Pierson|Forrester|Pulliam|Briscoe|Ex parte Virginia|司法豁免|法官…豁免」：只有 E-1 第 771 行表中一行，以及 I-1 第 508 行一句（Dennis v. Sparks）。第三条法官的任期和薪俸保障在 E.4，已讲清楚，不在此列。", "lens": "scope"}, {"file": "E-1", "code": "E.2", "topic": "“原审管辖权”应为“初审管辖权”", "kind": "contradiction", "severity": "low", "detail": "E.2 例题“参议院委员会裁决州界”的分析写“州与州之间的争议可以由最高法院依原审管辖权审理（见 [[A.2]]）”。术语表为“Original Jurisdiction 初审管辖”，应改为“依初审管辖权审理”，依据同 A-1 条。", "evidence": "E-1.md 检索“原审”1 处（复核时约在第595行，文件正在修改）；glossary/conlaw.tsv 第184行。", "lens": "consistency"}, {"file": "E-1", "code": "E.4", "topic": "总统免职权的用语与 D.1 不一致（“行使执行权的官员”“任意免职”）", "kind": "contradiction", "severity": "low", "detail": "E.4 讲总统免职权时写“总统对行使执行权的官员有免职权（见 [[D.1]]）”（“第三条法官的保障”），图“总统对三类人员的免职权”写“行使执行权的官员 / 可以任意免职；国会不得设置‘因正当理由’的限制”，其下正文写“对行使执行权的官员，总统原则上可以任意免职（at will），不需要说明理由（*Myers v. United States*）”。D.1 是免职权的主节，术语是“**行政权**（executive power）”“行使行政权的官员”（11 处）和“不附理由**随时免职**（at will）”（6 处）；E-1 章首导语自己也写“把立法权、行政权和司法权分别交给国会、总统和联邦法院”，章首“本章的主导判例”表 *Trump v. Slaughter* 一行现已写作“行使行政权的官员须可由总统随时免职”。“执行权”在本科其他章专指国会依内战修正案执行条款享有的立法权（A.1、C.2、I.1、K.3）。应把 E.4 这三处改为“行使行政权的官员”“可以随时免职”“总统原则上可以随时免职（at will）”。E.1 的“国会不得自留执行权”指执行法律之权，可以保留。", "evidence": "E-1.md 检索“行使执行权的官员”3 处、“任意免职”2 处（复核时约在第896、972、979行，文件正在修改），章首表 *Slaughter* 一行（约第156行）；D-1.md 第48、82、98、233、258、291、453行；A-1.md 第194行、C-1.md C.2、I-1.md 第151–158行、K-1.md 第1124行的“执行权”。", "lens": "consistency"}, {"file": "E-1", "code": "E.3", "topic": "总统刑事豁免写“核心宪法权力”，D.4 写“专属宪法权力”；subpoena 写作“传票”", "kind": "contradiction", "severity": "low", "detail": "（1）E.3 表“三个分支人员的豁免”中总统一行写“刑事：核心宪法权力绝对豁免，其他职务行为至少推定豁免（*Trump v. United States*）”，并注明见 [[D.4]]。D.4 的规则框和图写的是“行使专属宪法权力的行为绝对不受刑事追诉”“专属宪法权力 / 绝对豁免”（英文 conclusive and preclusive constitutional authority）。两种说法都出自该判决，但同一类行为在两章用了两个名称，读者会以为是两个范畴。应照 D.4 改为“刑事：专属宪法权力范围内的行为绝对豁免，其他职务行为至少推定豁免”。（2）E-1 有 5 处把 subpoena 写作“传票”：章首导语“国会以调查传票调取总统个人信息”，章首“这三种做法以外……各院进行调查、签发传票”，E.2“进行调查并签发传票（见 [[C.5]]）”，E.3“执行调查传票（*Eastland*）”“委员会签发传票（*Eastland*）”。民诉、证据术语表为“Subpoena 传唤令”，“传票”是 Summons；本科 P.2 用“传唤令”。应改为“传唤令”，与 C.5、D.4、O.12、Q-1 同步（理由和替代方案见 D-1、Q-1 条）。", "evidence": "E-1.md 检索“核心宪法权力”1 处（复核时约在第786行）、“传票”5 处（约第10、123、497、636、648行，文件正在修改）；D-1.md 第886–888行规则框及英文、第912行图；glossary/civpro.tsv 第551、560行。", "lens": "consistency"}, {"file": "E-1", "code": "", "topic": "全书术语译名统一（总编决定）", "kind": "contradiction", "severity": "medium", "lens": "terms", "detail": "全书七科的术语译名已经统一，下列术语在本文件里还有旧的译法，请改为统一的译名：指这一法律概念的地方都改（标题、规则框、正文、例题、图表、表格），第一次出现处写成“**译名**（English）”；作普通词语使用的不改；改后读一遍上下文，句子要通顺。术语表 content/glossary/conlaw.tsv 已按决定更新，以它为准。\n- original jurisdiction：全书统一译作“初审管辖”。本文件 第 587 行“原审管辖”。理由：既定译名。conlaw A-1、B-1、E-1 还留有旧写法“原审管辖”，全部改为“初审管辖”。\n- jury trial：全书统一译作“陪审团审理”；jury trial，各科用“陪审团审理”；right to (a) jury trial / right to trial by jury，各科用“陪审权”。本文件 第 942 行“陪审团审判”。理由：Bench Trial 既定为“法官审理”，jury trial 与之对称作“陪审团审理”（正文已有 90 处）；right to (a) jury trial 用 civpro 术语表的“陪审权”（正文 134 处）。所以“陪审团审判权”改“陪审权”，其余“陪审团审判”改“陪审团审理”。criminal 术语表 Jury Trial、Right to Trial by Jury 两行相应改，标题 L.1 同步。\n- subpoena（conlaw 正文）：全书统一译作“传唤令”。本文件 第 10 行“传票”、第 497 行“传票”、第 599 行“传票”、第 686 行“传票”、第 698 行“传票”。理由：civpro、evidence 术语表以“传唤令”译 subpoena，“传票”留给 summons。conlaw 正文 70 余处“传票”除一处外都指 subpoena（国会调查、大陪审团、州检察长的 subpoena），改“传唤令”，subpoena duces tecum 作“文件传唤令”。例外：M-1“收到传票后没有出庭”指 summons，不改。"}], "A-1": [{"file": "A-1", "code": "A.2", "topic": "Original Jurisdiction 的译名：正文和节标题用“原审管辖”，术语表是“初审管辖”", "kind": "contradiction", "severity": "medium", "detail": "A-1 通篇把 original jurisdiction 写作“原审管辖”，共 26 行：章首结构图（“A.2 最高法院的管辖 / 原审与上诉”“原审管辖由宪法限定”“另有原审管辖”）和分析步骤，A.1“州与州之间的诉讼由最高法院行使专属的原审管辖”，A.2 节标题“最高法院的原审与上诉管辖及国会的控制”、小标题“原审管辖”、术语定义“**原审管辖**（original jurisdiction）”、图“最高法院原审管辖的分类”、例题“县提起的原审诉讼”、图中“原审起诉”、陷阱“原审与上诉的区分”等。本科术语表和民诉术语表都是“Original Jurisdiction 初审管辖”，民诉正文 51 处全用“初审管辖”、没有“原审管辖”；AUTHORING.md 规定译名以术语表为准、同一概念全书只用一个译名；统稿待办（content/_source/_scripts/TODO-final.md 第7行）已写明“Original Jurisdiction：统一为‘初审管辖’”，并注明术语表已改、正文和标题在统稿时改。中文里“原审”通常指作出被复审裁判的下级法院，与这里“第一审”的意思正好相反。应把 A-1 中的“原审管辖/原审管辖权/原审诉讼/原审起诉/原审与上诉”一律改为“初审管辖/初审管辖权/初审诉讼/初审起诉/初审与上诉”，术语定义写“**初审管辖**（original jurisdiction）指最高法院作为第一审法院直接受理案件”，A.2 节标题改为“最高法院的初审与上诉管辖及国会的控制”。content/outline/conlaw.txt 第6行的 A.2 标题须同步修改，因为各章 [[A.2]] 的链接文字由提纲生成。B-1、E-1、G-2 的零星用法另条报告。", "evidence": "检索“原审”：A-1.md 第19、44、65、156、378、381、392、396、398、400、405、407、424、426、431、434、437、441、443、453、460、476、482、538、566、567行，B-1 1 行，E-1 1 行，G-2 2 行；glossary/conlaw.tsv 第184行、glossary/civpro.tsv 第385行；civpro/*.md“初审管辖”51 处、“原审管辖”0 处；outline/conlaw.txt 第6行；TODO-final.md 第7行；AUTHORING.md“术语、引注和强调”。", "lens": "consistency"}, {"file": "A-1", "code": "", "topic": "全书术语译名统一（总编决定）", "kind": "contradiction", "severity": "medium", "lens": "terms", "detail": "全书七科的术语译名已经统一，下列术语在本文件里还有旧的译法，请改为统一的译名：指这一法律概念的地方都改（标题、规则框、正文、例题、图表、表格），第一次出现处写成“**译名**（English）”；作普通词语使用的不改；改后读一遍上下文，句子要通顺。术语表 content/glossary/conlaw.tsv 已按决定更新，以它为准。\n- original jurisdiction：全书统一译作“初审管辖”。本文件 第 19 行“原审管辖”、第 69 行“原审管辖”、第 90 行“原审管辖”、第 222 行“原审管辖”、第 439 行“原审管辖”、第 450 行“原审管辖”、第 454 行“原审管辖”、第 456 行“原审管辖”、第 458 行“原审管辖”、第 463 行“原审管辖”、第 465 行“原审管辖”、第 482 行“原审管辖” 等共 22 处。理由：既定译名。conlaw A-1、B-1、E-1 还留有旧写法“原审管辖”，全部改为“初审管辖”。"}], "G-1": [{"file": "G-1", "code": "G.1", "topic": "第四条特权与豁免条款的检验用语与 M.1 不一致", "kind": "contradiction", "severity": "low", "detail": "G.1 表“休眠商业条款与第四条特权与豁免条款”的审查标准一栏写“州须有实质理由，差别待遇须与该理由有实质关系”；G.1(a) 例题“市政工程的本地雇工比例”的分析写“市政府必须证明差别待遇有实质理由并与该理由密切相关”。M.1 是这一条款的主节，检验的两项是“实质理由”和“**实质关联**（substantial relationship）”，全节及两张对照表都写“州证明实质理由和实质关联”；术语表为“Substantial Relationship 实质关联”。同一检验在 G-1 内部就有两种说法，又都与 M.1 不同。应改为：表中写“州须证明实质理由和实质关联”，例题写“市政府必须证明差别待遇有实质理由，并与该理由有实质关联”。", "evidence": "G-1.md 第200、566行；M-1.md 第40、76、94、186、194、203、219、233、256、408行；glossary/conlaw.tsv 第272行。", "lens": "consistency"}], "N-1": [{"file": "N-1", "code": "N.2", "topic": "“举证责任”应为“说服责任”", "kind": "contradiction", "severity": "low", "detail": "N.2 例题“拒绝治疗致死不发抚恤金”之后写“严格审查之下，举证责任在政府”，表“两类法律的审查”的行名是“举证责任”。本科术语表为“Burden of Persuasion 说服责任”，K 章、J.1(a)、L.1(b) 讲同一问题（各档审查由谁负责说服法院）都用“说服责任”；“举证责任”不在任何一科的术语表里。应改为“严格审查之下，说服责任在政府”，表的行名改为“说服责任”。", "evidence": "N-1.md 第752、761行；K-1.md 第340行等 23 处；J-1.md 第508、532行；glossary/conlaw.tsv 第25行。", "lens": "consistency"}, {"file": "N-1", "code": "", "topic": "全书术语译名统一（总编决定）", "kind": "contradiction", "severity": "medium", "lens": "terms", "detail": "全书七科的术语译名已经统一，下列术语在本文件里还有旧的译法，请改为统一的译名：指这一法律概念的地方都改（标题、规则框、正文、例题、图表、表格），第一次出现处写成“**译名**（English）”；作普通词语使用的不改；改后读一遍上下文，句子要通顺。术语表 content/glossary/conlaw.tsv 已按决定更新，以它为准。\n- burden of proof（conlaw、contracts、property、torts 正文）：全书统一译作“证明责任”。本文件 第 862 行“举证责任”、第 871 行“举证责任”。理由：各科术语表和绝大多数正文用“证明责任”；它包括提出证据的责任和说服责任两层，“举证责任”只相当于前者。这四科里的“举证责任”都在讲美国法，直接替换。"}]}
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
