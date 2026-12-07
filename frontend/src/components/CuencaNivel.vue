<script setup>
// Contador de visitas como una cuenca que se llena de agua.
// Cada persona que entra es una gota: el agua sube hasta la meta y al llegar se pone una meta nueva.
import { computed } from "vue";
import { metaPara } from "./cuencaMeta";

const props = defineProps({
  value: { type: Number, default: 0 },
  // Meta que manda el servidor. Sin ella se calcula como antes.
  goal: { type: Number, default: 0 },
  // true durante los días de festejo: la cuenca se ve llena
  full: { type: Boolean, default: false },
  // true mientras llega la cifra: el agua se queda abajo y las gotas siguen cayendo
  loading: { type: Boolean, default: false },
});

const meta = computed(() => props.goal || metaPara(props.value));
const share = computed(() => {
  if (props.loading) return 0.06;
  if (props.full) return 1;
  return Math.min(0.94, Math.max(0.06, props.value / meta.value));
});
// El vaso de la cuenca va de y = 30 (borde) a y = 104 (fondo)
const TOP = 30;
const BOTTOM = 104;
const level = computed(() => BOTTOM - (BOTTOM - TOP) * share.value);
const percent = computed(() => Math.round(share.value * 100));
</script>

<template>
  <svg
    class="cuenca-nivel"
    viewBox="0 0 200 120"
    role="img"
    :aria-label="loading ? 'Cuenca cargando' : full ? `La cuenca se llenó con la meta de ${meta.toLocaleString('es-MX')} personas` : `La cuenca va al ${percent} por ciento de la meta de ${meta.toLocaleString('es-MX')} personas`"
  >
    <defs>
      <clipPath id="cuenca-marco">
        <rect x="0" y="0" width="200" height="120" rx="16" />
      </clipPath>
      <clipPath id="cuenca-vaso">
        <path d="M24 30C34 30 40 44 50 62c10 18 22 42 50 42s40-24 50-42c10-18 16-32 26-32Z" />
      </clipPath>
    </defs>
    <g clip-path="url(#cuenca-marco)">
    <rect class="cn-sky" x="0" y="0" width="200" height="120" />
    <!-- Gotas que caen a la cuenca -->
    <g class="cn-rain" aria-hidden="true">
      <path class="cn-drop d1" d="M70 0c3 5 4 7 4 9a4 4 0 0 1-8 0c0-2 1-4 4-9Z" />
      <path class="cn-drop d2" d="M100 0c3 5 4 7 4 9a4 4 0 0 1-8 0c0-2 1-4 4-9Z" />
      <path class="cn-drop d3" d="M130 0c3 5 4 7 4 9a4 4 0 0 1-8 0c0-2 1-4 4-9Z" />
    </g>
    <!-- Cerros a los lados -->
    <path class="cn-hill" d="M0 116V40c8-8 16-14 24-10 10 4 16 18 26 32 12 18 22 42 50 42s38-24 50-42c10-14 16-28 26-32 8-4 16 2 24 10v76Z" />
    <!-- Fondo vacío y agua -->
    <path class="cn-empty" d="M24 30C34 30 40 44 50 62c10 18 22 42 50 42s40-24 50-42c10-18 16-32 26-32Z" />
    <g clip-path="url(#cuenca-vaso)">
      <rect class="cn-water" x="0" :y="level" width="200" :height="120 - level" />
      <g class="cn-wave-move" :style="{ transform: `translateY(${level - 6}px)` }">
        <path class="cn-wave" d="M-200 6c12-6 22-6 34 0s22 6 34 0 22-6 34 0 22 6 34 0 22-6 34 0 22 6 34 0 22-6 34 0 22 6 34 0 22-6 34 0 22 6 34 0 22-6 34 0 22 6 34 0V14h-408Z" />
      </g>
    </g>
    <!-- Meta: línea punteada en el borde -->
    <path class="cn-goal" d="M30 30h140" />
    <path class="cn-rim" d="M24 30C34 30 40 44 50 62c10 18 22 42 50 42s40-24 50-42c10-18 16-32 26-32" />
    </g>
    <rect class="cn-frame" x="1.5" y="1.5" width="197" height="117" rx="15" />
  </svg>
</template>

<style scoped>
.cuenca-nivel {
  display: block;
  width: 100%;
  max-width: 280px;
  height: auto;
  overflow: visible;
}
.cn-sky {
  fill: #d9effa;
}
.cn-frame {
  fill: none;
  stroke: var(--edge, #003d24);
  stroke-width: 3;
}
.cn-hill {
  fill: #4e8c3a;
  stroke: var(--edge, #003d24);
  stroke-width: 3;
  stroke-linejoin: round;
}
.cn-empty {
  fill: #f3e2c0;
}
.cn-water {
  fill: #1f8fd6;
  transition: y 1.4s cubic-bezier(0.2, 0.8, 0.2, 1), height 1.4s cubic-bezier(0.2, 0.8, 0.2, 1);
}
.cn-wave-move {
  transition: transform 1.4s cubic-bezier(0.2, 0.8, 0.2, 1);
}
.cn-wave {
  fill: #1f8fd6;
  animation: cn-wave 3s linear infinite;
}
.cn-rim {
  fill: none;
  stroke: var(--edge, #003d24);
  stroke-width: 3.5;
  stroke-linecap: round;
}
.cn-goal {
  stroke: var(--uabc-gold, #dd971a);
  stroke-width: 3;
  stroke-dasharray: 6 6;
  stroke-linecap: round;
}
.cn-drop {
  fill: #8fd0ff;
  stroke: var(--edge, #003d24);
  stroke-width: 2;
  opacity: 0;
  animation: cn-drop 2.4s ease-in infinite;
}
.d2 {
  animation-delay: 0.8s;
}
.d3 {
  animation-delay: 1.6s;
}
@keyframes cn-wave {
  to {
    transform: translateX(68px);
  }
}
@keyframes cn-drop {
  0% {
    opacity: 0;
    transform: translateY(-6px);
  }
  15% {
    opacity: 1;
  }
  70% {
    opacity: 1;
  }
  100% {
    opacity: 0;
    transform: translateY(62px);
  }
}
@media (prefers-reduced-motion: reduce) {
  .cn-wave,
  .cn-drop {
    animation: none;
  }
}
:global(.motion-off) .cn-wave,
:global(.motion-off) .cn-drop {
  animation: none;
}
</style>
