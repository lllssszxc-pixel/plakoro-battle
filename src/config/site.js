/**
 * 全站核心設定檔 — Plakoro對戰！
 * 如需替換為自行下載的官方主視覺圖片：
 * 1. 將圖片放入 public/images/plakoro-official.webp
 * 2. 將下方 backgroundImage 改為 '/images/plakoro-official.webp'
 */
export const SITE_CONFIG = {
  brandName: 'Plakoro對戰！',
  subtitle: {
    'zh-TW': '1on1 · 3on3 聯賽 · 車輪戰 · 雙打',
    en: '1on1 · 3v3 League · Gauntlet · Doubles',
    ja: '1on1・3on3リーグ・勝ち抜き戦・ダブル',
  },
  fanMadeLabel: {
    'zh-TW': '粉絲自製',
    en: 'Fan-Made',
    ja: 'ファンメイド',
  },
  // 預設使用本地生成的骰子競技場底圖（因官方 CDN 阻擋直接抓取）；可一鍵替換為官方圖
  backgroundImage: '/images/plakoro-bg.jpg',
  officialBgReference: 'https://global.bandai-hobby.net/en-others/site/pokemon/plakoro/images/top/mv/img_01.webp',
  version: 'v2.0.0',
}
