/**
 * 解析靜態資源路徑，確保在：
 * - 本機開發 (/)
 * - Capacitor Android (https://localhost/)
 * - GitHub Pages 子路徑 (/plakoro-battle/)
 * 皆可正確載入圖片。
 */
export function assetUrl(path) {
  if (!path) return ''
  if (/^(data:|https?:)/.test(path)) return path
  const clean = String(path).replace(/^\/+/, '')
  const base = import.meta.env.BASE_URL || './'
  return `${base}${clean}`
}
