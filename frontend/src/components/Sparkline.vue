<template>
  <span class="sparkline" v-bind:role="'img'" v-bind:aria-label="label">
    <svg
      v-if="numericCount > 0"
      class="sparkline-svg"
      v-bind:viewBox="'0 0 ' + width + ' ' + height"
      preserveAspectRatio="none"
      v-bind:style="{ color: colorValue, height: height + 'px' }"
      aria-hidden="true"
    >
      <polyline
        v-if="numericCount > 1"
        v-bind:points="polylinePoints"
        fill="none"
        stroke="currentColor"
        v-bind:stroke-width="strokeWidth"
        stroke-linecap="round"
        stroke-linejoin="round"
        vector-effect="non-scaling-stroke"
      />
      <circle
        v-if="dot && lastPoint"
        v-bind:cx="lastPoint.x"
        v-bind:cy="lastPoint.y"
        v-bind:r="dotRadius"
        fill="currentColor"
      />
    </svg>
  </span>
</template>

<script>
export default {
  name: 'Sparkline',
  props: {
    values: { type: Array, default: () => [] },
    width: { type: Number, default: 120 },
    height: { type: Number, default: 32 },
    color: { type: String, default: '' },
    ariaLabel: { type: String, default: 'Trend' },
    strokeWidth: { type: Number, default: 1.5 },
    dotRadius: { type: Number, default: 1.6 },
    dot: { type: Boolean, default: true },
    padding: { type: Number, default: 2 },
  },
  computed: {
    label() {
      return this.ariaLabel || 'Trend'
    },
    colorValue() {
      return this.color || 'var(--qb-sparkline-color, var(--qb-brand-violet, #7c6ee6))'
    },
    numericValues() {
      const out = []
      const source = Array.isArray(this.values) ? this.values : []
      for (let i = 0; i < source.length; i = i + 1) {
        const raw = source[i]
        const value = typeof raw === 'number' ? raw : Number(raw)
        if (raw !== null && raw !== undefined && raw !== '' && Number.isFinite(value)) {
          out.push(value)
        }
      }
      return out
    },
    numericCount() {
      return this.numericValues.length
    },
    plottedPoints() {
      const values = this.numericValues
      const count = values.length
      if (count === 0) {
        return []
      }
      const pad = Math.max(0, Number(this.padding) || 0)
      const innerW = Math.max(1, this.width - pad * 2)
      const innerH = Math.max(1, this.height - pad * 2)
      let min = values[0]
      let max = values[0]
      for (let i = 0; i < count; i = i + 1) {
        if (values[i] < min) { min = values[i] }
        if (values[i] > max) { max = values[i] }
      }
      const range = max - min
      const points = []
      for (let i = 0; i < count; i = i + 1) {
        let x
        if (count === 1) {
          x = this.width / 2
        } else {
          x = pad + (i / (count - 1)) * innerW
        }
        let y
        if (range === 0) {
          y = this.height / 2
        } else {
          y = pad + innerH - ((values[i] - min) / range) * innerH
        }
        if (x < 0) { x = 0 }
        if (x > this.width) { x = this.width }
        if (y < 0) { y = 0 }
        if (y > this.height) { y = this.height }
        points.push({ x: roundCoord(x), y: roundCoord(y) })
      }
      return points
    },
    polylinePoints() {
      const points = this.plottedPoints
      const parts = []
      for (let i = 0; i < points.length; i = i + 1) {
        parts.push(points[i].x + ',' + points[i].y)
      }
      return parts.join(' ')
    },
    lastPoint() {
      const points = this.plottedPoints
      if (!points.length) { return null }
      return points[points.length - 1]
    },
  },
}

function roundCoord(value) {
  return Math.round(value * 100) / 100
}
</script>

<style scoped>
.sparkline {
  display: inline-flex;
  align-items: center;
  width: 100%;
  max-width: 100%;
  min-width: 0;
  line-height: 0;
  overflow: hidden;
}
.sparkline-svg {
  display: block;
  width: 100%;
  max-width: 100%;
  overflow: hidden;
  color: var(--qb-sparkline-color, var(--qb-brand-violet, #7c6ee6));
}
</style>
