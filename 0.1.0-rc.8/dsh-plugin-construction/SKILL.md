---
name: dsh-plugin-construction
description: DSH 0.1.0-rc.8 至 0.1.1-rc.2 的插件包静态指南。
---

# 插件构建：0.1.0-rc.8、0.1.1-rc.1、0.1.1-rc.2

**验证等级：static-analysis。** 依据对应官方 tag 源码整理，未在该发行版运行时启动验证。先确认精确 `dsh --version`，不要按邻近 semver 推导 API。

## 插件与安装契约

继承 rc.7 的 bundle/profile/Host 形态；Client loader 在 rc.8 起新增 `dsh.client.external` 请求约束、ClientBundleRegistration/loader queue 和新的 module graph handoff。不能把 rc.7 的旧 Client wire 与 rc.8+ 混用；普通 Host 插件的最小 apply 形态仍按本代实现。

最小包、profile 层和 patch 文件只使用本版本实际声明的 manifest 类型；未知字段、CLI 参数、Client module 或 WebServer API 保持未验证。

## 技能与 Client 边界

skill registry/filesystem/tool-skill 主契约与 rc.7 基线保持；按一层根目录、frontmatter 和当时调用开关验证，不使用后来的 catalog incomplete 行为。

涉及更晚版本新增行为时，另建版本条件说明，不要把本快照当成后续版本的完整内部事实表。

## 证据

官方 tags dsh-v0.1.0-rc.8、dsh-v0.1.1-rc.1、dsh-v0.1.1-rc.2：packages/client/modules/src/client/manifest.ts 与 skill 核心文件；静态分析。
