---
name: dsh-plugin-construction
description: DSH 0.1.2-alpha.1 至 .3 的插件与技能静态指南。
---

# 插件构建：0.1.2-alpha.1、0.1.2-alpha.2、0.1.2-alpha.3

**验证等级：static-analysis。** 依据对应官方 tag 源码整理，未在该发行版运行时启动验证。先确认精确 `dsh --version`，不要按邻近 semver 推导 API。

## 插件与安装契约

Client loader 进入 WebBootBatch/WebBootGraph batches 与 bootstrap loader 面；CLI plugin profile 初始化开始使用模板 `patchReload`；alpha.2 另改变 host plugin-inventory 类型。Client 的 external/graph 规则必须按 alpha1 manifest，不能回退 rc.7，也不能套用后续 0.2.1 release identity。

最小包、profile 层和 patch 文件只使用本版本实际声明的 manifest 类型；未知字段、CLI 参数、Client module 或 WebServer API 保持未验证。

## 技能与 Client 边界

skill registry/filesystem 从 alpha1 有新的实现基线；frontmatter 与一层发现保持，但具体 resource base 和 provider scope 要按 alpha1 源码核对。tool-skill 不应使用 alpha4 的 SessionSeq/eventAt catalog读取。

涉及更晚版本新增行为时，另建版本条件说明，不要把本快照当成后续版本的完整内部事实表。

## 证据

官方 tags dsh-v0.1.2-alpha.1/.2/.3：apps/cli/src/plugin.ts、packages/client/modules/src/{client/manifest.ts,index.ts}、packages/skill 核心文件和 alpha2 plugin-inventory；静态分析。
