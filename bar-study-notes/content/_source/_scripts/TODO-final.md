# 统稿阶段待办（全书改写完成后处理）

1. 跨科目译名统一（术语表已改，正文和标题在统稿时改）：
   - Privilege Against Self-Incrimination：统一为“不自证其罪特权”（证据法 H.6 标题原为“反对自证其罪特权”）。
   - Specific Performance：统一为“特定履行”（不动产 H.7 标题原为“强制实际履行”）。
   - Recklessness：统一为“鲁莽”（宪法科曾用“轻率”）。
   - Original Jurisdiction：统一为“初审管辖”（民诉“原始管辖”、宪法“原审管辖”）。
   - Voir Dire：统一为“陪审员遴选”（民诉曾用“选任询问”）。
   - Bench Trial：统一为“法官审理”（刑法曾用“法官审判”）。
   - Self-Defense：刑法标题用“正当防卫”，侵权用“自卫”；刑法 F.4(b) 标题里又有“不完全自卫”。由刑法科一致性审查决定。
   - Collateral Estoppel：民诉“间接禁反言”= 争点排除，刑法 M.2 “争点排除”；正文首次出现时并列说明即可。
2. 加州法条原文无法联网核对（leginfo、Justia、courts.ca.gov 均不可达）。全书完成后汇总各单元的 open_questions 中与加州法有关的条目，必要时请用户放行一个加州法条网站再做一轮核对。
3. 收尾清理：删除 content/_source、visuals/*.json；README 增加笔记维护说明；AUTHORING.md 改成长期维护文档（去掉 old.txt / drills.txt 的说法）。
4. 每科：finish-<subject>.js（四个角度审查 + 补缺 + 科目导读）。跑之前先运行 digest.mjs。
5. 全书：build --strict；qa-pages.js；test-reader.js；图表抽查（sheet.js）；每节至少一张图或表的统计。

## 英文（用户第二条要求“英文多一些”）
- 规范：content/ENGLISH.md；样章：content/exemplar-en.md；检查：check.mjs --english
- 顺序：各科 rewrite 完 → finish（查漏补缺+导读）→ english（补英文，逐单元 5 个 agent）→ 构建、提交
- 试跑：wf/english-trial.js（_trial/torts-E-1、evidence-D-1 的副本）。看质量和用时后再批量跑
- 收尾时：exemplar-en.md 覆盖 exemplar.md；AUTHORING.md 里与 ENGLISH.md 冲突的三处改掉
  （“之后只用中文”“#### 不带编号和英文”“### 后面可以有 :::rule，也可以没有”）
- build --strict 加上对英文的全书检查；删除 content/_source（含 _trial、*.pre-en.md）

## 2027-01-02 追加（期限表、视觉体系）
- 期限与数字对照表：content/APPENDIX.md 并入最终的 AUTHORING.md（作为“七、期限与数字对照表”，原“七、检查”改为八；“目录和工具”里加 tools/numbers.mjs、T-1.md；检查步骤里加 numbers.mjs --check），然后删除 APPENDIX.md。
- 各科正文定稿后（补漏、统稿之后）重新运行 node tools/numbers.mjs <科目> --check，同步附录（appendix-sync）。
- appendix 各流程返回的 chapterProblems 汇入统稿清单（mkunify.py 的 other 类）。
- 科目导读里加一句指向附录 [[T]] 的话（有附录的科目）。
- 视觉体系：用户选定后把 design/themes/<id>.css 合入 reader.css（不是叠加），含封面、目录、搜索、设置面板、术语表、附录页；D 方案还要改 tools/lib/render.mjs 输出配对结构。之后：全书 figshots 重新量图；test-reader.js、qa-pages.js；AUTHORING.md 里涉及外观的描述同步；design/ 目录保留 BRIEF 与选定方案的说明，其余清理。
- 小标题自动编号（CSS counter）可作为“层级更严格”的附加选项向用户提出。
- complete-evidence-p 的 open question：AUTHORING.md 第 198 行 ladder 示例和 exemplar-en.md 第 148 行的“清楚而有说服力”按术语决定统一。

## 2027-01-02 09:00 UTC 追加：每科收尾的顺序与脚本（都在 wf/ 下，仓库副本在 content/_source/_scripts/wf/）
每科在“补缺＋英文”（complete-*）全部跑完之后，依次：
1. `node content/_source/_scripts/syncoutline.mjs <s> --write`（新增的节写进 skeleton.json、outline、units.json）→ `node content/_source/_scripts/digest.mjs <s>` → `node tools/build.mjs <s> --english` → 提交推送。
2. 并行启动：科目导读 `python3 wf/mkcomplete.py complete <s> wf/gaps-<s>.json --like units: --overview --tag ov`（只含 0-1）；期限表 `python3 wf/mkappendix.py <s>`（民诉已在跑）。
3. 统稿：`python3 wf/mkunify.py <s> --notes <附录流程返回的 chapterProblems 等> --tag u1` → 手工处理 unify-manual-<s>.json（术语表）→ 跑 unify-<s>-u1.js。之前先把 terms-decide 的 decisions 存成 wf/term-decisions.json。
4. 提交 → 核对记录：`python3 wf/mkrecord.py <s> --tag v1` → record-<s>-v1.js（逐文件处理遗留的未决问题，返回仍未核对的条目 record[]；州判例删卷页号等写法规则在脚本里）。干跑：`node wf/_run11.mjs <脚本>`。
5. 提交 → 终审通读：`python3 wf/mkaccept.py <s> --tag a1 --chunk 6` → accept-<s>-a1*.js（每章一位考生、一位文字编辑通读，逐文件修改并独立核对）。干跑：`node wf/_run12.mjs <脚本>`。
6. `node tools/numbers.mjs <s> --check`；全科 build --strict --english；提交推送。
全书最后：核对记录页（各科 record[] 汇总成附录“核对记录”，或写入仓库文档）；视觉方案落地（wf/design-apply.js，见上）；README 维护说明；清理；加州法条官方数据的核对申请（update_environment）。
collect.py 现在也收 unify（apply/confirm）阶段的 open_questions；record 流程的复核标签是 countercheck，避免与 unify 的 confirm 混淆。

## 2027-01-02 09:55 UTC 追加：读者的新决定（方案 B、只留规则框英文、约 200 万字、知识点编号、行首小标题、图表不放左栏标记）
流程（每个单元）：
- 旧模板跑完的（complete-*，约 105 个单元）：`python3 wf/after.py <task id>` → 删框外英文（长版本存 scratchpad/condense/<s>/<U>.full.md）→ 生成 condense-<s>-<tag>.js（清点 → 精简 → 核对）→ 用 Workflow 启动 → `python3 wf/rec.py <runId> <name> <taskId>`。
- 只补缺的（fill-*，36 个单元，名单在 wf/fillonly.txt）：`python3 wf/after.py <task id>` → 生成 finish-<s>-<tag>.js（清点 → 精简 → 核对 → 按 ENGLISH2.md 补英文 → 三方审 → 改 → 核对）。
- 两种都要等格式 v2 的工具进仓库（check.mjs --en2、`__小标题__`）。工具在 scratchpad/toolsdev 沙盒里做（流程 tools-format-v2）；完成后我自己跑 tools/test/format-v2.mjs 和全书前后对比，再复制 tools/**、reader.css 进仓库，build --strict，提交。
- 工具进仓库的同时：content/AUTHORING.md“术语、引注和强调”一节加 `__小标题__` 的写法和“#### 自动编号、不要自己写序号”。
每科精简完之后的顺序不变（见上一节），但模板已用 wf/en2patch.py 改成新规范（--en2、ENGLISH2.md、不许扩写、不加框外英文）；科目导读用 `--overview --en2`；附录模板的检查也改成了 --en2（其余六科的附录等工具进仓库后启动）。
版式：design/BRIEF.md 是方案 B 定稿的任务书；流程 design-b-final（wf/design-b-final.js）产出 design/themes/bf.css；之后 wf/design-apply.js 在沙盒里并入 reader.css（要先把它的说明改成定稿的要求，样章基准改成新样章的数字），验证后复制进仓库；更新预览 artifact（slug 3593bbe8-…，原地更新）；删除 themes/a、c、d 和 sample-v1.html、sample-v2.js。
最终文档：AUTHORING.final.md 要按新规范重写一遍（ENGLISH2 并入；`__小标题__`；知识点编号；“一条规则只在一处讲全”的篇幅要求；附录），用一个带审稿的流程做。
要告诉读者的决定：旧模板的单元先补完英文再删（已在跑的不打断）；行首小标题用显式标记，由精简环节逐章标；知识点序号由构建工具生成；每章精简目标按公式；图表的编号回到图题行；长版本留在 git 历史里（提交 3c3a294、ba1ee1e 及其后的存档）。

## 2027-01-02 10:35 UTC 追加：图表渲染层面的共性问题（多位图表审稿人独立指出，放在版式落地之后单独做一轮）
在版式沙盒里、版式并入 reader.css 之后做，改 reader.css 第 5 节和 tools/lib/diagram.mjs，用 figcheck 全书量测 + 截图验证“没有一张图变差”：
1. 拆词：图里的文字和图题用了 text-wrap: balance，窄框里把中文词拆成两行、英文前留孤字（例：图 G-54 手机上“推 / 论 inferred from intent”；“判断要约所邀请的承/诺方式”）。审稿人试过的办法：diagram.mjs 的 t() 里用 Intl.Segmenter('zh', {granularity:'word'}) 分词，2–4 字的词内部用 U+2060 连起来；词典里没有的法律术语（要约、返还、有偿）用各科术语表的中文补。试验补丁：scratchpad/trial/word-joiner.diff、scratchpad/trial/out8/。要验证：页内查找、复制、搜索索引不受影响。.dg .cite 允许引注折行（“FRE / 804(a)”）也一并处理。
2. 手机上带出口的流程图：出口框排在主线上，下一步的箭头看起来像从出口框引出（图 序2-2、序2-7、B-1 的流程图）。试验样式：scratchpad/trial/flow-narrow.css、scratchpad/trial/out5/，以及 scratchpad/p2-1-exp/。
3. relation 图：连线加了 tone 之后箭头不跟着变色；timeline 带色标签里 ==数字== 的红色与 bad 的红色太接近。
4. columns 各栏栏头不等高，标题折行数不同就错位（图 G-61、G-64）。
5. 四列表在手机上：一列没有长词、其余列有英文长词时，那一列被挤到每行三四个字（表 G-22、表 序2-3）。
6. AUTHORING.md 说 relation 三列以内手机上不用横向滚动：实测 390px 上三列一定滚动，两列才不滚。定稿规范时改。
7. figshots 对 ladder 图把一层的正文和注连在一起量，报“文字过长”的误报（图 B-10）。

## 2027-01-02 10:40 UTC 追加
- 七科的科目导读（0-1.md）已在 10:38 启动（complete-<科>-ov，--en2）：完成后不走精简（模板里 overview 不压缩），after.py 对 complete-*-ov 会按旧流程处理成 condense-only：**不要对导读运行 after.py 的精简**，只需确认 check --en2 通过、stripen 无残留。
- 工具沙盒的实现代理发现仓库的 tools 与原始副本不同，正在查原因；已在 toolsdev/COORDINATOR-NOTE.md 和 SPEC.md 顶部说明是协调方有意复制的。若仓库 tools 被还原：git checkout HEAD -- bar-study-notes/tools bar-study-notes/reader.css。
- 版式落地流程已按新要求改好：wf/design-apply.js（试跑 wf/_run10.mjs）；沙盒准备步骤：mksite → design/apply/marklead.py --write（仅沙盒）→ build → 端口 8772 → build-sample → shots current / bf（参考截图和高度）→ figcheck 基线。
- 图表渲染共性问题流程：wf/fig-polish.js（试跑 wf/_run14.mjs），在版式落地后的同一沙盒里跑。
- 考试形式的权威来源：www.calbar.ca.gov 可访问（2027 年 2 月考试：MBE 200 题 + 书面部分用 ExamSoft）。

## 10:37 notes
- Roll-out sandbox ready: S/design/site-bf (server 8772), sample regenerated from sandbox pages, old-design heights desk 19623 / phone 32404 (apply-out/old-sample/current), figure baseline apply-out/figs-old/summary.json.
  Still needed when bf.css arrives: copy bf.css into sandbox design/themes, `shots.js bf` → refDesk/refPhone + reference shots; re-sync tools if tools-format-v2 review changed them.
- Unify stage: run design/apply/marklead.py (dry, no --write) on the subject's content and hand the unify agents the list of list items that look like run-in heads but are not marked (`__…__`), so that lead marking is complete after condensation.
- Tools sandbox vs repo at 10:35: only comment changes in tools/test/format-v2.mjs and one reader.css rule (.topic .tno + .ttl max-width). Copy after the tools workflow ends.

## 11:0x notes
- tools/terms.mjs false positive (reported by property/E-1 editor): glossary keys with a sense label, e.g. "Merger (Easements)", "Severance (Joint Tenancy)", are matched by the whole key, so a plain "merger"/"severance" gloss in the text is reported as not in the glossary. Fix in a small tools round after tools-format-v2 ends: strip the parenthetical sense label when matching and accept any of the translations listed for the same English word. Then re-run mkunify (its 'term' items come from terms.mjs).
- property: decide “卖方” vs “出卖人” for seller in US-law context (E-1 editor unified to 卖方; F-1 has 16 “出卖人”, H.10 title in outline/skeleton still “出卖人的披露义务…”, H-2 body “卖方的披露义务…”); glossary additions Dedication 公用捐献 / Plat 分块平面图 / Vacation (Streets) 废弃; K-1 “分割图（plat）” → “分块平面图”.
- conlaw: “原审管辖” → “初审管辖” everywhere (A-1 23 places incl. A.2 heading; B-1 l.1202; E-1 l.604; outline A.2 title); 《受控物质法》→《管制物质法》 in C-1 (2 places); marijuana rescheduling 2026 sentence in G.3 to re-verify at the end; Q.3 请愿权 missing from outline (syncoutline); Unruh 安鲁/昂鲁 (property E-2, M-1 use 昂鲁; conlaw I-1, Q-1, civpro K-1 use 安鲁) → decide one.
- property/L-1 editor: glossary "Interest Analysis" → "Governmental Interest Analysis 政府利益分析" (civpro E-1 l.392 uses “政府利益分析法” → unify); glossary "Issue" → “直系后裔；争点”; probate “遗嘱认证” (L-1, civpro) vs “遗嘱检验程序” (property I-2 l.1906).
- criminal/L-1 editor (fill-criminal-f4): O-1 “见 [[L]]” → [[L.8]] (public trial moved to L.8); T-1 rows [[L]] → [[L.8]] and California § 1382 numbers (15/60/30/45 days), “收容”→“收治”, “陪审团审判权”→“陪审权”; J-1 add Owens sentence; A-2 “三振出局”法 quotes; 0-1 mention L.8; glossary additions (21 entries listed in the task output wo5j73eyl); outline L.1 title “陪审权” and new L.8; conlaw H-1 add [[criminal:L.8]], “陪审团审判权”→“陪审权” (ll.477, 495); conlaw J-1 l.1265 “所受的损害”→“所受的不利影响”. California: new governor Jan 2027 → death-penalty moratorium sentence in L.7 :::ca must be re-verified.
- discovery in criminal cases: civpro + evidence use “发现程序”; criminal (L-1, H-1, I-1, N-1 “对等开示”), conlaw (K-1, P-1), contracts C-2 l.1403 use “证据开示”. Decide book-wide (term-decisions): suggestion = civil “发现程序（discovery）”, criminal “证据开示（discovery）” is the established Chinese term for criminal discovery → keep both with a sense note in the glossaries, evidence D-2 ll.661/882 follow the criminal usage. Also evidence glossary lacks Discovery.
- nolo contendere description: evidence B.3 “不构成对事实的承认” vs criminal L-1 l.1502 (more precise) → unify wording.
- “弃权/放弃（waiver）”: noun 弃权, verb 放弃 — accept; glossaries say Waiver = 弃权.

## 11:35 — user asked "定时汇报进度"
- Cron job 77d39743 (minutes 7 and 37 of every hour, session-only) enqueues the progress-report prompt. Use wf/status.py + wf/bookstat.py for numbers. At the very end (after the final summary): CronDelete 77d39743.
- civpro: "hearing" = 听证 everywhere (C-1 12 places “听审”, J-1/J-2/J-3/L-2/L-3/G-2/A-3/B-1 ~30 places); “不当致死” → “不法致死” (A-2 l.1924, D-1, evidence H-2); glossary additions Realignment 重新排列 / Hearing 听证 / Wrongful Death 不法致死; small-claims limit AB 1827 (held Aug 2026 → not law; numbers 12,500/6,250 stay) → California verification round.
- torts: material fact “重大事实” (H-2) vs “重要事实” (J-2, J-1, F-1) → 重大事实; innkeeper 旅馆 (F-1 9 places “旅店”, A-1 1); “举证责任” → “证明责任” (H-1, J-1, J-2; other subjects: contracts 16, property 6, conlaw 5, civpro 5 — except when quoting PRC statutes); C-4 C.19 rescuer rule to match D-1 (Restatement § 472); glossary "Reasonable Prudent Person" → "Reasonably Prudent Person"; Whitehead v. City of Oakland (Cal. 2025) sentence for D.3 :::ca → California round; Veh. Code § 27315 / CACI 712 → California round.

## 12:05 跨章引用不落空（新增一步）
- 首批精简结果（contracts P2-1、B-1，conlaw A-1，criminal D-2）质量好：条目逐条核对，核对人补回 2–4 条限定语；图全部保留，只删了与别处重复的表（B-1 两张）。
- 风险：各文件同时压缩，“别处主讲”可能两头落空。办法：
  1. 模板（complete-units.js，12:00 之后生成的脚本）加了依赖记录 `S/condense/deps/<科目>__<文件>.tsv`：压缩人登记靠别处保留的内容；清点、压缩、核对三步都先 grep 别的文件对本文件的依赖。
  2. 每科全部压缩完之后、统稿之前跑 `python3 wf/mkxref.py <s>` → `xref-<s>-x1.js`（每个文件一位编辑追查依赖并补回，另一位核对）。先做检查点提交（核对一步看 git diff）。结果里的 targetNotes 并入统稿的 notes。
  3. 七科都做完后，跨科的 [[科目:编号]] 引用再看一遍（build --strict 查编号是否存在；内容是否讲全由终审通读把关）。
- 每科收尾顺序（更新）：检查点提交 → xref → 提交 → syncoutline → digest → 附录结果 → 统稿 mkunify（notes：附录 chapterProblems、xref targetNotes、TODO 里的术语项、marklead 候选）→ 核对记录 mkrecord → 终审 mkaccept → numbers --check → build → 提交推送。

## 12:02 加州核对轮要看的新线索（来自各章编辑的检索摘要，均未读到原文）
- criminal E-1 / B-1：People v. Morris（Cal. 2026-05-04，S284751）：§ 189(e)(2) 要求非杀人者帮助的是杀人行为本身；E.1 加州框已加一句，B.2 加州框未提 → 两处同步。SB 775、§ 1172.6、People v. Sanchez (2022)。
- contracts C-2：SB 342（Stats. 2026, ch. 967，2027-01-01 施行，修订 Bus. & Prof. Code § 7031）已写入 C.7 加州框，细节（适用项目范围、§ 7031(e)、是否溯及）未核。AB 692/AB 1697（§ 16608、Lab. Code § 926）、SB 82（Civ. Code § 1670.15）是否补入。
- evidence F-1 / D-1 / A-1：AB 2556（Stats. 2026, ch. 50，2027-01-01 生效，修改 Evid. Code §§ 782、1103）→ D.2 各节的加州框。Evid. Code §§ 765(b)、767(b) 还适用于有重大认知障碍的受扶养人 → F.2 加州框补一句。§ 774 与“asked and answered”。
- torts J-2：Cal. Civ. Code §§ 1792、1792.4、1793；Ault v. International Harvester（§ 1151 不适用于严格产品责任）。

## 12:03
- tools/terms.mjs：带义项标注的术语表词条（Merger (Easements) 等）现在也接受不带标注的写法（仓库里已改，11 行）。工具沙盒 toolsdev 里的 terms.mjs 还是旧的：从沙盒拷回时逐个文件 diff，只拷沙盒改过的文件，不要覆盖 terms.mjs。
- 新增译名决定 9 条（term-decisions.json 共 106 条）：Unruh→昂鲁、hearing→听证、material fact→重大事实、misrepresentation→虚假陈述、case-in-chief→主诉举证、believing death to be imminent→相信死亡迫近、competency→作证资格、probate→遗嘱认证、plat→分块平面图；probable cause 的 find 加“合理根据”。
- 统稿意见汇总：python3 wf/mknotes.py <s> → wf/notes-<s>.json（附录发现的正文问题、xref 的 targetNotes、wf/notes-manual.json、未标的行首小标题候选）→ mkunify.py <s> --notes wf/notes-<s>.json。

## 12:30 精简后的多轮复查（新增，任务 #18）
- 原因：第一轮核对在每章都补回 2–12 条、改正 1–10 处含义（contracts B-1 4000 字就补回 12、改正 10），一轮查不净；另外发现表格被整张删或删行（criminal M-1 12→9 张表），违反“图表全部保留”。
- 模板 complete-units.js：condenseStage 在第一轮核对之后加第 2 轮（必做）和第 3、4 轮（上一轮补回+改正 ≥3 或结论不是 ok 时继续）。第 2 轮起的审稿人不靠清单，以备份为准逐节重新清点，先跑 wf/lostscan.py（机械列出备份里有、现稿找不到的数字、条文号、案名、英文术语、小标题、表格行列、图中文字、各类框数量）。标签 ccheck2/3/4。结果里 condense.rounds 记每轮数字；verdict=ok 仅当最后一轮找到不足 3 处且结论 ok。
- 12:27 以后用 after.py 生成的 condense-* 自带多轮（脚本里有 cchk2Prompt）。之前启动的 condense-* / finish-*（不带多轮）结束后：
    cd S && python3 wf/mkrecheck.py <流程名>   → 启动 recheck-<科>-<tag>.js → python3 wf/rec.py <runId> recheck-<科>-<tag> <taskId>
  finish-* 的单元要等整个 finish 流程结束（补英文、审校都完）再复查；mkrecheck 会给这些单元加 laterEdits 说明。
  四轮仍未查净（needsWork）：python3 wf/mkrecheck.py recheck-<科>-<tag>（生成 …x，带上之前各轮结果）。
- status.py 新增“复查查净”；“全部完成”以查净为准。collect.py 新增 cond_rounds / cond_dry。
- 每科收尾前我自己再跑一遍 lostscan 作验收：for u in …; python3 wf/lostscan.py condense/<s>/<U>.before.md content/<s>/<U>.md --max 0 | grep '^## 图\|^## 表'  —— 图的张数必须相同；表减少的逐张确认理由（与中国法对照的表、内容完全重复的表才可以少）。
- 已启动的复查：recheck-contracts-r1（P2-1、B-1）、recheck-evidence-p（G-4）。
