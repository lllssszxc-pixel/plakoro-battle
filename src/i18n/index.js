import { ref, computed } from 'vue'

export const LOCALES = [
  { code: 'ja', label: '日本語', htmlLang: 'ja' },
  { code: 'en', label: 'English', htmlLang: 'en' },
  { code: 'zh-TW', label: '繁體中文', htmlLang: 'zh-Hant-TW' },
]

const STORAGE_KEY = 'plakoro_battle_locale'

function detectInitialLocale() {
  if (typeof window === 'undefined') return 'zh-TW'
  const saved = window.localStorage.getItem(STORAGE_KEY)
  if (saved && LOCALES.some((l) => l.code === saved)) return saved
  return 'zh-TW'
}

export const currentLocale = ref(detectInitialLocale())

export function setLocale(code) {
  if (!LOCALES.some((l) => l.code === code)) return
  currentLocale.value = code
  if (typeof window !== 'undefined') {
    window.localStorage.setItem(STORAGE_KEY, code)
    const meta = LOCALES.find((l) => l.code === code)
    document.documentElement.lang = meta?.htmlLang || 'zh-Hant-TW'
  }
}

export function pickText(value) {
  if (value == null) return ''
  if (typeof value === 'string') return value
  return value[currentLocale.value] ?? value['zh-TW'] ?? value.en ?? ''
}

const MESSAGES = {
  'zh-TW': {
    back: '返回',
    home: '返回選單',
    cancel: '取消',
    close: '關閉',
    confirm: '確定',
    all: '全部',
    musicPlayer: '音效開關',
    language: '語言',
    leaveTitle: '要離開目前對戰嗎？',
    leaveBody: '目前的對戰進度將會遺失。',
    modeDuel: 'Plakoro對戰！',
    duelHubSubtitle: '選擇對戰模式，進入隊伍配置與實戰輔助介面',
    duelBackToHub: '返回 Plakoro對戰！',
    format1on1: '1on1',
    format3on3: '3on3',
    formatGauntlet: '車輪戰',
    formatDoubles: '雙打',
    trainerA: '玩家 A',
    trainerB: '玩家 B',
    chooseFighter: '選擇 · 角色',
    onlineRoom: '連線對戰',
    createRoom: '開房間',
    roomCode: '房間代碼',
    joinRoom: '加入',
    seriesStarter: '預組',
    seriesExplore: '探險',
    seriesEvolution: '進化',
  },
  en: {
    back: 'Back',
    home: 'Mode Select',
    cancel: 'Cancel',
    close: 'Close',
    confirm: 'Confirm',
    all: 'All',
    musicPlayer: 'Sound',
    language: 'Language',
    leaveTitle: 'Leave current match?',
    leaveBody: 'Current match progress will be lost.',
    modeDuel: 'Plakoro Battle!',
    duelHubSubtitle: 'Choose a battle format to configure your team and start playing',
    duelBackToHub: 'Back to Plakoro Battle!',
    format1on1: '1on1',
    format3on3: '3on3',
    formatGauntlet: 'Gauntlet',
    formatDoubles: 'Doubles',
    trainerA: 'Player A',
    trainerB: 'Player B',
    chooseFighter: 'Select · Unit',
    onlineRoom: 'Room Match',
    createRoom: 'Create Room',
    roomCode: 'Room code',
    joinRoom: 'Join',
    seriesStarter: 'Starter',
    seriesExplore: 'Explore',
    seriesEvolution: 'Evolution',
  },
  ja: {
    back: '戻る',
    home: 'モード選択',
    cancel: 'キャンセル',
    close: '閉じる',
    confirm: '確定',
    all: 'すべて',
    musicPlayer: 'サウンド',
    language: '言語',
    leaveTitle: '現在の対戦を終了しますか？',
    leaveBody: '現在の進行状況は失われます。',
    modeDuel: 'Plakoroバトル！',
    duelHubSubtitle: '対戦ルールを選択してチーム編成・バトルに進みます',
    duelBackToHub: 'モード選択へ',
    format1on1: '1on1',
    format3on3: '3on3',
    formatGauntlet: '勝ち抜き戦',
    formatDoubles: 'ダブル',
    trainerA: 'プレイヤーA',
    trainerB: 'プレイヤーB',
    chooseFighter: 'キャラ選択',
    onlineRoom: 'ルーム対戦',
    createRoom: '部屋を作成',
    roomCode: 'ルームID',
    joinRoom: '参加',
    seriesStarter: 'スターター',
    seriesExplore: 'エクスプローラー',
    seriesEvolution: '進化セット',
  },
}

export function useI18n() {
  const t = (key) => MESSAGES[currentLocale.value]?.[key] ?? MESSAGES['zh-TW'][key] ?? key
  const locale = computed(() => currentLocale.value)
  return {
    locale,
    locales: LOCALES,
    setLocale,
    t,
    pickText,
  }
}
