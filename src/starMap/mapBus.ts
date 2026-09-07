/**
 * 相机总线（M1 结束时冻结接口签名，指南 8.2）。
 *
 * flyTo(starId, zoom?) 与 focusHole(holeId)：
 * 星图挂载时写入、卸载时清空；页签与 chrome 只调用注册表，依赖永远单向。
 */
export interface MapBus {
  flyTo: (starId: number, zoom?: number) => void
  focusHole: (holeId: number) => void
}

export const mapBus: Partial<MapBus> = {}
