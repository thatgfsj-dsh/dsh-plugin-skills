# 0.0.1-rc.1 版本适配状态

- 映射范围：0.0.1-rc.1、0.0.1-rc.2。
- 验证等级：static-analysis。
- 证据：精确 npm tarball；无官方 Git tag。
- 关键边界：动态 Cordis 仅核实 inspect/mount/unmount；后续动态工具和现代 CLI 不适用。
- 安全规则：安装脚本只按清单精确选择，不做近似版本回退。
