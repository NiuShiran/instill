# 知止 · Zhizhi

星图式个人知识系统——录入即拆星、连接由评分器判定、复习驱动内化、笔记沉淀常青。

本仓库当前为**演示（Demo）工程**：依据 [doc/zhizhi-demo-build-guide.html](doc/zhizhi-demo-build-guide.html) 构建，最终交付形态为**自包含单 HTML 文件**（断网双击即可运行）。

## 文档

| 文档 | 说明 |
| --- | --- |
| [doc/知止产品设计文档V2.2定稿.md](doc/知止产品设计文档V2.2定稿.md) | 产品设计（对象模型 V2 配套篇） |
| [doc/知止对象模型设计.md](doc/知止对象模型设计.md) | 对象模型 V1：星 · 卡片 · 笔记 |
| [doc/zhizhi-demo-build-guide.html](doc/zhizhi-demo-build-guide.html) | Demo 制作指导书（选型、骨架、里程碑、验收） |

## 技术栈

| 层 | 选型 |
| --- | --- |
| 框架 | React 18 + TypeScript |
| 构建 | Vite（开发）+ vite-plugin-singlefile（单 HTML 打包） |
| 星图渲染 | Canvas 2D 手绘（不引入图可视化库） |
| 样式 | Tailwind CSS v4 |
| 状态 | Context + useReducer（星图高频数据走 ref） |

## 快速开始

```bash
npm install       # Node >= 20.19
npm run dev       # 开发服务器（热更新）
npm run typecheck # TypeScript 检查
npm run build     # 类型检查 + 单文件打包，产物在 dist/
npm run preview   # 本地预览构建产物
```

## 目录结构

```
├── doc/                 # 设计文档与制作指导书
├── src/
│   ├── types/           # 领域类型定义（Domain/Star/Edge/Note/Hole…）   M0
│   ├── data/            # 模拟数据（固定随机种子，单文件产出）           M0
│   ├── store/           # 全局状态：Context + useReducer 纯函数 reducer
│   ├── starMap/         # Canvas 星图：相机 · LOD · 渲染循环 · mapBus
│   ├── cards/           # 知识卡片：星卡 / 边卡 / 悬停浮签               M2
│   ├── tabs/            # 页签：复习 · 结构洞 · 笔记 · 录入              M3
│   └── chrome/          # 顶栏 · 搜索 · 引导 · 层级指示器 · Toast        M4
├── .github/             # CI 与 Issue/PR 模板
└── CHANGELOG.md         # 变更日志
```

模块依赖单向流动：`types+data → store → { starMap, cards, tabs, chrome }`，跨模块相机控制仅经 [mapBus](src/starMap/mapBus.ts)（`flyTo` / `focusHole`）。

## 里程碑

| 里程碑 | 内容 | 判据 |
| --- | --- | --- |
| M0 · 地基 | 类型与模拟数据 | 空跑剧本检查通过 |
| M1 · 星图 | 相机、四级 LOD、浮签、飞行 | 剧本 1–3 步满帧 |
| M2 · 卡片 | 星卡/边卡、滑杆、回收站 | 剧本 4–5 步即时反馈 |
| M3 · 页签 | 复习、结构洞、笔记 | 剧本 6–9 步全走相机总线 |
| M4 · 收口 | 录入、搜索、引导、打包 | 断网双击 8 分钟零报错 |

## 参与贡献

见 [CONTRIBUTING.md](CONTRIBUTING.md)。每次变更须提交 git 并更新 [CHANGELOG.md](CHANGELOG.md)。

## 许可证

[MIT](LICENSE) © 2026 zhizhi-demo contributors
