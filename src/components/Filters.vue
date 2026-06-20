<script setup>
import { ref, watch } from "vue";

const props = defineProps({ coins: Array });

const selected = ref(props.coins.length ? [props.coins[0].id] : []);

watch(
  selected,
  (ids) => {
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
