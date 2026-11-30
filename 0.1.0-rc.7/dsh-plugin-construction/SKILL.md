---
name: dsh-plugin-construction
description: 早期 DSH 0.1.0-rc.7 的 Host/Client 插件包静态指南。
---

# 插件构建：0.1.0-rc.7

**验证等级：static-analysis。** 依据对应官方 tag 源码整理，未在该发行版运行时启动验证。先确认精确 `dsh --version`，不要按邻近 semver 推导 API。

## 插件与安装契约

dsh.bundle.patch 为单路径，profile 用 dsh.profile.bundles；Host 插件采用 apply(ctx, config) 与 inject/Config 形态。客户端仅按当时的 dsh.client platform/inject 与 id/url/rev/immediately wire 编写；`external` 尚未出现，不能使用 rc.8+ 的 external 约束。

最小包、profile 层和 patch 文件只使用本版本实际声明的 manifest 类型；未知字段、CLI 参数、Client module 或 WebServer API 保持未验证。

## 技能与 Client 边界

技能已具备 provider registry、文件系统一层发现、YAML frontmatter、name/description 必填和两个调用开关。不要套用后期 path/catalog/incomplete 语义。

涉及更晚版本新增行为时，另建版本条件说明，不要把本快照当成后续版本的完整内部事实表。

## 证据

官方 tag dsh-v0.1.0-rc.7：packages/bundle/web-app、apps/cli、packages/client/ui-skill、packages/client/modules、packages/skill；静态分析。
