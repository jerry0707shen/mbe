export const meta = {
  name: 'complete-torts-r3',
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
const cfg = {"subject": "torts", "subjectName": "侵权法", "caRequired": false, "files": [{"name": "A-1", "codes": ["A.1", "A.2", "A.3", "A.4", "A.4(a)"], "title": "故意侵权", "next": ""}, {"name": "A-2", "codes": ["A.5", "A.6", "A.7", "A.8", "A.9", "A.10"], "title": "故意侵权", "next": "A.11"}, {"name": "B-1", "codes": ["B.1", "B.1(a)", "B.2", "B.2(a)", "B.2(b)", "B.2(c)", "B.3", "B.4"], "title": "故意侵权的抗辩", "next": "B.5"}, {"name": "C-1", "codes": ["C.1", "C.2", "C.3", "C.4", "C.5", "C.6"], "title": "过失", "next": ""}, {"name": "C-2", "codes": ["C.7", "C.8", "C.8(a)", "C.9", "C.10", "C.11", "C.11(a)"], "title": "过失", "next": ""}, {"name": "C-3", "codes": ["C.12", "C.13", "C.14", "C.15", "C.16"], "title": "过失", "next": ""}, {"name": "C-4", "codes": ["C.17", "C.18", "C.18(a)", "C.19", "C.20", "C.21", "C.22", "C.23", "C.24"], "title": "过失", "next": "C.25"}, {"name": "D-1", "codes": ["D.1", "D.1(a)", "D.1(b)", "D.1(c)", "D.2", "D.3"], "title": "过失侵权的抗辩", "next": "D.4"}, {"name": "E-1", "codes": ["E.1", "E.1(a)", "E.1(b)", "E.1(c)"], "title": "过失造成精神痛苦", "next": "E.2"}, {"name": "F-1", "codes": ["F.1", "F.1(a)", "F.1(b)", "F.1(c)", "F.2", "F.3", "F.4", "F.4(a)", "F.5"], "title": "对他人行为的责任", "next": "F.6"}, {"name": "G-1", "codes": ["G.1", "G.2", "G.3", "G.4", "G.5", "G.6"], "title": "多名被告的责任", "next": "G.7"}, {"name": "H-1", "codes": ["H.1", "H.1(a)", "H.1(b)", "H.1(c)", "H.1(d)"], "title": "经济侵权与其他侵权", "next": ""}, {"name": "H-2", "codes": ["H.2", "H.3", "H.3(a)", "H.3(b)", "H.3(c)", "H.3(d)", "H.4", "H.4(a)", "H.5", "H.5(a)", "H.5(b)", "H.5(c)"], "title": "经济侵权与其他侵权", "next": ""}, {"name": "H-3", "codes": ["H.6", "H.6(a)", "H.6(b)"], "title": "经济侵权与其他侵权", "next": "H.7"}, {"name": "I-1", "codes": ["I.1", "I.1(a)", "I.1(b)", "I.2", "I.3"], "title": "普通法上的严格责任", "next": "I.4"}, {"name": "J-1", "codes": ["J.1", "J.1(a)", "J.1(b)", "J.1(c)", "J.1(d)", "J.1(e)"], "title": "产品责任", "next": ""}, {"name": "J-2", "codes": ["J.2", "J.3", "J.3(a)", "J.4", "J.4(a)", "J.4(b)", "J.4(c)", "J.5"], "title": "产品责任", "next": "J.6"}]}
const units = [{"subject": "torts", "subjectName": "侵权法", "name": "C-4", "chapter": "C", "code": "C", "title": "过失", "en": "Negligence", "part": 4, "parts": 4, "codes": ["C.17", "C.18", "C.18(a)", "C.19", "C.20", "C.21", "C.22", "C.23", "C.24"], "next": "C.25", "overview": false}, {"subject": "torts", "subjectName": "侵权法", "name": "B-1", "chapter": "B", "code": "B", "title": "故意侵权的抗辩", "en": "Defenses to Intentional Torts", "part": 1, "parts": 1, "codes": ["B.1", "B.1(a)", "B.2", "B.2(a)", "B.2(b)", "B.2(c)", "B.3", "B.4"], "next": "B.5", "overview": false}, {"subject": "torts", "subjectName": "侵权法", "name": "H-1", "chapter": "H", "code": "H", "title": "经济侵权与其他侵权", "en": "Economic and Other Torts", "part": 1, "parts": 3, "codes": ["H.1", "H.1(a)", "H.1(b)", "H.1(c)", "H.1(d)"], "next": "", "overview": false}]
const GAPS = {"B-1": [{"file": "B-1", "code": "B.4", "topic": "公职人员个人的豁免（官方提纲 X.B Governmental employee immunities）", "kind": "thin", "severity": "low", "detail": "现状：B.4「公职人员个人」只有一段（裁量性职权没有恶意则不负责；事务性职能不豁免；法官、立法者绝对豁免；联邦雇员只能诉联邦政府），一个例题，表格一行；加州框只有一句 § 820.2；C.24 也只有一个项目符号。基本规则有了，但主要的例外和加州规则不全。应补：\n(1) 普通法层次分清两档。绝对豁免：法官的司法行为（即使出于恶意，除非明显完全没有管辖权）、立法者的立法行为、检察官的起诉和出庭行为（Imbler v. Pachtman 现在只在 A.3 提到，应在这里列出）。有条件豁免：其他行政官员的裁量行为，以善意、没有恶意为条件。事务性行为不豁免。裁量与事务的区分和联邦侵权索赔法的裁量性职能例外思路相同：涉及政策判断的是裁量，按既定规则执行的是事务。\n(2) 联邦雇员：§ 2679(b)(1) 已有，补一句例外，宪法性侵权和违反联邦成文法的请求不在其内（§ 2679(b)(2)），那类请求另有一套有条件豁免（qualified immunity）规则，不属于侵权法的考查范围。\n(3) 加州框展开：公职人员原则上与私人负同样的责任，成文法另有规定的除外（Gov. Code § 820(a)）；裁量豁免，即行为出于法律赋予的裁量权的，不论裁量是否被滥用，都不负责（§ 820.2），这比普通法宽，不以没有恶意为条件，但只保护基本政策决定，不保护执行层面的过失（Johnson v. State of California, 1968：决定把有暴力倾向的少年假释安置到寄养家庭是政策决定，安置时没有把已知的危险告诉寄养父母是执行层面的过失，不豁免）；尽到应有注意地执行或实施法律的不负责，但非法逮捕、非法拘禁除外（§ 820.4）；在职务范围内发动或追行司法、行政程序的，即使出于恶意并且没有相当理由也不负责（§ 821.6）；对他人的行为不负责（§ 820.8）；没有提供或没有提供足够的警察保护，机构和雇员都不负责（§ 845，相当于公共义务规则的成文化）；雇员享有豁免的，公共机构也不负责（§ 815.2(b)，已有）；雇员因职务范围内的行为被诉的，公共机构须应其请求提供辩护并支付判决或和解款（§ 995、§ 825）；公共机构本身不承担惩罚性赔偿（§ 818）。\n(4) 顺带可把同一加州框中公共机构一侧补全：违反成文法规定的强制性义务的责任（§ 815.6）；公共财产危险状况（§ 835）的要件，即财产处于危险状况、损害由该状况造成、该状况产生这类损害的可预见风险，并且该状况由雇员在职务范围内的过失造成，或者机构已实际知道或应当知道并有足够时间采取措施（§ 835.2）。", "evidence": "读 B-1.md 第 1355–1400 行（州与市政机构、「公职人员个人」一段、例题、表格、加州框）和第 1422–1462 行；C-4.md 第 1301–1307 行；B-1、C-4 中 grep「820.4|821.6|§ 820\\b|§ 825|§ 818|Westfall|qualified immunity|有条件豁免」无命中，「Imbler」只在 A-1 第 811 行。", "lens": "scope"}, {"file": "B-1", "code": "B.4", "topic": "联邦侵权索赔法：执法人员但书的范围与 Martin v. United States（2025）", "kind": "outdated", "severity": "medium", "detail": "现状：B.4「联邦政府」一段写执法人员实施殴击等六种侵权的「仍然可以起诉联邦政府」，表「联邦政府对雇员故意侵权的责任」标「✓ 可以起诉联邦政府」，trap「联邦政府与故意侵权」教「分两步判断」（先看是否在清单内，再看行为人是不是执法人员）。没有反映联邦最高法院 Martin v. United States, No. 24-362（2025 年 6 月 12 日判决，Gorsuch 执笔，全体一致；Sotomayor 协同意见，Jackson 加入）。\n\n应补的规则：\n1. 但书只管本款。28 U.S.C. § 2680(h) 的执法人员但书只推翻同一款里的故意侵权例外，不推翻 § 2680(a) 的裁量性职能例外，也不推翻 § 2680 的其他例外。理由：但书与故意侵权例外写在同一款、同一句里；“调查或执法人员”的定义句明文限于“本款”（this subsection）；§ 2680 的 13 项例外各自是独立的规定。因此，执法人员的殴击、威吓、非法拘禁、非法逮捕、滥用程序、恶意控告请求过了 (h) 这一关以后，还要单独检验是否落入裁量性职能例外（按 Berkovitz、Gaubert 的两步）或其他例外。判决否定了第十一巡回法院独有的做法（但书一旦适用，请求就自动进入实体审理）。\n2. 最高条款不是抗辩。联邦侵权索赔法以行为地的州法为责任标准，美国与“同样情形下的私人”负同样的责任（§ 1346(b)、§ 2674）；联邦法与州法在这里通常没有冲突，最高条款（Supremacy Clause）不给美国提供抗辩。政府可以主张的是州法上的抗辩和 § 2674 所列的抗辩（雇员本可主张的司法豁免或立法豁免，以及美国有权主张的其他抗辩）。判决否定了第十一巡回法院在 Denson v. United States 中承认的抗辩（行为与推行联邦政策有联系并且合乎联邦法即免责）；In re Neagle 处理的是联邦官员免受州刑事追诉，不适用于此。\n3. 没有回答的问题。裁量性职能例外在误闯民宅这类案件里究竟能否排除请求，最高法院没有表态，发回第十一巡回法院在“但书不适用于 (a) 项”的前提下重新判断，再按行为地（佐治亚州）的法律判断私人在同样情形下是否负责。\n\n可作例题的案情：联邦调查局的特警队持令执行搜捕时找错了房子，破门闯入无辜住户的家并控制屋内的人；住户以过失和殴击、威吓、非法拘禁等为由依联邦侵权索赔法起诉美国。\n\n修改建议：(a) 把 trap 的两步改为三步：①请求是否出自 (h) 列举的侵权；②行为人是联邦调查或执法人员、侵权属于六种之一的，(h) 不再阻却；③再看是否落入裁量性职能等其他例外，并依行为地州法判断私人是否要负责。(b) 表中「✓ 可以起诉联邦政府」加注“仍受裁量性职能等其他例外限制”。(c) 例题「联邦探员与邮局柜员」的结论不变，分析里加一句：无故殴打已被铐住的人不含以公共政策考量为基础的判断，裁量性职能例外也不适用。", "evidence": "读了 B-1.md 第 1324–1346 行（联邦政府一段、表和程序要点）、第 1348–1352 行（例题）、第 1463–1465 行（trap）；全科 17 个文件 grep「Martin v. United」「最高条款|Supremacy」「但书.{0,120}裁量」「误闯|wrong.house」均无命中（Martin 只命中 C-3 的 Martin v. Herzog 等无关判例）。判旨在 Cornell LII /supremecourt/text/24-362 的判决提要中逐句核对；§ 2680、§ 2674 条文在 LII /uscode/text/28/2680、/28/2674 核对。", "lens": "mbe"}], "C-4": [{"file": "C-4", "code": "C.22", "topic": "加州对非经济损害和平行来源规则的成文法限制（官方提纲 II.D.2 Special and general damages）", "kind": "missing", "severity": "low", "detail": "C.22 的一般规则（特别损害与一般损害、现值折算、减损义务、平行来源规则、惩罚性赔偿）讲清楚了，但加州在这一条上结果不同的几项成文法和判例全科没有出现，正文只有一句「许多州以成文法限制或修改了这一规则，医疗过失案件尤其如此」，C.22 的加州框只讲 J'Aire。建议在 C.22 增加一个加州框：\n(1) MICRA（Cal. Civ. Code § 3333.2）：针对医疗服务提供者专业过失的诉讼，非经济损害有法定上限。原为 25 万美元；AB 35 修改后，自 2023 年 1 月 1 日起，非死亡案件上限 35 万美元，每年 1 月 1 日增加 4 万美元，到 2033 年为 75 万美元；不法致死案件上限 50 万美元，每年增加 5 万美元，到 2033 年为 100 万美元；2034 年起每年按 2% 调整（2027 年为 51 万美元和 70 万美元）。上限按被告类别（医疗服务提供者、医疗机构、与前两者无关联的其他提供者或机构）分别适用，最多叠加三个。经济损害不设上限。\n(2) MICRA 案件中的平行来源：被告可以出示原告已从保险等来源获得给付的证据，原告可以出示为此支付的保费，该来源不得再代位求偿（§ 3333.1）。其他案件加州仍适用普通法的平行来源规则（Helfend v. Southern California Rapid Transit District, 1970）。\n(3) 已发生医疗费的数额：原告可以请求的，以本人或其保险人实际支付或仍须支付的数额为限，不能按医院的账面收费请求（Howell v. Hamilton Meats & Provisions, Inc., 2011）。\n(4) 第 213 号提案（§ 3333.4）：因使用机动车发生的事故中，原告是没有依法投保的车主或驾驶人，或者因事发时酒后驾驶被定罪的，不得请求非经济损害；未投保的车主被事后定罪的醉驾者撞伤的除外。因实施重罪或逃离现场而受伤并被定罪的人，不得以过失为由请求任何赔偿（§ 3333.3）。\n(5) 与 G.1 加州框（§ 1431.2，非经济损害按份负责）互相引用。", "evidence": "读 C-4.md 第 869–1040 行（C.22 全文，减损义务与平行来源规则在第 931 行起，加州框在第 1032 行）；全科 grep「MICRA|3333|Howell|Helfend|Proposition 213」无命中。", "lens": "scope"}, {"file": "C-4", "code": "C.24", "topic": "联邦侵权索赔法：裁量性职能例外同样适用于执法人员的故意侵权请求（Martin v. United States）", "kind": "outdated", "severity": "low", "detail": "C.24「以雇员的过失为依据的请求」一段写“列举的故意侵权……原则上也不能起诉，联邦执法人员实施的殴击等六种除外”，本节的图也只标“豁免；执法人员有例外”。读者会以为执法人员的这六种请求一律可以起诉。应在这句之后或者在「裁量性职能与执行中的过失」小节补一句：执法人员但书只排除 § 2680(h) 的故意侵权例外，不排除 § 2680(a) 的裁量性职能例外；原告对执法人员的过失请求和故意侵权请求都要再过裁量性职能这一关（Martin v. United States，2025 年）。同一判决还认定，最高条款不是美国在联邦侵权索赔法诉讼中的抗辩，责任按行为地州法和 § 2674 所列的抗辩判断。完整的说明放在 [[B.4]]，这里交叉引用即可。", "evidence": "读了 C-4.md 第 1157–1300 行（C.24 全节），相关表述在第 1179 行（图）和第 1213 行；C-4 内 grep「Martin」「但书」「最高条款」无命中。判旨来源同上（LII /supremecourt/text/24-362）。", "lens": "mbe"}, {"file": "C-4", "code": "C.22", "topic": "父母与子女之间的陪伴权、劳务损失请求（大纲“其他无形损害”）", "kind": "thin", "severity": "low", "detail": "C.22 只有一句讲配偶的配偶权损失（loss of consortium）及其依附性；D.2 的派生请求提到“父母就子女的医疗费提出的请求”，E.1(b) 的注释也只提配偶。父母与子女之间的同类请求没有规则。这是 NCBE 大纲“其他无形损害”之下、备考提纲通常列为“干扰家庭关系”的内容，应在 C.22 配偶权损失那一段之后补一小段：\n\n1. 父母的请求。未成年子女因他人的侵权受伤的，父母可以用自己的名义请求失去的子女劳务（loss of services）和为子女支出的医疗费（`Restatement (Second) of Torts § 703`）。能否再请求失去子女的陪伴（filial consortium），各州不一。\n2. 子女的请求。父母受伤（没有死亡）的，子女主张失去父母的陪伴和照顾（parental consortium），多数州不承认（`Restatement (Second) of Torts § 707A`），少数州承认。父母死亡的，子女的损失通过不法致死之诉救济（见 [[C.23]]）。\n3. 派生性。这些请求与配偶权损失一样依附于直接受害人的请求：被告对直接受害人不负责的，请求不成立；直接受害人自己的过失按所在法域的规则减少或阻却这些请求（见 [[D.2]]）。\n4. 旧诉因。离间夫妻感情（alienation of affections）、通奸（criminal conversation）等以干扰婚姻关系为内容的旧诉因，绝大多数州已经以成文法或判例废除，只有北卡罗来纳等少数几个州保留。\n\n可加一个 :::ca 方框：加州承认配偶的配偶权损失请求（Rodriguez v. Bethlehem Steel Corp.），登记的家庭伴侣相同；不承认子女因父母受伤提出的请求（Borer v. American Airlines, Inc.），也不承认父母因子女受伤提出的陪伴损失请求（Baxter v. Superior Court）；离间感情、通奸、诱奸和违反婚约的诉因已由 `Cal. Civ. Code § 43.5` 废除。", "evidence": "读了 C-4.md 第 902–935 行（C.22 补偿性赔偿，配偶权损失在第 927 行）、D-1.md 第 727–742 行（派生请求）、E-1.md 第 494 行。全科 grep「consortium|配偶权|陪伴权|陪伴损失」只命中配偶和不法致死；grep「loss of services|filial|parental consortium|alienation|离间|criminal conversation|heart balm|劳务」无相关命中（“劳务”只命中 F-1 的中国法对照，“通奸”只命中 H-1 的口头诽谤类别）；grep「父母.{0,40}(子女|孩子).{0,12}受伤」无命中。", "lens": "mbe"}, {"file": "C-4", "code": "C.18", "topic": "受害人伤后自杀是否切断近因", "kind": "thin", "severity": "low", "detail": "C.18 讲了救治过失、救助者、避险反应、后续疾病和事故、第三人的过失与犯罪、自然力，以及“原告自己的异常行为”（明知膝伤仍去蹦极），没有讲受害人伤后自杀这一种介入原因。自杀只在 C.8(a)（治疗师对家属不负义务）和 E.1(c) 出现，都不涉及近因。应在「对被告所造成处境的正常反应」末尾或「独立的介入力量」中补一小段：\n\n1. 传统规则。受害人因被告的过失受伤后自杀的，自杀是受害人自己有意的行为，通常构成替代原因，被告不对死亡负责。\n2. 例外一：伤害造成精神错乱。被告的过失使受害人陷入谵妄或精神错乱，以致他不能认识自己行为的性质和后果，或者无法抗拒由此产生的冲动、失去按理性支配自己行为的能力的，自杀不切断近因，被告对死亡负责（`Restatement (Second) of Torts § 455`）。\n3. 例外二：义务就在于防范自杀。被告对受害人负有看管或照护义务，并且知道或应当知道自杀的危险的，例如监狱、看守所、精神病院和收治有自杀倾向病人的医院，自杀正是这项义务所要防范的风险，不是替代原因（与 [[C.18(a)]]“义务在于防范犯罪的情形”同理）。\n4. 现代趋势。不少法院不再机械区分，直接按可预见性判断：自杀是不是被告造成的伤害（严重脑损伤、长期剧痛、由此引起的抑郁）的可预见后果。\n\n可配一个例题：行人被撞后脑部受损、出现精神错乱，三个月后在发作中自杀，遗属提起不法致死之诉；对照：伤者神志清楚，因不愿面对残疾而在深思之后自杀。并交叉引用 [[C.8(a)]]、[[E.1(c)]] 和 [[C.23]]。", "evidence": "读了 C-4.md 第 133–345 行（C.18 全节）和第 349–430 行（C.18(a)）；全科 grep「自杀|自尽|轻生|自残|自伤|suicide|§ 455|结束.{0,4}生命|无法控制的冲动|uncontrollable」只命中 C-2 第 352、418、423 行（Tarasoff 义务不及于自杀）、E-1 第 460 行（事后得知儿子自杀的父亲）和 B-1 第 812 行（拉住要跳楼的人，属保护他人的特权），没有一处讲自杀与近因。", "lens": "mbe"}, {"file": "C-4", "code": "C.22", "topic": "配偶权损失（loss of consortium）只有一句中文，没有规则表述", "kind": "thin", "severity": "low", "detail": "现状：C.22 只有一句话交代配偶权损失的内容和依附性，D.2 说明了受害配偶的过失计入派生请求。没有英文表述，也没有说明谁可以请求。配偶的请求在加州人身伤害论述题里常作为附带争点出现，需要一句可以直接写出的规则。\n\n建议在 C.22 该段补成一条规则。中文：被告的侵权行为使已婚者受伤的，其配偶可以就配偶权损失单独请求赔偿，内容是失去的陪伴和情感支持、家务上的协助以及夫妻生活。这一请求是派生的：以被告对受伤配偶成立责任为前提；被告对受伤配偶可以主张的抗辩，如比较过失、自甘风险、有效的免责协议，同样减少或阻却配偶的请求（见 [[D.2]]）。\n> When a tortfeasor injures a married person, the victim's spouse has a separate claim for loss of consortium, that is, the loss of the injured spouse's society, services, and sexual relations. The claim is derivative: it requires that the defendant be liable to the injured spouse, and any defense available against the injured spouse, such as comparative negligence, also reduces or bars the consortium claim.\n\n请求权人的范围：各州都承认夫妻双方的请求；多数州不承认子女就父母受伤提出的请求；父母就子女受伤，传统上只能请求医疗费和劳务损失，是否包括陪伴的损失各州不一。受害人死亡的，由不法致死之诉处理（见 [[C.23]]）。\n\n加州框可加一句：夫妻任何一方都可以请求（Rodriguez v. Bethlehem Steel Corp.，1974）；子女不能就父母受伤请求（Borer v. American Airlines, Inc.，1977），父母不能就子女受伤请求（Baxter v. Superior Court，1977）；未婚同居者不能请求（Elden v. Sheldon，E.1(b) 加州框已引用），登记的家庭伴侣与配偶相同。", "evidence": "/home/user/mbe/bar-study-notes/content/torts/C-4.md:927（唯一的正文说明）；另见 C-4.md:122、1086、1108，D-1.md:729–734，E-1.md:494，G-1.md:359，都只是顺带提到。Grep “consortium” 于 110 个 :::rule 框 0 次命中。", "lens": "essay"}, {"file": "C-4", "code": "C.22", "topic": "损害赔偿的确定性要求（certainty）没有写", "kind": "missing", "severity": "low", "detail": "现状：C.22 讲了特别损害与一般损害、现值折算、减损义务和平行来源规则，A.10 只说“损失必须得到证明”。两处都没有确定性要求。加州论述题问救济时，答卷通常把侵权赔偿的限制写成四项：因果关系、可预见性、确定性、可避免的后果。\n\n建议在 C.22「补偿性赔偿的范围」补一段。中文：赔偿的数额须以合理的确定性证明，不能出于臆测。已经发生的经济损失凭账单和收入记录证明。将来的损失，如将来的医疗费和收入能力的减损，须证明更可能发生，并提供合理的计算依据，通常是专家证言；将来的损失在判决时一次判给，其中经济损失折算为现值（后半句教材已有）。疼痛和精神痛苦等非经济损害无法精确计量，由陪审团酌定，不因数额难以确定而拒绝赔偿。\n> Damages must be proved with reasonable certainty and may not be speculative. Future losses are recoverable if the plaintiff shows that they are more likely than not to occur; they are awarded in a single lump sum, and future economic losses are discounted to present value. Noneconomic damages such as pain and suffering need not be proved with mathematical precision.\n\n再加一句可以直接写进答卷的总括：\n> Compensatory damages are limited by causation, foreseeability, certainty, and the plaintiff's duty to mitigate (avoidable consequences).\n并在 A.10「补偿性赔偿」加一句指向这里的引用。", "evidence": "Grep “合理确定|确定性|reasonable certainty|certainty|臆测|speculative” 于 /home/user/mbe/bar-study-notes/content/torts/A-2.md 和 C-4.md 均无命中；通读 C.22 全文（C-4.md 第 869–1034 行）和 A.10 补偿性赔偿一段（A-2.md 第 1098–1104 行）确认没有这一规则。", "lens": "essay"}, {"file": "C-4", "code": "C.19", "topic": "同一位法官两种写法：C.19 作“卡多佐法官”，C.2、D.3 作“Cardozo 法官”", "kind": "wrong", "severity": "low", "detail": "C.19「救助原则」写：“*Wagner v. International Railway Co.* 中，卡多佐法官写道：‘危险招致救助’”。C.2（C-1）的 Palsgraf 对照表写“多数说（Cardozo 法官）”“少数说（Andrews 法官）”，D.3（D-1）写“Cardozo 法官认为”，Learned Hand、Posner 等其他法官也都保留英文。同一人两种写法，读者不容易看出 C.19 的卡多佐就是 C.2 的 Cardozo。应改为“Cardozo 法官写道”。", "evidence": "全科“卡多佐”2 处（C-4 C.19、J-2 J.3）；“Cardozo 法官”2 处（C-1 C.2、D-1 D.3）；C-1 C.5“Learned Hand 法官”，I-1 I.2 的 Indiana Harbor Belt 一段。", "lens": "consistency"}], "H-1": [{"file": "H-1", "code": "H.1(c)", "topic": "联邦侵权索赔法一句的用语：“职务范围”“合众国”与 B.4、C.24、F.1 不一致", "kind": "wrong", "severity": "low", "detail": "H.1(c)「绝对特权」写：“联邦雇员在职务范围内的陈述实际上很难追究诽谤责任。**联邦侵权索赔法**……规定这类诉讼由合众国取代雇员作被告”。同一规则在 B.4（“雇员在受雇范围内的侵权只能以联邦政府为被告，不能起诉雇员个人”）、C.24（“对雇员在受雇范围内的行为，只能以美国为被告”）、F.1（“联邦雇员在受雇范围内侵权的……只能以美国为被告”）都用“受雇范围”（术语表 Scope of Employment 受雇范围）和“美国”或“联邦政府”。应改为：“联邦雇员在受雇范围内的陈述实际上很难追究诽谤责任。联邦侵权索赔法规定，雇员在受雇范围内的侵权只能以美国为被告，不能起诉雇员个人（`28 U.S.C. § 2679(b)(1)`），而该法又把书面诽谤和口头诽谤排除在可以起诉的范围之外（`§ 2680(h)`），见 [[C.24]]”。同节列表里“下级行政官员在职务范围内所作的陈述”说的是行政官员特权的范围，不是受雇范围，不必改。", "evidence": "全科“职务范围”只有 H-1 这 2 处，“合众国”只有这 1 处；“受雇范围”全科 135 处；B-1 B.4、C-4 C.24、F-1 F.1 的对应句子；content/glossary/torts.tsv 的 Scope of Employment 一条。07:17 UTC 复核，H-1 本轮审校后该句仍是原用语。", "lens": "consistency"}]}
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
