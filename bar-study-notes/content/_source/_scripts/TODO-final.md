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
