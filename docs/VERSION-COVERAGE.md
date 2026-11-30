# DSH 版本覆盖索引

> 本文件记录可从 npm 与官方 Git 仓库核实的 DSH 版本，不把“版本存在”误称为“指南已适配”。机器可读的单一事实源是 [`version-inventory.json`](version-inventory.json)。

## 范围

截至 2026-11-30，npm `@deepseek-ai/dsh` 有 49 个版本，官方仓库有 45 个 `dsh-v*` 标签，发布页有 44 个 release；并集为 51 个唯一版本。列表包含 alpha/rc 版本，不臆造没有证据的版本号。

| 记录 | 数量 |
|---|---:|
| npm 版本 | 49 |
| 官方 Git tag | 45 |
| GitHub release | 44 |
| 并集 | 51 |

## 验证等级

- `runtime-verified`：在对应 DSH 运行时验证过关键行为。
- `static-analysis`：对照对应官方 tag 源码、npm 编译产物或文档分析，不能当作运行时实测。
- `inventory-only`：只确认版本出处，尚未形成可安全安装的指南快照。安装器会明确拒绝，避免把相邻版本当成兼容版本。

当前有 10 个版本映射到 5 个已存在的指南快照；早期发行包和版本断点见[早期版本契约审查](early-version-contracts.md)。其余版本继续按行为变化拆分适配，避免机械复制造成版本漂移。

## 安装规则

```sh
bash scripts/install.sh --dry-run --version <精确版本>
bash scripts/install.sh --version <精确版本>
```

- 不带 `--version` 时，安装器只使用本机 `dsh --version` 的精确值。
- 版本必须出现在本索引中，且必须映射到已有指南快照。
- 不再按 semver 最高值或邻近版本静默回退；无适配快照时直接失败并提示可用快照。
- 使用前先看对应目录的 `STATUS.md`，区分运行时实测和静态分析。

## 全部版本

| 版本 | 来源记录 | 指南状态 | 当前快照 |
|---|---|---|---|
| `0.0.1-rc.1` | npm | inventory-only | — |
| `0.0.1-rc.2` | npm | inventory-only | — |
| `0.0.1-rc.5` | npm | inventory-only | — |
| `0.1.0-rc.2` | npm | inventory-only | — |
| `0.1.0-rc.3` | npm | inventory-only | — |
| `0.1.0-rc.6` | npm | inventory-only | — |
| `0.1.0-rc.7` | npm+tag+release | inventory-only | — |
| `0.1.0-rc.8` | npm+tag+release | inventory-only | — |
| `0.1.1-rc.1` | npm+tag+release | inventory-only | — |
| `0.1.1-rc.2` | npm+tag+release | inventory-only | — |
| `0.1.2-alpha.1` | tag+release | inventory-only | — |
| `0.1.2-alpha.2` | npm+tag+release | inventory-only | — |
| `0.1.2-alpha.3` | npm+tag+release | inventory-only | — |
| `0.1.2-alpha.4` | npm+tag+release | inventory-only | — |
| `0.1.2-alpha.5` | npm+tag+release | inventory-only | — |
| `0.1.2-rc.1` | npm+tag+release | inventory-only | — |
| `0.1.3-alpha.1` | tag+release | inventory-only | — |
| `0.1.3-alpha.2` | npm+tag+release | inventory-only | — |
| `0.1.5-alpha.1` | npm+tag+release | inventory-only | — |
| `0.1.5-alpha.2` | npm+tag+release | inventory-only | — |
| `0.1.5-rc.1` | npm+tag+release | inventory-only | — |
| `0.1.5-rc.2` | npm+tag+release | inventory-only | — |
| `0.1.5-rc.3` | npm+tag | inventory-only | — |
| `0.1.6-alpha.1` | npm+tag+release | inventory-only | — |
| `0.1.6-alpha.2` | npm+tag+release | inventory-only | — |
| `0.1.7-alpha.1` | npm+tag+release | inventory-only | — |
| `0.1.7-alpha.2` | npm+tag+release | inventory-only | — |
| `0.1.7-rc.1` | npm+tag+release | inventory-only | — |
| `0.1.7-rc.2` | npm+tag+release | inventory-only | — |
| `0.2.0-rc.1` | npm+tag+release | inventory-only | — |
| `0.2.0-rc.2` | npm+tag+release | inventory-only | — |
| `0.2.1-alpha.1` | npm+tag+release | inventory-only | — |
| `0.2.1-alpha.2` | npm+tag+release | inventory-only | — |
| `0.2.1-alpha.3` | npm+tag+release | inventory-only | — |
| `0.2.1-alpha.4` | npm+tag+release | static-analysis | `0.2.1-rc.2` |
| `0.2.1-alpha.5` | npm+tag+release | static-analysis | `0.2.1-rc.2` |
| `0.2.1-rc.1` | npm+tag+release | static-analysis | `0.2.1-rc.2` |
| `0.2.1-rc.2` | npm+tag+release | runtime-verified | `0.2.1-rc.2` |
| `0.2.1-rc.3` | npm+tag+release | static-analysis | `0.2.1-rc.3` |
| `0.2.1-rc.4` | npm+tag+release | static-analysis | `0.2.1-rc.4` |
| `0.2.1-rc.5` | npm+tag+release | static-analysis | `0.2.1-rc.5` |
| `0.2.2-alpha.2` | npm+tag+release | static-analysis | `0.2.2-rc.1` |
| `0.2.2-alpha.3` | npm+tag+release | static-analysis | `0.2.2-rc.1` |
| `0.2.2-rc.1` | npm+tag+release | runtime-verified | `0.2.2-rc.1` |
| `0.2.2-rc.2` | npm+tag+release | inventory-only | — |
| `0.2.2-rc.3` | npm+tag+release | inventory-only | — |
| `0.2.2-rc.4` | npm+tag+release | inventory-only | — |
| `0.2.2-rc.5` | npm+tag+release | inventory-only | — |
| `0.2.3-alpha.1` | npm+tag+release | inventory-only | — |
| `0.2.3-alpha.2` | npm+tag+release | inventory-only | — |
| `0.2.3-alpha.3` | npm+tag+release | inventory-only | — |

## 维护

更新 DSH 版本时，先重新运行 npm/tag/release 盘点，再更新 `docs/version-inventory.json`。提交前运行：

```sh
node scripts/validate-version-inventory.mjs
node scripts/validate-skills.mjs
```

网络盘点只用于更新索引，不应让 CI 在每次 PR 上依赖外网；索引中的命令和链接保留为复核证据。
