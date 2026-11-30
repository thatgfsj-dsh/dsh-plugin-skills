---
name: dsh-skill-authoring
description: 针对 DSH 0.0.1-rc.1 与 0.0.1-rc.2 组织早期技能；严格按精确包内容核对发现和字段。
---

# 早期技能作者指南：0.0.1-rc.1 / 0.0.1-rc.2

**验证等级：static-analysis。** 只依据精确 npm 包内容，未在该版本运行时验证。

根包可见 `editing-cordis-compositions/SKILL.md`，但不能据此推断现代 `cordis-plugin-development`、动态工具目录或后续 frontmatter/发现诊断语义。先确认实际包路径，再写技能；没有获得对应 `dsh-skill-local` tarball 时，不声称其完整发现流程。

技能资源和加载排障以此版本随包 README、编译产物与实际目录为准；不要把 0.2.x 的一层发现、不完整目录发布或新错误码倒推到本版。

证据：`@deepseek-ai/dsh@0.0.1-rc.1`、`0.0.1-rc.2` 精确 tarball；无官方 Git tag。
