/**
 * 11 種屬性定義（對應 tokens.css 裡的柔和配色）
 * 新增或修改屬性只需編輯此檔案。
 */
export const TYPES = [
  { id: 'grass', label: { 'zh-TW': '草', en: 'Grass', ja: '草' }, color: '#b8e6c1', ink: '#1f4a28', slotKind: 'convex' },
  { id: 'fire', label: { 'zh-TW': '火', en: 'Fire', ja: '炎' }, color: '#ffb199', ink: '#5a1e0e', slotKind: 'convex' },
  { id: 'water', label: { 'zh-TW': '水', en: 'Water', ja: '水' }, color: '#a9d6e5', ink: '#153b4c', slotKind: 'convex' },
  { id: 'electric', label: { 'zh-TW': '雷', en: 'Volt', ja: '雷' }, color: '#ffe28a', ink: '#524006', slotKind: 'convex' },
  { id: 'steel', label: { 'zh-TW': '鋼', en: 'Steel', ja: '鋼' }, color: '#c7ccd1', ink: '#2d3339', slotKind: 'convex' },
  { id: 'dark', label: { 'zh-TW': '惡', en: 'Dark', ja: '悪' }, color: '#b0a8c0', ink: '#2b2438', slotKind: 'concave' },
  { id: 'fighting', label: { 'zh-TW': '鬥', en: 'Fight', ja: '闘' }, color: '#f4a6a6', ink: '#571e1e', slotKind: 'concave' },
  { id: 'psychic', label: { 'zh-TW': '超', en: 'Psy', ja: '超' }, color: '#e3b8f0', ink: '#471e55', slotKind: 'concave' },
  { id: 'flying', label: { 'zh-TW': '飛', en: 'Air', ja: '飛' }, color: '#c9e4ff', ink: '#1c3e5e', slotKind: 'concave' },
  { id: 'dragon', label: { 'zh-TW': '龍', en: 'Drake', ja: '竜' }, color: '#b8a9e0', ink: '#2e2250', slotKind: 'any' },
  { id: 'normal', label: { 'zh-TW': '無', en: 'Core', ja: '無' }, color: '#e6e2d3', ink: '#464234', slotKind: 'any' },
]

export const TYPE_MAP = Object.fromEntries(TYPES.map((item) => [item.id, item]))

export function getType(id) {
  return TYPE_MAP[id] || TYPE_MAP.normal
}
