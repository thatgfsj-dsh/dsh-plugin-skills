---
name: dsh-plugin-construction
description: 针对 DSH 0.1.3-alpha.2 的插件与 bundle 静态指南；特别说明根 CLI 配置迁移到 agent-presets 子包。
---

# DSH 插件构建：0.1.3-alpha.2

**验证等级：static-analysis。** 依据官方 tag 与精确 npm 依赖 tarball，未在该版本启动运行时。

## 包布局迁移

根 `@deepseek-ai/dsh` tarball 不再打包 `config/` 或技能。Web App manifest 精确依赖 `@deepseek-ai/dsh-agent-presets`；从该精确依赖的 `presets/cordis/skills/` 读取技能。不要因为根包没有 `config/` 就判断技能被移除。

preset 名称从 `code` 变为 `ptc`；原先根包中的配置与技能变成独立可选的 profile bundle。插件作者应先确认目标 profile 是否已安装该 presets 包，再按其 package manifest 和 patch 结构操作。

## 插件与动态 Cordis

此版仍可看到 `dsh.bundle.patch`、`dsh.profile.bundles` 和 Cordis 动态工具；动态 Skill 与 0.1.0-rc.2 的内容哈希相同。但根包与子包的发布布局已变化，不能照搬根包相对路径或后来的 engines.dsh/modern client 规则。

## 证据

官方 tag `dsh-v0.1.3-alpha.2`、npm `@deepseek-ai/dsh@0.1.3-alpha.2` 根 tarball及精确 `@deepseek-ai/dsh-agent-presets` tarball；静态分析。
