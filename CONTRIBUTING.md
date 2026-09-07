# 贡献指南

感谢参与知止 Demo 工程。开始前请先阅读 [README](README.md) 与 [doc/zhizhi-demo-build-guide.html](doc/zhizhi-demo-build-guide.html)（制作纪律与验收口径）。

## 环境要求

- Node.js >= 20.19
- npm >= 10

## 开发流程

1. 从 `main` 拉取分支：`feat/<模块>`、`fix/<问题>` 或 `docs/<主题>`
2. 本地验证全部通过：
   ```bash
   npm run typecheck
   npm run build
   ```
3. 提交并发起 Pull Request（模板见 [.github/PULL_REQUEST_TEMPLATE.md](.github/PULL_REQUEST_TEMPLATE.md)）

## 提交规范

- 采用 [Conventional Commits](https://www.conventionalcommits.org/zh-hans/)：`feat:` / `fix:` / `docs:` / `chore:` / `refactor:` / `test:`
- **每次提交必须带有说明**，不允许空 message
- **任何文件变更都必须提交到 git 仓库，并同步更新 [CHANGELOG.md](CHANGELOG.md)**（倒序排列，最新在最上）

## 硬性纪律（摘自制作指导书 1.3，CI 与评审都会检查）

1. 通道纪律：亮度只绑定记忆变量 R，色相只绑定知识域，大小只绑定抽象度——新增视觉元素不得破坏语义绑定
2. 状态写入必须留痕：滑杆、删除、自评等一切用户操作写入审计日志
3. 剧本外路径不做优化，剧本内路径每帧符合第 7 章视觉规范

## 目录与模块边界

模块依赖单向流动（`types+data → store → { starMap, cards, tabs, chrome }`），跨模块相机控制只经 `src/starMap/mapBus.ts` 暴露的 `flyTo` / `focusHole`，接口签名已冻结，不得变更参数与语义。

## 报告问题

Bug 与功能建议请使用 Issue 模板（Bug report / Feature request）。
