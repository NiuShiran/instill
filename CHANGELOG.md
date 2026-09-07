# 变更日志

本文件记录仓库的所有变更，遵循倒序排列（最新在最上）。

## 2026-09-07

- 补齐 GitHub 社区规范：README、LICENSE（MIT）、CONTRIBUTING、CODE_OF_CONDUCT、SECURITY、Bug/Feature Issue 模板、PR 模板与 CI 工作流（typecheck + build + 产物上传）
- 初始化知止 Demo 工程骨架：Vite 7 + React 18 + TypeScript + Tailwind CSS v4 + vite-plugin-singlefile 单文件打包；按制作指导书 3.3 节建立 `src/{types,data,store,starMap,cards,tabs,chrome}` 六模块占位与相机总线（mapBus）；扩展 `.gitignore`（Node/编辑器/构建产物）；typecheck 与 build 验证通过
- 新增 `.gitignore`，提交时忽略 `.trae/` 项目配置目录及系统杂项文件
- 初始化仓库，导入产品文档（`doc/`，commit `08c80f2`）
