# 0.1.0-rc.8 版本适配状态

- 适配范围：0.1.0-rc.8、0.1.1-rc.1、0.1.1-rc.2
- 验证等级：static-analysis（未在该版本运行时启动）。
- 关键证据：官方 tags dsh-v0.1.0-rc.8、dsh-v0.1.1-rc.1、dsh-v0.1.1-rc.2：packages/client/modules/src/client/manifest.ts 与 skill 核心文件；静态分析。
- 安全规则：仅按精确版本清单选择，不做邻近版本回退。
