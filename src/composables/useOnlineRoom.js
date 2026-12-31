import { ref, computed } from 'vue'
import Peer from 'peerjs'

const ROOM_PREFIX = 'plakoro-battle-room-'
const WEB_BASE = 'https://lllssszxc-pixel.github.io/plakoro-battle/'
const CODE_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'

export function generateRoomCode() {
  let out = ''
  for (let i = 0; i < 4; i++) {
    out += CODE_CHARS[Math.floor(Math.random() * CODE_CHARS.length)]
  }
  return out
}

export function normalizeRoomCode(raw) {
  return String(raw || '')
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, '')
    .slice(0, 4)
}

export function buildRoomShareUrl(code) {
  const c = normalizeRoomCode(code)
  return `${WEB_BASE}?room=${encodeURIComponent(c)}`
}

export function buildRoomShareText(code) {
  return `一起來玩Plakoro吧 ${buildRoomShareUrl(code)}`
}

export function buildAndroidIntentUrl(code) {
  const c = normalizeRoomCode(code)
  const fallback = encodeURIComponent(buildRoomShareUrl(c))
  return `intent://join?room=${encodeURIComponent(c)}#Intent;scheme=plakorobattle;package=com.plakoro.battle;S.browser_fallback_url=${fallback};end`
}

export function useOnlineRoom() {
  const status = ref('idle') // 'idle' | 'hosting' | 'joining' | 'paired' | 'error' | 'disconnected'
  const role = ref(null) // 'host' | 'guest'
  const roomCode = ref('')
  const errorMsg = ref('')
  const transportKind = ref('') // 'webrtc' | 'local'

  const shareUrl = computed(() => (roomCode.value ? buildRoomShareUrl(roomCode.value) : ''))
  const shareText = computed(() => (roomCode.value ? buildRoomShareText(roomCode.value) : ''))

  let peer = null
  let conn = null
  let bc = null
  let msgHandler = null
  let bcAlive = false
  let joinTimer = null

  function emitMsg(data) {
    if (typeof msgHandler === 'function') msgHandler(data)
  }

  function cleanupTransport() {
    if (joinTimer) {
      clearTimeout(joinTimer)
      joinTimer = null
    }
    try {
      conn?.close()
    } catch {
      // ignore
    }
    conn = null
    try {
      peer?.destroy()
    } catch {
      // ignore
    }
    peer = null
    try {
      bc?.close()
    } catch {
      // ignore
    }
    bc = null
    bcAlive = false
  }

  function leaveRoom() {
    if (status.value === 'paired') {
      send({ type: 'leave' })
    }
    cleanupTransport()
    status.value = 'idle'
    role.value = null
    roomCode.value = ''
    errorMsg.value = ''
    transportKind.value = ''
  }

  function onMessage(cb) {
    msgHandler = cb
  }

  function serializePayload(payload) {
    try {
      return JSON.parse(JSON.stringify(payload))
    } catch (err) {
      console.error('[useOnlineRoom] payload serialize error:', err, payload)
      return null
    }
  }

  function send(payload) {
    const safe = serializePayload(payload)
    if (safe === null) return false
    if (transportKind.value === 'webrtc' && conn && conn.open) {
      try {
        conn.send(safe)
        return true
      } catch (err) {
        console.error('[useOnlineRoom] webrtc send error:', err)
        return false
      }
    }
    if (transportKind.value === 'local' && bc) {
      try {
        bc.postMessage({ from: role.value, payload: safe })
        return true
      } catch (err) {
        console.error('[useOnlineRoom] local bc send error:', err)
        return false
      }
    }
    return false
  }

  function setupBroadcastChannel(code, myRole) {
    if (typeof BroadcastChannel === 'undefined') return
    try {
      bc = new BroadcastChannel(`plakoro-online-${code}`)
      bcAlive = true
      bc.onmessage = (ev) => {
        const msg = ev.data
        if (!msg || msg.from === myRole) return
        if (msg.sys === 'hello-guest' && myRole === 'host' && status.value === 'hosting') {
          transportKind.value = 'local'
          status.value = 'paired'
          bc.postMessage({ from: 'host', sys: 'hello-host' })
          return
        }
        if (msg.sys === 'hello-host' && myRole === 'guest' && status.value === 'joining') {
          if (joinTimer) {
            clearTimeout(joinTimer)
            joinTimer = null
          }
          transportKind.value = 'local'
          status.value = 'paired'
          return
        }
        if (msg.payload) {
          emitMsg(msg.payload)
        }
      }
      if (myRole === 'guest') {
        bc.postMessage({ from: 'guest', sys: 'hello-guest' })
      }
    } catch {
      bcAlive = false
    }
  }

  function bindConn(c) {
    conn = c
    c.on('open', () => {
      if (joinTimer) {
        clearTimeout(joinTimer)
        joinTimer = null
      }
      transportKind.value = 'webrtc'
      status.value = 'paired'
      errorMsg.value = ''
    })
    c.on('data', (data) => {
      emitMsg(data)
    })
    c.on('close', () => {
      if (status.value === 'paired') {
        status.value = 'disconnected'
        errorMsg.value = '對方已離開房間或連線中斷'
      }
    })
    c.on('error', () => {
      if (status.value !== 'paired') {
        status.value = 'error'
        errorMsg.value = '連線失敗，請確認網路狀態或房號'
      }
    })
  }

  function hostRoom(forcedCode = '') {
    cleanupTransport()
    const code = normalizeRoomCode(forcedCode) || generateRoomCode()
    roomCode.value = code
    role.value = 'host'
    status.value = 'hosting'
    errorMsg.value = ''
    transportKind.value = ''

    setupBroadcastChannel(code, 'host')

    try {
      peer = new Peer(`${ROOM_PREFIX}${code}`, {
        config: {
          iceServers: [
            { urls: 'stun:stun.l.google.com:19302' },
            { urls: 'stun:stun1.l.google.com:19302' },
          ],
        },
      })
      peer.on('connection', (incoming) => {
        if (status.value === 'paired') {
          incoming.close()
          return
        }
        bindConn(incoming)
      })
      peer.on('error', (err) => {
        if (status.value === 'paired') return
        if (err?.type === 'unavailable-id') {
          hostRoom()
          return
        }
        if (!bcAlive) {
          errorMsg.value = '連線伺服器暫時無法連接，請稍後再試'
          status.value = 'error'
        }
      })
    } catch {
      if (!bcAlive) {
        errorMsg.value = '無法初始化線上連線'
        status.value = 'error'
      }
    }
    return code
  }

  function joinRoom(rawCode) {
    const code = normalizeRoomCode(rawCode)
    if (code.length !== 4) {
      errorMsg.value = '請輸入完整的 4 碼英文或數字房號'
      status.value = 'error'
      return
    }
    cleanupTransport()
    roomCode.value = code
    role.value = 'guest'
    status.value = 'joining'
    errorMsg.value = ''
    transportKind.value = ''

    setupBroadcastChannel(code, 'guest')

    joinTimer = setTimeout(() => {
      if (status.value === 'joining') {
        status.value = 'error'
        errorMsg.value = `找不到房號「${code}」或連線逾時，請確認房主已開房並等待配對。`
      }
    }, 15000)

    try {
      peer = new Peer({
        config: {
          iceServers: [
            { urls: 'stun:stun.l.google.com:19302' },
            { urls: 'stun:stun1.l.google.com:19302' },
          ],
        },
      })
      peer.on('open', () => {
        if (status.value !== 'joining') return
        const c = peer.connect(`${ROOM_PREFIX}${code}`, { reliable: true })
        bindConn(c)
      })
      peer.on('error', () => {
        if (status.value === 'paired') return
        if (joinTimer) {
          clearTimeout(joinTimer)
          joinTimer = null
        }
        status.value = 'error'
        errorMsg.value = `找不到房號「${code}」或網路無法連線，請確認房主正在等待配對。`
      })
    } catch {
      if (status.value !== 'paired') {
        errorMsg.value = '無法建立連線，請檢查網路設定'
        status.value = 'error'
      }
    }
  }

  return {
    status,
    role,
    roomCode,
    shareUrl,
    shareText,
    errorMsg,
    transportKind,
    hostRoom,
    joinRoom,
    send,
    onMessage,
    leaveRoom,
    cleanupTransport,
  }
}
