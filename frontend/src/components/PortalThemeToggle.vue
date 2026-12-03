<template>
  <button
    type="button"
    class="portal-theme-toggle"
    role="switch"
    :aria-checked="theme === 'dark'"
    :aria-label="theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'"
    @click="toggleTheme"
  >
    <span class="theme-toggle-icon theme-toggle-sun" aria-hidden="true">☼</span>
    <span class="theme-toggle-icon theme-toggle-moon" aria-hidden="true">☾</span>
    <span class="theme-toggle-knob"></span>
  </button>
</template>

<script>
import { setPortalTheme, usePortalTheme } from '@/lib/portal_theme'

export default {
  name: 'PortalThemeToggle',
  computed: {
    theme() {
      return usePortalTheme().theme
    },
  },
  methods: {
    toggleTheme() {
      var nextTheme = this.theme === 'dark' ? 'light' : 'dark'
      setPortalTheme(nextTheme)
      var frappeApi = window.frappe
      if (frappeApi && typeof frappeApi.xcall === 'function') {
        var themeRequest = frappeApi.xcall('frappe.core.doctype.user.user.switch_theme', {
          theme: nextTheme === 'dark' ? 'Dark' : 'Light',
        })
        if (themeRequest && typeof themeRequest.then === 'function') {
          themeRequest.then(null, function(error) {
            console.error('Unable to save portal theme in Frappe:', error)
          })
        }
      }
    },
  },
}
</script>

<style scoped>
.portal-theme-toggle {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: space-between;
  flex: 0 0 auto;
  min-width: 64px;
  width: 64px;
  height: 32px;
  padding: 3px;
  border: 0;
  border-radius: 999px;
  background: var(--qb-border);
  color: var(--qb-text);
  cursor: pointer;
  box-sizing: border-box;
}

.portal-theme-toggle[aria-checked="true"] {
  background: var(--qb-brand-gradient);
  color: #fff;
}

.theme-toggle-icon {
  position: relative;
  z-index: 1;
  display: inline-flex;
  width: 24px;
  height: 24px;
  align-items: center;
  justify-content: center;
  font-size: 15px;
  line-height: 1;
}

.theme-toggle-knob {
  position: absolute;
  z-index: 0;
  top: 3px;
  left: 3px;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: var(--qb-surface);
  box-shadow: 0 2px 6px rgba(30, 20, 50, 0.2);
}

.portal-theme-toggle[aria-checked="true"] .theme-toggle-knob {
  transform: translateX(34px);
}

@media (prefers-reduced-motion: no-preference) {
  .portal-theme-toggle,
  .theme-toggle-knob {
    transition: transform 180ms cubic-bezier(0.4, 0, 0.2, 1), opacity 180ms cubic-bezier(0.4, 0, 0.2, 1);
  }
}
</style>
