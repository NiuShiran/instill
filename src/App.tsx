/**
 * 应用外壳（工程初始化占位，未实现）。
 *
 * 模块骨架与依赖方向遵循《zhizhi-demo-build-guide》3.3 与 8.2：
 * types+data → store → { StarMap, cards, tabs, chrome }，相机总线（mapBus）是跨模块协作的唯一通道。
 */
export default function App() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#0a0e17] text-slate-300">
      <div className="space-y-2 text-center">
        <h1 className="text-2xl font-semibold tracking-wide text-slate-100">知止 · 星图 Demo</h1>
        <p className="text-sm text-slate-500">工程已初始化 · 按 M0（类型与模拟数据）起步</p>
      </div>
    </main>
  )
}
