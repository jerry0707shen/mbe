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
