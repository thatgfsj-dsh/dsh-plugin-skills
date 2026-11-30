---
name: dsh-skill-authoring
description: 针对 0.1.2-alpha.1、0.1.2-alpha.2、0.1.2-alpha.3 编写和验证 DSH 技能；按本版的发现、frontmatter、目录和工具契约操作。
---

# 技能作者：0.1.2-alpha.1、0.1.2-alpha.2、0.1.2-alpha.3

**验证等级：static-analysis。** 只依据对应 tag 的技能源码和文档，未在该运行时启动验证。

技能应放在本版实现支持的根路径和一层形态中，frontmatter 的 name/description 与调用开关按精确 parser 编写。不要从后续版本反推目录不完整发布、typed 错误码或工具可见性。

skill registry/filesystem 从 alpha1 有新的实现基线；frontmatter 与一层发现保持，但具体 resource base 和 provider scope 要按 alpha1 源码核对。tool-skill 不应使用 alpha4 的 SessionSeq/eventAt catalog读取。

写完后用本版能提供的 registry/filesystem/tool-skill 查询验证；未核实的 provider、scope、资源路径和用户入口不要声称可用。

## 证据

官方 tags dsh-v0.1.2-alpha.1/.2/.3：apps/cli/src/plugin.ts、packages/client/modules/src/{client/manifest.ts,index.ts}、packages/skill 核心文件和 alpha2 plugin-inventory；静态分析。
