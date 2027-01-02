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

## 流程（2027-01-02 05:20 UTC 更新）
- 各科 rewrite 流程在“全部初稿写完”时停掉（TaskStop），改用 wf/mkpost.py 生成 post-<科>-<k>.js（3 组并行，复用已有结果）跑审查/修改/复核。
  `python3 wf/postcheck.py` 看哪一科 READY；`wf/waitready.sh` 等第一个 READY。
- 同时跑全科审查：`node content/_source/_scripts/digest.mjs <科>`；`python3 wf/mkcomplete.py audit <科>` → audit-<科>.js（四个角度，只报告）。
- post 和 audit 都完成后：把 audit 结果里的 byFile 存成 gaps-<科>.json，`python3 wf/mkcomplete.py complete <科> gaps-<科>.json 3`
  → complete-<科>-<k>.js（补缺 → 复核 → 补英文 → 英文法律审查 ‖ 完整性审查 → 修改 → 终审；第 1 组含科目导读 0-1）。
- 每个脚本先用 _run5.mjs（post）/ _run6.mjs（audit、complete）空跑。
- 完成后：`node tools/build.mjs <科> --english`，提交推送。

## 阅读器（已做）
- 一次只显示一章（其余 hidden），科目首页有“本科目各章”；打印时全部显示。qa-pages.js 检查时会先全部展开。
- 关系图在手机上按原大小横向滚动，图题右侧提示“可左右滑动”。
- 长引注（`…` 超过 12 个汉字宽）允许换行。

## 英文试跑的结论（05:59 UTC）
- enrich 约 45 分钟/单元；torts-E-1 52 句、evidence-D-1 74 句，严格检查通过，中文无丢失。
- law 审查：torts-E-1 16 条（medium 5、low 11，无 high），意见具体可用。流程不用改。
- 待办：术语表与正文英文不一致的地方（如 contemporaneous witness → contemporaneous perception）。
  全书英文补完后，每科跑一次“术语表对齐”：以正文通行用法为准修订 glossary/<科>.tsv，再 build --terms。
- 加州法条原文仍无法联网核对（leginfo 等站点拒绝访问；不要用伪装浏览器的办法绕过）。最后在总结里说明；
  如需核对，请用户放行一个提供加州法典原文的网站。
