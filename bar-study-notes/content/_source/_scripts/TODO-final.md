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
