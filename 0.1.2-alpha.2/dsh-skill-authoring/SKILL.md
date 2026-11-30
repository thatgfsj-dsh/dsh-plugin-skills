---
name: dsh-skill-authoring
description: DSH 0.1.2-alpha.2 至 .3 的技能发现、诊断和分发静态指南。
---

# 技能作者：DSH 0.1.2-alpha.2 至 .3

**验证等级：static-analysis。** 只依据对应官方 tag 与随包材料，未在该版本运行时启动验证。

skill registry/filesystem 仍按 alpha1 之后实现；tool-skill 尚未采用 alpha4 的 SessionSeq/eventAt catalog 读取。

技能目录路径、frontmatter、provider scope 和错误诊断按此版实现核对；不要从后续版本推定字段或工具可见性。

若技能随插件分发，先确认对应 profile/bundle 是否挂载了精确资源包，再验证实际目录。

## 证据

官方 tags dsh-v0.1.2-alpha.2/.3：packages/host/plugin-inventory、packages/client/modules、packages/skill；静态分析。
