# 0.1.2-alpha.1 版本适配状态

- 适配范围：0.1.2-alpha.1、0.1.2-alpha.2、0.1.2-alpha.3
- 验证等级：static-analysis（未在该版本运行时启动）。
- 关键证据：官方 tags dsh-v0.1.2-alpha.1/.2/.3：apps/cli/src/plugin.ts、packages/client/modules/src/{client/manifest.ts,index.ts}、packages/skill 核心文件和 alpha2 plugin-inventory；静态分析。
- 安全规则：仅按精确版本清单选择，不做邻近版本回退。
