---
name: dsh-skill-authoring
description: 针对 0.1.2-alpha.4、0.1.2-alpha.5、0.1.2-rc.1、0.1.3-alpha.1 编写和验证 DSH 技能；按本版的发现、frontmatter、目录和工具契约操作。
---

# 技能作者：0.1.2-alpha.4、0.1.2-alpha.5、0.1.2-rc.1、0.1.3-alpha.1

**验证等级：static-analysis。** 只依据对应 tag 的技能源码和文档，未在该运行时启动验证。

技能应放在本版实现支持的根路径和一层形态中，frontmatter 的 name/description 与调用开关按精确 parser 编写。不要从后续版本反推目录不完整发布、typed 错误码或工具可见性。

skill registry/filesystem 关键规则与 alpha1 后续保持；技能作者仍需按本版一层发现和 frontmatter 实现验证，不要添加后期 typed SkillError 或 incomplete catalog 声明。

写完后用本版能提供的 registry/filesystem/tool-skill 查询验证；未核实的 provider、scope、资源路径和用户入口不要声称可用。

## 证据

官方 tags dsh-v0.1.2-alpha.4/.5、0.1.2-rc.1、0.1.3-alpha.1：packages/skill/tool-skill、skill、skill-filesystem、client/modules、host/plugin-inventory；静态分析。
