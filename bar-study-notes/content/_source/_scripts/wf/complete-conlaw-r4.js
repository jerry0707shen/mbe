export const meta = {
  name: 'complete-conlaw-r4',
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
const cfg = {"subject": "conlaw", "subjectName": "宪法", "caRequired": false, "files": [{"name": "A-1", "codes": ["A.1", "A.2", "A.3", "A.4"], "title": "联邦法院管辖权的宪法限制", "next": "A.5"}, {"name": "B-1", "codes": ["B.1", "B.1(a)", "B.1(b)", "B.2", "B.2(a)", "B.3"], "title": "可诉性", "next": "B.4"}, {"name": "C-1", "codes": ["C.1", "C.2", "C.3", "C.4", "C.5", "C.6"], "title": "国会的权力", "next": "C.7"}, {"name": "D-1", "codes": ["D.1", "D.2", "D.3", "D.4"], "title": "总统的权力", "next": "D.5"}, {"name": "E-1", "codes": ["E.1", "E.2", "E.3", "E.4"], "title": "联邦各分支之间的关系", "next": "E.5"}, {"name": "F-1", "codes": ["F.1", "F.2"], "title": "政府间豁免", "next": "F.3"}, {"name": "G-1", "codes": ["G.1", "G.1(a)", "G.1(b)", "G.2"], "title": "联邦制对州权力的限制", "next": ""}, {"name": "G-2", "codes": ["G.3", "G.4"], "title": "联邦制对州权力的限制", "next": "G.5"}, {"name": "H-1", "codes": ["H.1"], "title": "纳入原则", "next": "H.2"}, {"name": "I-1", "codes": ["I.1"], "title": "州行为要件", "next": "I.2"}, {"name": "J-1", "codes": ["J.1", "J.1(a)", "J.2", "J.3"], "title": "正当程序（第五与第十四修正案）", "next": "J.4"}, {"name": "K-1", "codes": ["K.1", "K.2", "K.3"], "title": "平等保护（第五与第十四修正案）", "next": "K.4"}, {"name": "L-1", "codes": ["L.1", "L.1(a)", "L.1(b)"], "title": "征收（第五修正案）", "next": "L.2"}, {"name": "M-1", "codes": ["M.1", "M.2", "M.3", "M.4", "M.4(a)", "M.4(b)", "M.5", "M.6"], "title": "其他保护", "next": "M.7"}, {"name": "N-1", "codes": ["N.1", "N.2"], "title": "宗教自由（第一修正案）", "next": "N.3"}, {"name": "O-1", "codes": ["O.1", "O.2", "O.3", "O.4", "O.4(a)", "O.4(b)"], "title": "言论自由（第一修正案）", "next": ""}, {"name": "O-2", "codes": ["O.5", "O.6", "O.7", "O.8", "O.9", "O.10", "O.11", "O.12"], "title": "言论自由（第一修正案）", "next": ""}, {"name": "O-3", "codes": ["O.13", "O.14", "O.14(a)", "O.15"], "title": "言论自由（第一修正案）", "next": "O.16"}, {"name": "P-1", "codes": ["P.1", "P.1(a)", "P.2", "P.3"], "title": "新闻自由（第一修正案）", "next": "P.4"}, {"name": "Q-1", "codes": ["Q.1", "Q.2"], "title": "结社自由（第一修正案）", "next": "Q.3"}]}
const units = [{"subject": "conlaw", "subjectName": "宪法", "name": "C-1", "chapter": "C", "code": "C", "title": "国会的权力", "en": "Congressional Powers", "part": 1, "parts": 1, "codes": ["C.1", "C.2", "C.3", "C.4", "C.5", "C.6"], "next": "C.7", "overview": false}]
const GAPS = {"C-1": [{"file": "C-1", "code": "C.5", "topic": "第十四修正案公民身份条款（出生公民权）与 Trump v. Barbara（2026）", "kind": "missing", "severity": "high", "detail": "全科只有 C.5「归化与移民」末尾一句（“在美国出生或归化并受其管辖的人，依第十四修正案是美国公民”），没有点出条款名称，没有解释“受其管辖”和例外，也没有 2026 年的主导判例；加州官方范围在第十四修正案下单列 Citizenship clause。建议把这一句扩写成 C.5 内的一个小标题「公民身份条款」，并在 M.2 开头加一句交叉引用。应写入：（1）条文与地位：第十四修正案第 1 款第一句规定，凡在合众国出生或归化、并受其管辖的人，都是合众国公民和其居住州的公民（All persons born or naturalized in the United States, and subject to the jurisdiction thereof, are citizens of the United States and of the State wherein they reside）。它推翻 *Dred Scott v. Sandford*（1857），把普通法的出生地主义（jus soli）写入宪法；出生公民身份来自宪法本身，国会立法和总统的行政命令都不能缩减。（2）两项要件：出生在美国境内；出生时“受其管辖”，指受美国的统治权力和法律约束，不是指父母对美国负有政治效忠。父母的国籍、移民身份、在美国有无住所（domicile）都不相干。（3）判例：*United States v. Wong Kim Ark*（1898）——父母是中国籍居民、依当时法律不得归化，本人出生在旧金山，生而为美国公民。*Trump v. Barbara*（No. 25-365，2026 年 6 月 30 日，Roberts 首席大法官执笔）——父母非法居留或者只是临时居留的，在美国出生的子女同样“受其管辖”，出生即为公民；2025 年 1 月 20 日第 14160 号行政命令否认这两类子女的公民身份，与公民身份条款不符。判决明确拒绝以父母在美国有住所为条件，并指出“管辖”沿用 *Schooner Exchange v. McFaddon* 的含义，即一国在其领土内的完整统治权。（4）狭窄的例外（不“受其管辖”）：外国大使、公使等享有外交豁免者的子女；敌军占领美国领土期间占领者所生的子女；历史上出生在部落主权之下的印第安部落成员（*Elk v. Wilkins*, 1884），这一类现已由国会立法给予出生公民身份（`8 U.S.C. § 1401(b)`）。（5）与归化权的分界：在美国境外出生、因父母是美国公民而取得国籍的人，公民身份来自国会立法而不是第十四修正案，国会可以附加在美国居住满一定年限等条件，不满足即丧失（*Rogers v. Bellei*, 1971）。（6）丧失：宪法上的公民身份只能因本人自愿放弃而丧失（*Afroyim v. Rusk*，教材已有）；政府须证明当事人不仅自愿实施了法定的脱籍行为，而且有放弃国籍的意思，证明标准可以是优势证据（*Vance v. Terrazas*, 1980）。归化公民与出生公民地位平等，国会不能规定归化公民回原籍国连续居住三年即丧失国籍（*Schneider v. Rusk*, 1964）；以欺诈或非法手段取得的归化可以撤销。（7）州公民身份：合众国公民在哪个州居住就是哪个州的公民，州不能按居住时间长短把公民分成等级（与 M.2 的 *Saenz v. Roe* 衔接）。（8）答题提示：题目给出国会立法或总统命令规定“父母无合法身份或仅持临时签证者在美国出生的子女不是公民”，结论是违宪，依据是公民身份条款，不是平等保护或正当程序；只需排查外交官子女等例外。", "evidence": "在 content/conlaw/*.md 检索 Wong Kim Ark、Barbara、Citizenship Clause、公民身份条款、出生公民、jus soli、出生地、属地、Dred Scott、Bellei、Terrazas、Schneider v. Rusk、Elk v. Wilkins 均无命中；唯一相关文字是 content/conlaw/C-1.md 第 968 行一句；M-1.md 的 M.2（第 259 行起）只讲特权或豁免条款。其他各科也无命中。content/scope/conlaw.txt 第 125 行列有 Citizenship clause。判决内容核对自 Cornell LII：/supremecourt/text/25-365（Trump v. Barbara 判决要旨与表决）、/supremecourt/text/401/815（Rogers v. Bellei）、/supremecourt/text/444/252（Vance v. Terrazas）、/uscode/text/8/1401。", "lens": "mbe"}, {"file": "C-1", "code": "C.4", "topic": "开支权：条件只约束自愿并知情接受的人，未同意的个人不承担个人赔偿责任（Landor, 2026）", "kind": "outdated", "severity": "medium", "detail": "C.4「条件明确及其后果」讲到违反条件通常导致停拨款项、私人能否依 § 1983 起诉（*Gonzaga*、*Talevski*、*Medina*），没有 2026 年的 *Landor v. Louisiana Department of Corrections and Public Safety*（No. 23-1197，2026 年 6 月 23 日，6 比 3，Gorsuch 执笔）。应补一项后果：（1）规则：开支权不是规制行为的权力。国会可以给拨款附条件，接受者违反条件的，通常的后果是终止拨款；终止拨款以外的制裁（例如允许私人起诉索赔），只能加在自愿并且知情地同意承担的人身上（合同类比，*Pennhurst*）。因此，依开支权制定的法律不能使没有与联邦政府达成协议的个人以个人身份（personal capacity）承担赔偿责任。（2）案情与结论：州监狱的狱警强行剃掉一名拉斯塔法里教徒囚犯的头发，囚犯依 RLUIPA（作为接受联邦经费的条件适用于州监狱系统）起诉狱警个人请求赔偿。接受拨款的是州监狱系统，狱警个人不是协议的当事人，也没有人主张他们同意过应诉，诉讼不能对狱警个人进行。（3）被否定的四个理由：狱警是接受者的代理人（本人违约，代理人不因此对第三人负责）；*Dole* 的各项要求已经满足（那些要求是在自愿、知情的同意之外另加的，不能替代同意）；狱警的工资里有联邦的钱（照此推论，只要有一分钱联邦经费流到某人手里，国会就能直接规制他，等于一般治安权）；必要且适当条款（*Sabri v. United States* 允许国会处罚对受资助机构人员的贿赂，是为了保护联邦经费不被侵蚀；对未同意的个人设诉因，保护的不是经费）。（4）与已有内容的衔接：州接受 RLUIPA 经费不等于放弃对金钱赔偿的主权豁免（*Sossamon v. Texas*，A.1 已引用）；加上本案，RLUIPA 之下对州和州官员实际上只剩禁令和确认判决。RFRA 不是开支权立法，联邦官员可以被以个人身份请求赔偿（*Tanzin v. Tanvir*, 2020）。建议在 N.2「制定法上的保护」表格中 RLUIPA 一行的说明栏加一句交叉引用。（5）答题提示：题目问国会能否凭开支权直接给没有接受拨款的私人或州雇员设定义务和赔偿责任，答案是否定的；要这样做须另有商业条款、第十四修正案第 5 款等规制权作依据。", "evidence": "检索 Landor、Tanzin、Sabri、personal capacity 在 content/conlaw/*.md 无命中（Sossamon 只见于 A-1.md 第 168 行）；content/conlaw/C-1.md 第 806–853 行的后果部分止于 Medina（2025）；N-1.md 第 896–908 行的 RLUIPA 说明未涉及救济。判决核对自 Cornell LII /supremecourt/text/23-1197（要旨与表决）、/supremecourt/text/541/600（Sabri）。", "lens": "mbe"}, {"file": "C-1", "code": "C.5", "topic": "第十四修正案公民身份条款（出生公民权）：只有一句话，未收 Wong Kim Ark 和 2026 年的 Trump v. Barbara", "kind": "thin", "severity": "medium", "detail": "现状：公民身份条款是加州 Content Map 单列的一项（VII.D.1），全科只有 C-1.md:968 一句（出生或归化并受管辖者是公民；国会不能取消国籍，*Afroyim*）。没有要件和例外，没有 *Wong Kim Ark*，也没有 2026 年 6 月 30 日的 *Trump v. Barbara*；教材其他章已收同月的 *Slaughter*、*Cook*、*NRSC*、*B.P.J.*，此案漏收。建议把 C.5“归化与移民”里的这一句扩成小标题“公民身份条款”，并在 M.2“美国公民身份的权利”加交叉引用。应写入：\n（1）条文：`U.S. Const. amend. XIV, § 1` 第一句，All persons born or naturalized in the United States, and subject to the jurisdiction thereof, are citizens of the United States and of the State wherein they reside。它推翻 *Dred Scott v. Sandford*，把普通法的出生地原则（jus soli）写入宪法；美国公民住在哪个州就是哪个州的公民，州不能另设条件。\n（2）要件两项：在美国出生（或归化）；受美国管辖。“受管辖”指受美国的统治权和法律约束，不看父母的国籍、住所或移民身份。例外很窄：外国外交官的子女；敌军占领区内敌方人员的子女；历史上属于印第安部落成员的人（*Elk v. Wilkins*，1884；后由国会立法赋予公民身份，现 `8 U.S.C. § 1401(b)`）。\n（3）*United States v. Wong Kim Ark* (1898)：父母是在美国有住所的中国公民、依当时法律不能归化，本人生于旧金山，生来就是美国公民。\n（4）*Trump v. Barbara* (2026)：第 14160 号行政命令规定，父母非法居留或只是临时居留的，其在美国出生的子女不“受美国管辖”、不是公民。最高法院维持了禁止执行该命令的初步禁令：这些子女受美国管辖，依公民身份条款生来就是公民；条款沿用普通法规则，没有“父母须在美国有住所”的要求，*Wong Kim Ark* 也不能作这样的限缩解读。法院意见由首席大法官 Roberts 撰写（Sotomayor、Kagan、Barrett、Jackson 加入），Kavanaugh 同意判决结果并部分反对，Thomas、Alito、Gorsuch 反对。\n（5）丧失：依条款取得的公民身份，国会和总统都不能剥夺，只能由本人自愿放弃（*Afroyim*；放弃的意图由政府以优势证据证明，*Vance v. Terrazas*）。\n英文规则：Under the Citizenship Clause, every person born in the United States and subject to its jurisdiction is a citizen at birth, regardless of the parents' citizenship, domicile, or immigration status. The only exceptions are children of foreign diplomats, children of enemy forces in hostile occupation, and, historically, members of Indian tribes. Citizenship so acquired cannot be withdrawn by Congress or the President; it is lost only by voluntary relinquishment.\n答题提示：行政命令或州法按父母的身份否认出生公民权的，直接依公民身份条款认定违宪，不必进入平等保护的审查档次。", "evidence": "在 content/conlaw/*.md 中 grep “Wong Kim Ark|Trump v. Barbara|公民身份条款|Citizenship Clause|出生公民|jus soli|Dred Scott|Elk v. Wilkins|Terrazas” 全部 0 次；相关内容只有 C-1.md:968 一句，M-1.md:262–273（M.2）只讲特权或豁免条款。scope/conlaw.txt 第 125 行列有 Citizenship clause。在 www.law.cornell.edu/supremecourt/text/25-365 读了 Trump v. Barbara 的判决提要（2026-06-30 判决，Affirmed），要旨和表决情况据此核对。", "lens": "essay"}, {"file": "C-1", "code": "C.2", "topic": "第十五修正案执行权的范围：C.2 的说法与 K.3（*Louisiana v. Callais*）不一致", "kind": "contradiction", "severity": "medium", "detail": "C.2“第十五修正案”小节说，最高法院“也曾认可国会禁止只有歧视效果、未能证明歧视目的的投票做法（*City of Rome v. United States*）”，随后讲限度时只举了 *Shelby County v. Holder*。读者由此得到的结论是：国会可以依第十五修正案第 2 款禁止只有歧视效果的投票做法。K.3 对现行法的表述相反：2026 年的 *Louisiana v. Callais*“第十五修正案只禁止有意的歧视，国会的执行立法不能把单纯的差别影响定为违法；因此，只有在全部情况足以有力地推断存在有意歧视时，第 2 条才成立责任”，并明说“‘依《投票权法》只需证明歧视性的结果、与意图无关’这一概括已不准确”。两节对同一项权力的范围说法不一致，C-1 全章没有提到 *Callais*。C.2 应与 K.3 对齐：把 *City of Rome* 一句写成历史性的陈述（1980 年的 *City of Rome* 曾维持《投票权法》只看歧视效果的预先审查标准），并在“这项权力也有限度”一段补上第二项限度：“2026 年的 *Louisiana v. Callais* 认定，第十五修正案只禁止有意的歧视，国会的执行立法不能把单纯的差别影响定为违法；《投票权法》第 2 条只在全部情况足以有力推断存在有意歧视时成立责任（见 [[K.3]]）。”C.2 规则框和表“三条内战修正案及其执行条款”里“禁止投票中的种族歧视”的概括可以保留。注意：C.2 对 *City of Rome* 的描述本身与判决相符（已在 Cornell 核对 446 U.S. 156）；*Callais* 2026 年的判决文本在 Cornell 上查不到，该案页面（/supremecourt/text/24-109）只有 2025 年 6 月 27 日恢复辩论的命令。本条只确认两章不一致，改 C.2 之前请先确认 K.3 对 *Callais* 的表述，以 K.3 的最终表述为准。", "evidence": "C-1.md“#### 第十五修正案”小节三段（复核时约在第534–538行，该文件正在修改，行号以文字为准），全章检索 Callais 为 0；K-1.md 第368、1312、1363–1369、1379、1389行；其余各章无 Callais；Cornell /supremecourt/text/446/156 载有“the Act's ban on electoral changes that are discriminatory in effect is an appropriate method of promoting the Fifteenth Amendment's purposes”；Cornell /supremecourt/text/24-109 仅载 2025-06-27 命令和 Thomas 大法官的异议。", "lens": "consistency"}, {"file": "C-1", "code": "C.2", "topic": "disability 在 C-1 写“残障”，本科其他各章写“残疾”", "kind": "contradiction", "severity": "low", "detail": "C-1 把作为歧视理由或分类的 disability 写作“残障”，复核时共 9 行 10 处：章首表“常见联邦立法与最直接的权力依据”（“基于性别、宗教、年龄、残障、性取向的歧视”），C.1“私人歧视与商业条款”及例题“本地房东拒租”，C.2“第十三修正案”（“基于性别、宗教、年龄、残障或性取向的私人歧视”）、“一致性与相称性的判断”（“年龄、残障（*City of Cleburne*）”“《美国残疾人法》第一章禁止雇主的残障歧视，第二章禁止公共服务中的残障歧视”，同一句里法名用“残疾”、歧视理由用“残障”）、表“反歧视立法可以依据的权力”、陷阱“以第十四修正案支持对私人的规制”，C.4 例题“修缮旧法院的补助”。本科其他各章一律写“残疾”：A.1“残疾分类只受合理依据审查”（*Garrett*），K.1“年龄、财富、残疾”“残疾（*City of Cleburne*）”，I.1 加州框，N.1“种族、性别、年龄、残疾等就业歧视请求”。K.1 是讲分类和审查标准的主节，C-1 应统一改为“残疾”（“残疾歧视”“残疾分类”）。本科术语表没有这一条；不动产术语表有“Disability 残障”，统稿时如果全书改取“残障”，则 A-1、I-1、K-1、N-1 的分类用语一并改，《美国残疾人法》的法名不变。无论取哪一个，本科各章须一致。", "evidence": "C-1.md 检索“残障”（复核时在第86、196、201、370、449、459、549、554、847行附近，文件正在修改，行号以文字为准）；A-1.md 第225行；K-1.md 第99、148、611、824行；I-1.md 第825行；N-1.md 第857行；glossary/property.tsv 第106行；conlaw.tsv 无 disability 条目。", "lens": "consistency"}, {"file": "C-1", "code": "C.1", "topic": "Controlled Substances Act 在 C.1 译《受控物质法》，N.2 和刑法科译《管制物质法》", "kind": "contradiction", "severity": "low", "detail": "C.1 把 Controlled Substances Act 译作《受控物质法》：“实质影响与聚合原则”写“联邦《受控物质法》（Controlled Substances Act）则一律禁止”，例题“自制的野草茶”写“禁令又是《受控物质法》这一综合规制方案的必要部分”。N.2 例题“联邦禁毒法与宗教用茶”两处写《管制物质法》；刑法科也写《管制物质法》（criminal/F-1 第404行），并以“管制物质”“**管制物质类似物**（controlled substance analogue）”为通用术语。同一部法律在本科内有两个译名。应统一为《管制物质法》：C.1 两处改为“联邦《管制物质法》（Controlled Substances Act）”“《管制物质法》这一综合规制方案”。G.3 同样要改（另条）。", "evidence": "C-1.md 检索“受控物质法”2 处（复核时约在第176、246行）；G-2.md 第166行；N-1.md 第913、915行；criminal/F-1.md 第404行，criminal/C-3.md 第635–705行“管制物质”；各科术语表无此条目。", "lens": "consistency"}, {"file": "C-1", "code": "C.5", "topic": "subpoena 写作“传票”（1 处）", "kind": "contradiction", "severity": "low", "detail": "C.5“必要且适当条款”列举国会的附带权力时写“为立法的需要进行调查、举行听证、发出传票”。民诉、证据术语表为“Subpoena 传唤令”，“传票”在民诉术语表里是 Summons；本科 P.2 用的是“传唤令”。应改为“发出传唤令”，与 D.4、E-1、O.12、Q-1 同步（理由和替代方案见 D-1、Q-1 条）。", "evidence": "C-1.md“为立法的需要进行调查、举行听证、发出传票”一句（复核时约在第1073行）；glossary/civpro.tsv 第551、560行；P-1.md 第795行。", "lens": "consistency"}, {"file": "C-1", "code": "", "topic": "术语与术语表不一致（检查工具发现）", "kind": "contradiction", "severity": "low", "lens": "terms", "detail": "检查工具发现本文件里下列“中文（English）”的中文与术语表或全科其他地方不一致。逐条判断：确实是同一概念的两种译法，就改成术语表的译名；只是句子里碰巧出现在括号前面的别的词，或者有意换一种说法解释这个术语，就不改，写明理由。\n- penalty：全科有几种译法（…罚款 / …对犯罪的处罚），本文件第 657 行作“…罚款”。请用 Grep 看全科的用法，定一个并在本文件统一；别的文件要改的写进 other_files。"}]}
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
