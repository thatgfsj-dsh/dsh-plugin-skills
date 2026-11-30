---
name: dsh-plugin-construction
description: DSH 0.1.2-alpha.2 至 .3 插件、bundle、Client 与安装契约静态指南。
---

# 插件构建：DSH 0.1.2-alpha.2 至 .3

**验证等级：static-analysis。** 依据对应官方 tag 的源码/升级材料整理，未在该发行版运行时启动验证。先确认精确 `dsh --version`。

## 该版契约

这组继承 0.1.2-alpha.1 的 Client batches 与技能基线，并加入 host plugin-inventory 新 shape。

最小 Host 插件仍按精确 manifest、patch 与 apply(ctx, config) 编写；任何未在此处列出的字段、事件、slot 或模块请求必须重新对照对应 tag。

## Client 与技能边界

skill registry/filesystem 仍按 alpha1 之后实现；tool-skill 尚未采用 alpha4 的 SessionSeq/eventAt catalog 读取。

不要把相邻组的高级 Client、兼容门或技能诊断规则静默回填。

## 证据

官方 tags dsh-v0.1.2-alpha.2/.3：packages/host/plugin-inventory、packages/client/modules、packages/skill；静态分析。
