<script setup>
// Carrusel de fotos de cómo empezó Cuenca Cimarrona en el aula.
// Pasa solo cada 5 segundos, se detiene al tocarlo o al pasar el puntero, y con
// "Pausar animaciones" o reducir movimiento solo cambia con los botones.
import { computed, onBeforeUnmount, onMounted, ref } from "vue";
import Icon from "./Icon.vue";
import { motionAllowed } from "../composables/useCanvasScene";

const props = defineProps({
  slides: { type: Array, required: true },
});

const index = ref(0);
const paused = ref(false);
const direction = ref("next");
let timer = 0;
let touchX = null;

const current = computed(() => props.slides[index.value]);

function go(to, dir) {
  direction.value = dir ?? (to > index.value ? "next" : "prev");
  index.value = (to + props.slides.length) % props.slides.length;
}
const next = () => go(index.value + 1, "next");
const prev = () => go(index.value - 1, "prev");

function stop() {
  clearInterval(timer);
  timer = 0;
}
function start() {
  stop();
  if (paused.value || !motionAllowed()) return;
  timer = setInterval(next, 5000);
}
function pause() {
  paused.value = true;
  stop();
}
function resume() {
  paused.value = false;
  start();
}
function togglePause() {
  paused.value ? resume() : pause();
}
// Al usar los botones se reinicia la cuenta para que no brinque enseguida
function manual(action) {
  action();
  if (!paused.value) start();
}

function onTouchStart(event) {
  touchX = event.touches[0].clientX;
}
function onTouchEnd(event) {
  if (touchX == null) return;
  const dx = event.changedTouches[0].clientX - touchX;
  touchX = null;
  if (Math.abs(dx) > 40) manual(dx < 0 ? next : prev);
}
function onKey(event) {
  if (event.key === "ArrowRight") manual(next);
  else if (event.key === "ArrowLeft") manual(prev);
}

onMounted(start);
onBeforeUnmount(stop);
</script>

<template>
  <div
    class="aula-carousel"
    role="region"
    aria-roledescription="carrusel"
    aria-label="Fotos de cómo empezó Cuenca Cimarrona"
    tabindex="0"
    @mouseenter="stop"
    @mouseleave="start"
    @focusin="stop"
    @focusout="start"
    @keydown="onKey"
    @touchstart.passive="onTouchStart"
    @touchend="onTouchEnd"
  >
    <div class="aula-frame">
      <span class="aula-tape tape-left" aria-hidden="true"></span>
      <span class="aula-tape tape-right" aria-hidden="true"></span>
      <div class="aula-stage">
        <Transition :name="`aula-${direction}`">
          <figure :key="index" class="aula-slide" aria-live="polite">
            <img
              :src="current.src"
              :alt="current.alt"
              width="1200"
              height="900"
              :loading="index === 0 ? 'eager' : 'lazy'"
              decoding="async"
            />
            <figcaption>{{ current.caption }}</figcaption>
          </figure>
        </Transition>
      </div>
      <img class="aula-mascot" src="/brand/cuenca/mascota-240.webp" alt="" width="120" height="120" aria-hidden="true" />
    </div>
    <div class="aula-controls">
      <button class="aula-arrow" type="button" aria-label="Foto anterior" @click="manual(prev)">
        <Icon name="chevronLeft" :size="24" />
      </button>
      <ol class="aula-dots" aria-label="Elegir foto">
        <li v-for="(slide, i) in slides" :key="slide.src">
          <button
            type="button"
            :class="{ on: i === index }"
            :aria-label="`Foto ${i + 1} de ${slides.length}`"
            :aria-current="i === index ? 'true' : undefined"
            @click="manual(() => go(i))"
          ></button>
        </li>
      </ol>
      <button class="aula-arrow" type="button" aria-label="Foto siguiente" @click="manual(next)">
        <Icon name="chevron" :size="24" />
      </button>
      <button class="aula-pause" type="button" :aria-pressed="paused" @click="togglePause">
        {{ paused ? "Seguir" : "Pausar" }}
      </button>
    </div>
  </div>
</template>

<style scoped>
.aula-carousel {
  position: relative;
  outline: none;
}
.aula-carousel:focus-visible .aula-frame {
  outline: 4px solid var(--uabc-gold);
  outline-offset: 4px;
}
/* Marco cimarrón: verde UABC con canto oscuro y esquinas ocre */
.aula-frame {
  position: relative;
  padding: 12px 12px 0;
  border: 4px solid var(--edge);
  border-radius: 26px;
  background: var(--uabc-green);
  box-shadow: 0 8px 0 var(--shadow);
  rotate: -1.2deg;
}
.aula-tape {
  position: absolute;
  z-index: 3;
  top: -14px;
  width: 92px;
  height: 28px;
  border: 3px solid var(--edge);
  border-radius: 6px;
  background: var(--uabc-gold);
}
.tape-left {
  left: 18px;
  rotate: -8deg;
}
.tape-right {
  right: 18px;
  rotate: 7deg;
}
.aula-stage {
  position: relative;
  overflow: hidden;
  aspect-ratio: 4 / 3;
  border: 3px solid var(--edge);
  border-radius: 16px;
  background: #002a19;
}
.aula-slide {
  position: absolute;
  inset: 0;
  margin: 0;
}
.aula-slide img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.aula-slide figcaption {
  position: absolute;
  left: 12px;
  bottom: 12px;
  max-width: calc(100% - 24px);
  padding: 6px 12px;
  border: 3px solid var(--edge);
  border-radius: 12px;
  background: #ffffff;
  color: #003d24;
  font-weight: 700;
  font-size: 16px;
  line-height: 1.25;
  box-shadow: 0 3px 0 var(--shadow);
}
.aula-mascot {
  position: relative;
  z-index: 2;
  display: block;
  width: 96px;
  height: auto;
  margin: -46px -18px -10px auto;
  pointer-events: none;
}
.aula-controls {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  margin-top: 18px;
}
.aula-arrow,
.aula-pause {
  display: grid;
  place-items: center;
  min-width: 44px;
  min-height: 44px;
  border: 3px solid var(--edge);
  border-radius: 999px;
  background: var(--surface);
  color: var(--title);
  font-weight: 700;
  box-shadow: 0 3px 0 var(--shadow);
  cursor: pointer;
}
.aula-pause {
  padding: 0 14px;
  font-size: 15px;
}
.aula-arrow:active,
.aula-pause:active {
  translate: 0 2px;
  box-shadow: 0 1px 0 var(--shadow);
}
@media (hover: hover) {
  .aula-arrow:hover,
  .aula-pause:hover {
    background: var(--green-tint);
  }
}
.aula-dots {
  display: flex;
  gap: 2px;
  margin: 0;
  padding: 0;
  list-style: none;
}
.aula-dots button {
  display: grid;
  place-items: center;
  width: 28px;
  height: 44px;
  padding: 0;
  border: 0;
  background: none;
  cursor: pointer;
}
.aula-dots button::before {
  content: "";
  width: 12px;
  height: 12px;
  border: 2.5px solid var(--edge);
  border-radius: 50%;
  background: var(--surface);
  transition: width 0.2s, background 0.2s;
}
.aula-dots button.on::before {
  width: 24px;
  border-radius: 999px;
  background: var(--uabc-gold);
}
/* Cambio de foto: entra de lado con un pequeño rebote */
.aula-next-enter-active,
.aula-prev-enter-active,
.aula-next-leave-active,
.aula-prev-leave-active {
  transition: transform 0.55s cubic-bezier(0.34, 1.3, 0.64, 1), opacity 0.4s ease;
}
.aula-next-enter-from {
  transform: translateX(100%) rotate(4deg);
}
.aula-next-leave-to {
  transform: translateX(-40%) scale(0.9);
  opacity: 0;
}
.aula-prev-enter-from {
  transform: translateX(-100%) rotate(-4deg);
}
.aula-prev-leave-to {
  transform: translateX(40%) scale(0.9);
  opacity: 0;
}
@media (prefers-reduced-motion: reduce) {
  .aula-next-enter-active,
  .aula-prev-enter-active,
  .aula-next-leave-active,
  .aula-prev-leave-active {
    transition: opacity 0.2s;
  }
  .aula-next-enter-from,
  .aula-prev-enter-from,
  .aula-next-leave-to,
  .aula-prev-leave-to {
    transform: none;
    opacity: 0;
  }
}
@media (max-width: 560px) {
  .aula-frame {
    padding: 8px 8px 0;
    rotate: 0deg;
  }
  .aula-slide figcaption {
    left: 8px;
    bottom: 8px;
    font-size: 14px;
  }
  .aula-mascot {
    width: 72px;
    margin: -34px -8px -6px auto;
  }
  .aula-tape {
    width: 70px;
    height: 22px;
  }
  .aula-controls {
    gap: 6px;
  }
  .aula-dots button {
    width: 22px;
  }
  .aula-dots button.on::before {
    width: 18px;
  }
  .aula-pause {
    padding: 0 10px;
  }
}
</style>
