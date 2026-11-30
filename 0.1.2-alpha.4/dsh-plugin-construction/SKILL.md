---
name: dsh-plugin-construction
description: DSH 0.1.2-alpha.4 至 0.1.3-alpha.1 的插件与技能静态指南。
---

# 插件构建：0.1.2-alpha.4、0.1.2-alpha.5、0.1.2-rc.1、0.1.3-alpha.1

**验证等级：static-analysis。** 依据对应官方 tag 源码整理，未在该发行版运行时启动验证。先确认精确 `dsh --version`，不要按邻近 semver 推导 API。

## 插件与安装契约

继承 alpha1 的 Client batches、bundle/profile 与 manifest；此组的 tool-skill catalog 读取改用 SessionSeq/eventAt 并保留 decision 字段，不能把 alpha3 的旧读取逻辑继续使用。Host plugin-inventory 已是 alpha2 之后的 shape。

最小包、profile 层和 patch 文件只使用本版本实际声明的 manifest 类型；未知字段、CLI 参数、Client module 或 WebServer API 保持未验证。

## 技能与 Client 边界

skill registry/filesystem 关键规则与 alpha1 后续保持；技能作者仍需按本版一层发现和 frontmatter 实现验证，不要添加后期 typed SkillError 或 incomplete catalog 声明。

涉及更晚版本新增行为时，另建版本条件说明，不要把本快照当成后续版本的完整内部事实表。

## 证据

官方 tags dsh-v0.1.2-alpha.4/.5、0.1.2-rc.1、0.1.3-alpha.1：packages/skill/tool-skill、skill、skill-filesystem、client/modules、host/plugin-inventory；静态分析。
