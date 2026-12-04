<template>
  <button
    v-if="!embeddedDashboard"
    type="button"
    class="portal-menu-button"
    aria-label="Open menu"
    v-on:click="onClick"
  >
    <span class="portal-menu-icon" aria-hidden="true">☰</span>
  </button>
</template>

<script>
export default {
  name: 'PortalMenuButton',
  inject: {
    togglePortalMenu: {
      default: null,
    },
    isEmbeddedDashboard: {
      default: function() { return false },
    },
  },
  computed: {
    embeddedDashboard() {
      var fn = this.isEmbeddedDashboard
      if (fn && fn()) {
        return true
      }
      return false
    },
  },
  methods: {
    onClick() {
      if (this.togglePortalMenu) {
        this.togglePortalMenu()
      }
    },
  },
}
</script>

<style scoped>
.portal-menu-button {
  display: none;
  flex: 0 0 40px;
  width: 40px;
  height: 40px;
  min-width: 40px;
  min-height: 40px;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  border: 0;
  border-radius: 50%;
  background: var(--qb-brand-gradient);
  color: #ffffff;
  box-shadow: 0 4px 12px rgba(34, 30, 69, 0.25);
  cursor: pointer;
  font-size: 22px;
  line-height: 1;
  padding: 0;
  margin: 0;
}

.portal-menu-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

@media (max-width: 1023px) {
  .portal-menu-button {
    display: inline-flex;
  }

  body.messages-chat-open .portal-menu-button {
    display: none;
  }

  html[data-embedded-dashboard="1"] .portal-menu-button {
    display: none;
  }
}

@media (min-width: 1024px) {
  .portal-menu-button {
    display: none;
  }
}
</style>
