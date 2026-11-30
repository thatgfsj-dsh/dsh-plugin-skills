---
name: dsh-skill-authoring
description: 针对 DSH 0.1.3-alpha.2 编写和分发技能；技能已从根 CLI 配置迁移到精确 agent-presets 子包。
---

# DSH 技能作者指南：0.1.3-alpha.2

**验证等级：static-analysis。** 依据官方 tag 和精确 presets 包，未在对应运行时验证。

## 技能来源

根 `@deepseek-ai/dsh` 不再打包 `config/`。读取精确版本的 `@deepseek-ai/dsh-agent-presets`，技能位于 `presets/cordis/skills/`；其中仍有 `editing-cordis-compositions` 和 `cordis-plugin-development`。

这是包拆分/迁移，不是技能删除。preset 迁移还把 `code` 改为 `ptc`，并把 native subagents 章节转为独立可选 profile bundles。

## 兼容边界

技能 frontmatter、发现和动态工具文字不可只按现代 0.2.x 指南推定。先确认 profile 中是否挂载精确 presets bundle，再按实际 `dsh-skill`/filesystem 实现验证。

证据：`dsh-v0.1.3-alpha.2`、根 npm tarball和精确 `@deepseek-ai/dsh-agent-presets` tarball。
