# 早期 DSH 版本契约审查

本文记录现有证据所能支持的早期版本基线。npm 根包与官方 Git tag 的文件范围不同，只有完成对应 tag 或精确 tarball 的静态检查时才标注可适配。完整分组依据见 [`VERSION-COVERAGE.md`](VERSION-COVERAGE.md)。

## npm-only 早期包

| 版本 | 能核实的事实 | 指南边界 |
|---|---|---|
| `0.0.1-rc.1`、`0.0.1-rc.2` | 根 tarball 有 `editing-cordis-compositions` 技能；`dsh-tool-cordis` 编译产物注册 `cordis_inspect`、`cordis_mount`、`cordis_unmount`。包含配置层的静态布局已存在。 | 无 `cordis-plugin-development` 动态 Skill；精确 `dsh-skill-local` tarball 未取得。不可套用后来动态插件流程。 |
| `0.0.1-rc.5`、`0.1.0-rc.2`、`.3`、`.6` | 根 tarball 两份 Cordis Skill；`dsh-tool-cordis` 编译产物有 inspect list/query/self 与 define/run/stop/undefine。四版动态插件 Skill 内容 SHA-256 一致；rc.2/.3/.6 相关构建产物字节一致，rc.5 接口契约一致但构建不同。 | 可以共用动态 Cordis 工具使用说明；CLI、配置路径和普通包插件的安装写法仍须逐版核实。`0.1.0-rc.6` 的旧注释与实际注册表不一致，以注册实现和 Skill 为准。 |

根包包含 README 与编译 JavaScript，但不含 TypeScript 原码、声明文件或 `docs/`。所查子包提供编译 JS、`.d.ts` 与 README，也没有 TS 源码；关于底层实现的结论应标为对 npm 编译产物的静态分析。

## 从根 CLI 包迁到 presets 子包

`0.1.3-alpha.2` 根 `@deepseek-ai/dsh` tarball 不再打包 `config/` 或 Skill；这不表示技能被移除。Web App manifest 精确依赖 `@deepseek-ai/dsh-agent-presets`，该包的 `presets/cordis/skills/` 仍包含两份旧技能，动态插件 Skill 与 `0.1.0-rc.2` 的内容哈希相同。presets 包把根配置目录迁入独立包；preset 名称还从 `code` 变为 `ptc`，组合方式转为可选 profile bundles。

## 旧版共同概念与不可照搬项

早期包可见的概念链是 npm manifest 的 `dsh.bundle.patch` 指向 `cordis.patch.yml` 配置层，profile manifest 用 `dsh.profile.bundles` 表示层列表。`dsh.client` 也已在最早根包的 `dsh-web-app` patch 中出现；这只证明静态 Client bundle 声明存在，不证明现代动态 Client runner、module loader 或 slots API。

现代指南中的 `dsh plugin --profile … add` 参数定位、`engines.dsh` 执行优先级、manifest icon/exports、Web Client 动态模块、SKILL frontmatter 校验等规则都不能仅凭早期共同概念推定。按 `docs/version-inventory.json` 所示，未形成精确证据与快照的版本仍保持 `inventory-only`，安装器不会将其重定向到相邻版。
