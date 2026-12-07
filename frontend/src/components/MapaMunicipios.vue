<script setup>
// Mapa de Baja California con sus 7 municipios. Se toca uno para elegirlo.
// Tijuana, Rosarito y Tecate son chicos en el mapa: sus nombres van afuera con una línea.
import { ref } from "vue";
import { contornos, punto } from "../mapaBC";
import { municipios } from "../municipios";

defineProps({
  // id del municipio marcado
  selected: { type: String, default: null },
});
const emit = defineEmits(["choose"]);
const hover = ref(null);

// Dónde va el nombre de cada uno (en el plano del mapa) y si lleva línea hasta su cabecera
const etiquetas = {
  tijuana: { x: -16, y: 8, anchor: "end", linea: true },
  rosarito: { x: -16, y: 52, anchor: "end", linea: true },
  tecate: { x: 66, y: -14, anchor: "middle", linea: true },
  mexicali: { x: 150, y: 70, anchor: "middle" },
  ensenada: { x: 108, y: 150, anchor: "middle" },
  "san-felipe": { x: 200, y: 214, anchor: "middle" },
  "san-quintin": { x: 200, y: 340, anchor: "middle" },
};
const lugares = municipios.map((m) => {
  const [cx, cy] = punto(m.centro);
  return { ...m, cx, cy, label: etiquetas[m.id], d: contornos[m.id] };
});

function onKey(event, id) {
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    emit("choose", id);
  }
}
</script>

<template>
  <svg class="mapa-bc" viewBox="-112 -36 520 500" role="group" aria-label="Mapa de Baja California. Toca tu municipio">
    <g
      v-for="m in lugares"
      :key="m.id"
      :class="['mapa-muni', { on: m.id === selected, hover: m.id === hover }]"
      role="button"
      tabindex="0"
      :aria-label="m.nombre"
      :aria-pressed="m.id === selected"
      @click="emit('choose', m.id)"
      @keydown="onKey($event, m.id)"
      @pointerenter="hover = m.id"
      @pointerleave="hover = null"
      @focus="hover = m.id"
      @blur="hover = null"
    >
      <path class="mapa-shape" :d="m.d" />
      <line v-if="m.label.linea" class="mapa-line" :x1="m.cx" :y1="m.cy" :x2="m.label.x + (m.label.anchor === 'end' ? 4 : 0)" :y2="m.label.y - 6" />
      <circle class="mapa-pin" :cx="m.cx" :cy="m.cy" r="4.5" />
    </g>
    <!-- Los nombres van en una capa aparte, después de todos los municipios,
         para que ningún contorno vecino los tape (pasaba con Ensenada y San Quintín) -->
    <g class="mapa-nombres" aria-hidden="true">
      <text
        v-for="m in lugares"
        :key="m.id"
        :class="['mapa-label', { on: m.id === selected, hover: m.id === hover }]"
        :x="m.label.x"
        :y="m.label.y"
        :text-anchor="m.label.anchor"
        @click="emit('choose', m.id)"
        @pointerenter="hover = m.id"
        @pointerleave="hover = null"
      >{{ m.nombre }}</text>
    </g>
  </svg>
</template>

<style scoped>
.mapa-bc {
  display: block;
  width: 100%;
  height: auto;
  overflow: visible;
}
.mapa-muni {
  cursor: pointer;
  outline: none;
}
.mapa-shape {
  fill: #e6f4ec;
  stroke: #003d24;
  stroke-width: 2.2;
  stroke-linejoin: round;
  transition: fill 0.15s;
}
.mapa-muni.hover .mapa-shape {
  fill: #ffd98f;
}
.mapa-muni.on .mapa-shape {
  fill: #00723f;
}
.mapa-muni:focus-visible .mapa-shape {
  stroke: #dd971a;
  stroke-width: 4;
}
.mapa-pin {
  fill: #ffffff;
  stroke: #003d24;
  stroke-width: 2.5;
}
.mapa-muni.on .mapa-pin {
  fill: #dd971a;
}
.mapa-line {
  stroke: #003d24;
  stroke-width: 1.8;
  stroke-dasharray: 3 3;
}
.mapa-label {
  font-family: var(--font-heading);
  font-weight: 800;
  font-size: 21px;
  fill: #003d24;
  paint-order: stroke;
  stroke: #ffffff;
  stroke-width: 5px;
  stroke-linejoin: round;
}
.mapa-label {
  cursor: pointer;
}
.mapa-label.hover,
.mapa-label.on {
  fill: #00723f;
  text-decoration: underline;
}
@media (max-width: 560px) {
  .mapa-label {
    font-size: 27px;
  }
}
</style>
