# DSH 版本覆盖索引

> 本文件记录已确认的 npm 与官方 Git 发行来源，以及哪些版本已有适配指南。机器可读事实源是 [`version-inventory.json`](version-inventory.json)。

## 范围

截至 2026-11-30，npm `@deepseek-ai/dsh` 有 49 个版本，官方仓库有 45 个 `dsh-v*` 标签，发布页有 44 个 release；并集为 51 个版本。

| 记录 | 数量 |
|---|---:|
| npm | 49 |
| Git tag | 45 |
| GitHub release | 44 |
| 并集 | 51 |

## 证据等级

- `runtime-verified`：在对应 DSH 运行时核验关键行为。
- `static-analysis`：依据精确 npm tarball、官方 tag 源码或文档分析，未在该版运行时启动。
- `inventory-only`：版本出处已确认，但尚无该版本适配映射；安装器拒绝该版本，不会静默回退。

当前 23 个版本映射到 13 个精确契约快照；其余 28 个已盘点版本仍在逐组审查。一个快照可覆盖经源码比对确认等价的发行版本，但不代表完整复制对应 DSH 发行包。早期包审核摘要见[早期版本契约审查](early-version-contracts.md)。

## 安装

```sh
bash scripts/install.sh --dry-run --version <精确版本>
bash scripts/install.sh --version <精确版本>
```

- 不带 `--version` 时，只使用本机 `dsh --version` 的精确值。
- 版本必须在清单中且映射到实际存在的快照目录。
- 不按相邻 semver、最高版本或 dist-tag 静默回退。
- 安装前检查对应快照的 `STATUS.md`，区分运行时验证和静态分析。

## 全部版本

| 版本 | 出处 | 指南状态 | 当前快照 |
|---|---|---|---|
| `0.0.1-rc.1` | npm | static-analysis | `0.0.1-rc.1` |
| `0.0.1-rc.2` | npm | static-analysis | `0.0.1-rc.1` |
| `0.0.1-rc.5` | npm | static-analysis | `0.0.1-rc.5` |
| `0.1.0-rc.2` | npm | static-analysis | `0.0.1-rc.5` |
| `0.1.0-rc.3` | npm | static-analysis | `0.0.1-rc.5` |
| `0.1.0-rc.6` | npm | static-analysis | `0.0.1-rc.5` |
| `0.1.0-rc.7` | npm+tag+release | static-analysis | `0.1.0-rc.7` |
| `0.1.0-rc.8` | npm+tag+release | static-analysis | `0.1.0-rc.8` |
| `0.1.1-rc.1` | npm+tag+release | static-analysis | `0.1.0-rc.8` |
| `0.1.1-rc.2` | npm+tag+release | static-analysis | `0.1.0-rc.8` |
| `0.1.2-alpha.1` | tag+release | static-analysis | `0.1.2-alpha.1` |
| `0.1.2-alpha.2` | npm+tag+release | static-analysis | `0.1.2-alpha.2` |
| `0.1.2-alpha.3` | npm+tag+release | static-analysis | `0.1.2-alpha.2` |
| `0.1.2-alpha.4` | npm+tag+release | static-analysis | `0.1.2-alpha.4` |
| `0.1.2-alpha.5` | npm+tag+release | static-analysis | `0.1.2-alpha.4` |
| `0.1.2-rc.1` | npm+tag+release | static-analysis | `0.1.2-alpha.4` |
| `0.1.3-alpha.1` | tag+release | static-analysis | `0.1.2-alpha.4` |
| `0.1.3-alpha.2` | npm+tag+release | static-analysis | `0.1.3-alpha.2` |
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
| `0.2.1-alpha.4` | npm+tag+release | inventory-only | — |
| `0.2.1-alpha.5` | npm+tag+release | inventory-only | — |
| `0.2.1-rc.1` | npm+tag+release | inventory-only | — |
| `0.2.1-rc.2` | npm+tag+release | runtime-verified | `0.2.1-rc.2` |
| `0.2.1-rc.3` | npm+tag+release | static-analysis | `0.2.1-rc.3` |
| `0.2.1-rc.4` | npm+tag+release | static-analysis | `0.2.1-rc.4` |
| `0.2.1-rc.5` | npm+tag+release | static-analysis | `0.2.1-rc.5` |
| `0.2.2-alpha.2` | npm+tag+release | inventory-only | — |
| `0.2.2-alpha.3` | npm+tag+release | inventory-only | — |
| `0.2.2-rc.1` | npm+tag+release | runtime-verified | `0.2.2-rc.1` |
| `0.2.2-rc.2` | npm+tag+release | inventory-only | — |
| `0.2.2-rc.3` | npm+tag+release | inventory-only | — |
| `0.2.2-rc.4` | npm+tag+release | inventory-only | — |
| `0.2.2-rc.5` | npm+tag+release | inventory-only | — |
| `0.2.3-alpha.1` | npm+tag+release | inventory-only | — |
| `0.2.3-alpha.2` | npm+tag+release | inventory-only | — |
| `0.2.3-alpha.3` | npm+tag+release | inventory-only | — |


## 维护

更改来源清单或快照后运行：

```sh
node scripts/validate-version-inventory.mjs
node scripts/test-version-resolution.mjs
node scripts/validate-skills.mjs
```

版本盘点依赖外网，只在显式维护时更新；常规 PR 验证不依赖网络。
