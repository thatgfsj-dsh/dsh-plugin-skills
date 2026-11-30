---
name: dsh-plugin-construction
description: 针对 DSH 0.0.1-rc.1 与 0.0.1-rc.2 的早期 Cordis 组合与插件静态指南；不套用后来的动态插件 CLI。
---

# 早期 Cordis 插件构建：0.0.1-rc.1 / 0.0.1-rc.2

**验证等级：static-analysis。** 依据精确 npm 根包与子包 tarball，未在该发行版启动运行时。

## 可复用的静态结构

早期包已经展示 npm manifest 的 `dsh.bundle.patch`、`dsh.profile.bundles` 与 `cordis.patch.yml` 配置层关系；这些是概念布局，不是现代字段/CLI 的兼容承诺。Host 侧以当时可加载的 Cordis 模块为准。

## 本版本的动态 Cordis 边界

对应 `dsh-tool-cordis` 编译产物只核实到 `cordis_inspect`、`cordis_mount`、`cordis_unmount`。不要调用后来 `cordis_inspect_list/query/self`、`cordis_define/run/stop/undefine` 的流程，也不要把现代 `dsh plugin --profile ... add` 参数位置倒推到这里。

## 技能文件

根包含 `editing-cordis-compositions`，但未包含后来独立的 `cordis-plugin-development`。精确 `dsh-skill-local` tarball 未取得；因此资源发现、安装和运行时行为保持未验证。

## 证据

npm registry 的 `@deepseek-ai/dsh@0.0.1-rc.1` 与 `@deepseek-ai/dsh@0.0.1-rc.2` 精确 tarball、对应 `dsh-tool-cordis/lib/index.js`；无官方 Git tag。
