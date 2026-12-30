import { createApp } from 'vue'
import { SITE_CONFIG } from './config/site'
import { assetUrl } from './utils/assetUrl'
import './styles/tokens.css'
import './styles/base.css'
import App from './App.vue'

// 動態設定背景圖 URL，確保 GitHub Pages 子路徑與 Capacitor 皆可正確載入
document.body.style.backgroundImage = `linear-gradient(180deg, rgba(255, 255, 255, 0.22) 0%, rgba(250, 250, 246, 0.34) 100%), url('${assetUrl(SITE_CONFIG.backgroundImage)}')`

createApp(App).mount('#app')
