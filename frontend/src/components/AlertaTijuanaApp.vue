<script setup>
// Invita a descargar "Alerta Tijuana", la app oficial de Protección Civil de Tijuana.
// Los enlaces salen de los códigos QR del cartel oficial (diciembre de 2026).
// En computadora se ven los QR para pasarla al celular. En celular, solo los botones.
import QrCode from "./QrCode.vue";

const stores = [
  {
    id: "android",
    store: "Google Play",
    device: "Android",
    href: "https://play.google.com/store/apps/details?id=mx.tijuana.alertacivil",
    icon: '<path d="M5 3.5v17a1 1 0 0 0 1.5.86l14-8.5a1 1 0 0 0 0-1.72l-14-8.5A1 1 0 0 0 5 3.5Z"/>',
  },
  {
    id: "ios",
    store: "App Store",
    device: "iPhone",
    href: "https://apps.apple.com/mx/app/alerta-tijuana/id6765486579",
    icon: '<path d="M16.4 12.6c0-2.3 1.9-3.4 2-3.5a4.3 4.3 0 0 0-3.4-1.8c-1.4-.2-2.8.8-3.5.8s-1.9-.8-3-.8A4.5 4.5 0 0 0 4.7 9.6c-1.6 2.8-.4 6.9 1.2 9.1.8 1.1 1.7 2.3 2.8 2.3s1.6-.7 3-.7 1.8.7 3 .7 2-1.1 2.8-2.2a9.6 9.6 0 0 0 1.3-2.6 3.9 3.9 0 0 1-2.4-3.6Z"/><path d="M14.2 5.3A3.9 3.9 0 0 0 15.1 2a4 4 0 0 0-2.6 1.4 3.7 3.7 0 0 0-.9 3.2 3.3 3.3 0 0 0 2.6-1.3Z"/>',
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
