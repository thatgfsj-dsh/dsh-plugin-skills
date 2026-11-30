---
name: dsh-skill-authoring
description: 针对 DSH 0.0.1-rc.5、0.1.0-rc.2/.3/.6 组织早期技能和动态 Cordis 工作流。
---

# 早期动态技能作者指南：0.0.1-rc.5 / 0.1.0-rc.2 / .3 / .6

**验证等级：static-analysis。** 依据精确 npm tarball，未在对应运行时验证。

这些包随带两份 Cordis 技能：`editing-cordis-compositions` 与 `cordis-plugin-development`。动态插件技能文字哈希一致，但其工具流程仍只证明对应编译包暴露了查询、定义、运行、停止和删除工具。

写新技能前按目标包的实际根目录和 frontmatter 解析实现验证；不要将 0.2.2 的不完整目录提示、0.2.3 的 typed 错误码或现代上游技能安装接口提前使用。

资源目录、用户调用、技能 provider/rank 和 CLI 安装行为均应标记为逐版核对项。

证据：四个精确 npm tarball及其 `dsh-skill`、`dsh-tool-cordis` 编译产物。
