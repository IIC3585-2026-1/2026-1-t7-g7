<script setup>
import { ref, watch } from "vue";

// Recibe la lista de criptos desde Astro (fetch estático en el server).
const props = defineProps({ coins: Array });

// Estado reactivo: qué criptos están seleccionadas. Empieza con la primera.
const selected = ref(props.coins.length ? [props.coins[0].id] : []);

// Cada vez que cambia la selección, avisamos al MUNDO con un CustomEvent.
// La isla de Svelte está escuchando este evento en window.
watch(
  selected,
  (ids) => {
    // En SSR no existe window; solo emitimos en el navegador.
    if (typeof window === "undefined") return;
    window.dispatchEvent(
      new CustomEvent("crypto-changed", { detail: { ids: [...ids] } })
    );
  },
  { immediate: true, deep: true }
);
</script>

<template>
  <section class="mb-8 rounded-xl border border-slate-800 bg-slate-900 p-5">
    <h2 class="mb-3 font-semibold">Filtros</h2>
    <p class="mb-3 text-sm text-slate-400">Elige una opción para ver:</p>

    <div class="flex flex-wrap gap-3">
      <label
        v-for="coin in coins"
        :key="coin.id"
        class="flex cursor-pointer items-center gap-2 rounded-lg border border-slate-700 px-3 py-2 text-sm hover:bg-slate-800"
      >
        <input type="checkbox" :value="coin.id" v-model="selected" />
        {{ coin.name }}
      </label>
    </div>
  </section>
</template>
