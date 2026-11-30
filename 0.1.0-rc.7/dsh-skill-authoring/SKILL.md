---
name: dsh-skill-authoring
description: 针对 0.1.0-rc.7 编写和验证 DSH 技能；按本版的发现、frontmatter、目录和工具契约操作。
---

# 技能作者：0.1.0-rc.7

**验证等级：static-analysis。** 只依据对应 tag 的技能源码和文档，未在该运行时启动验证。

技能应放在本版实现支持的根路径和一层形态中，frontmatter 的 name/description 与调用开关按精确 parser 编写。不要从后续版本反推目录不完整发布、typed 错误码或工具可见性。

技能已具备 provider registry、文件系统一层发现、YAML frontmatter、name/description 必填和两个调用开关。不要套用后期 path/catalog/incomplete 语义。

写完后用本版能提供的 registry/filesystem/tool-skill 查询验证；未核实的 provider、scope、资源路径和用户入口不要声称可用。

## 证据

官方 tag dsh-v0.1.0-rc.7：packages/bundle/web-app、apps/cli、packages/client/ui-skill、packages/client/modules、packages/skill；静态分析。
