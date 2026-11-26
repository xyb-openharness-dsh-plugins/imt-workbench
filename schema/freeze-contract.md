# 数据契约冻结声明（imt-workbench）

- **冻结基准**：`schema/0001_initial.sql`
- **SHA-256**：`f478cf180efe9d9a0d9e65743eb53ff9597dfd1a648233d0b1d467aa39a196a0`
- **迁移纪律**：只增不改，所有结构变更均以增量迁移文件追加；严禁出现 `diagnosis`、`risk_level`、`eligible` 等判读类列名。
