<script setup>
// Invita a descargar "Alerta Tijuana", la app oficial de Protección Civil de Tijuana.
// Los enlaces salen de los códigos QR del cartel oficial (diciembre de 2026).
// En computadora se ven los QR para pasarla al celular. En celular, solo los botones.
import QrCode from "./QrCode.vue";
import { storeIcons } from "../storeIcons";

const stores = [
  {
    id: "android",
    store: "Google Play",
    device: "Android",
    href: "https://play.google.com/store/apps/details?id=mx.tijuana.alertacivil",
    icon: storeIcons.android,
  },
  {
    id: "ios",
    store: "App Store",
    device: "iPhone",
    href: "https://apps.apple.com/mx/app/alerta-tijuana/id6765486579",
    icon: storeIcons.ios,
  },
];
</script>
<template>
  <section class="band band-app" aria-labelledby="titulo-app">
    <div class="wrap app-row">
      <div class="app-phone" aria-hidden="true">
        <div class="app-phone-screen">
          <span class="app-phone-bar"></span>
          <svg class="app-phone-alert" viewBox="0 0 64 58">
            <path
              d="M27.7 4.6a5 5 0 0 1 8.6 0l25 43.4a5 5 0 0 1-4.3 7.5H7a5 5 0 0 1-4.3-7.5Z"
            />
            <rect x="29" y="18" width="6" height="20" rx="3" />
            <circle cx="32" cy="45" r="3.6" />
          </svg>
          <span class="app-phone-line"></span>
          <span class="app-phone-line is-short"></span>
          <span class="app-phone-call">911</span>
        </div>
      </div>

      <div class="app-text">
        <p class="app-label">App oficial de Protección Civil Tijuana</p>
        <h2 id="titulo-app">Descarga Alerta Tijuana</h2>
        <p class="app-lead">
          Recibe en tu celular los avisos, alertas y recomendaciones oficiales
          para anticiparte a las lluvias y a otros riesgos
        </p>
        <div class="app-stores">
          <a
            v-for="item in stores"
            :key="item.id"
            class="app-store"
            :href="item.href"
            target="_blank"
            rel="noopener noreferrer"
            :aria-label="`Descargar Alerta Tijuana en ${item.store} (${item.device})`"
            ><svg viewBox="0 0 24 24" aria-hidden="true" v-html="item.icon" /><span
              ><small>Descárgala en</small><strong>{{ item.store }}</strong></span
            ></a
          >
        </div>
        <p class="app-motto">Infórmate, prepárate y actúa</p>
      </div>

      <ul class="app-qrs" aria-label="Códigos QR para descargarla desde el celular">
        <li v-for="item in stores" :key="item.id">
          <QrCode
            :text="item.href"
            :size="128"
            :label="`Código QR de Alerta Tijuana para ${item.device}`"
          />
          <span>{{ item.device }}</span>
        </li>
      </ul>
    </div>
  </section>
</template>
