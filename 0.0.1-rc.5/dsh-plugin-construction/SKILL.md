---
name: dsh-plugin-construction
description: 针对 DSH 0.0.1-rc.5、0.1.0-rc.2/.3/.6 的早期动态 Cordis 插件包静态指南；不要混用现代安装参数。
---

# 早期动态 Cordis 插件构建：0.0.1-rc.5 / 0.1.0-rc.2 / .3 / .6

**验证等级：static-analysis。** 依据精确 npm tarball 的编译 JavaScript、声明和 README，未在这些运行时启动验证。

## 可复用结构

npm manifest 的 `dsh.bundle.patch`、profile 的 `dsh.profile.bundles` 与 `cordis.patch.yml` 配置层关系已存在。字段类型、路径锚定、CLI 参数位置、兼容门和 Client runner 必须按精确发行版核对。

## 动态 Cordis 工具

所查 `dsh-tool-cordis` 编译产物包含 `cordis_inspect_list`、`cordis_inspect_query`、`cordis_inspect_self` 与 `cordis_define`、`cordis_run`、`cordis_stop`、`cordis_undefine`。这支持早期动态插件的查询—定义—运行—停止—删除流程；不证明所有宿主 Provider、schema 或默认可用性。

## 包和安装边界

根包只有编译 JavaScript、README 与随包技能，没有 TypeScript 原码、声明文件或 docs。不要照抄 0.2.1 的 `engines.dsh` 优先规则、`--profile` 参数位置或现代 bundle/client 元数据。

## 证据

npm registry 精确 tarball：`@deepseek-ai/dsh@0.0.1-rc.5`、`0.1.0-rc.2`、`0.1.0-rc.3`、`0.1.0-rc.6`；动态 Skill 内容哈希一致，但不等于运行时实测。
