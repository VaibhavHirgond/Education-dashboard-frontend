import { reactive } from 'vue'

var PORTAL_THEME_KEY = 'frontend_custom_app.theme'

export var portalTheme = reactive({ theme: 'light' })

portalTheme.theme = getPortalTheme()

export function getPortalTheme() {
  var theme = document.documentElement.getAttribute('data-theme')
  if (theme === 'dark' || theme === 'light') {
    return theme
  }
  return window.localStorage.getItem(PORTAL_THEME_KEY) === 'dark' ? 'dark' : 'light'
}

export function setPortalTheme(theme) {
  var nextTheme = theme === 'dark' ? 'dark' : 'light'
  var root = document.documentElement
  root.setAttribute('data-theme', nextTheme)
  root.setAttribute('data-theme-mode', nextTheme)
  root.style.colorScheme = nextTheme
  root.classList.add('qb-theme-syncing')
  window.setTimeout(function () {
    root.classList.remove('qb-theme-syncing')
  }, 220)
  window.localStorage.setItem(PORTAL_THEME_KEY, nextTheme)
  portalTheme.theme = nextTheme
  window.dispatchEvent(new CustomEvent('portal-theme-change', { detail: nextTheme }))
}

export function usePortalTheme() {
  return portalTheme
}

export function installPortalThemeSync() {
  if (window.__portalThemeBridgeInstalled) {
    return
  }
  window.__portalThemeBridgeInstalled = true
  window.addEventListener('message', function (event) {
    if (event.origin !== window.location.origin) {
      return
    }
    var data = event.data
    if (!data || data.type !== 'backend-dashboard-theme' || (data.theme !== 'dark' && data.theme !== 'light')) {
      return
    }
    setPortalTheme(data.theme)
  })
}
