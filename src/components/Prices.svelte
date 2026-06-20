<script>
  import { onMount } from "svelte";

  // Svelte 5 runes
  let ids = $state([]); // qué criptos mostrar (las manda Vue)
  let prices = $state({}); // { bitcoin: 65000, ... }
  let updatedAt = $state("");

  async function fetchPrices() {
    if (ids.length === 0) {
      prices = {};
      return;
    }
    try {
      const res = await fetch(
        `https://api.coingecko.com/api/v3/simple/price?ids=${ids.join(",")}&vs_currencies=usd`
      );
      const data = await res.json();
      prices = Object.fromEntries(
        Object.entries(data).map(([id, v]) => [id, v.usd])
      );
      updatedAt = new Date().toLocaleTimeString();
    } catch {
      // ignoramos errores puntuales de red
    }
  }

  onMount(() => {
    const onChange = (e) => {
      ids = e.detail.ids;
      fetchPrices();
    };
    window.addEventListener("crypto-changed", onChange);

    const timer = setInterval(fetchPrices, 5000);

    return () => {
      window.removeEventListener("crypto-changed", onChange);
      clearInterval(timer);
    };
  });
</script>

<section class="rounded-xl border border-slate-800 bg-slate-900 p-5">
  <h2 class="mb-3 font-semibold" > Precios en vivo</h2>

  {#if ids.length === 0}
    <p class="text-sm text-slate-400">Selecciona al menos una opción </p>
  {:else}
    <ul class="space-y-2">
      {#each ids as id}
        <li class="flex items-center justify-between rounded-lg bg-slate-800 px-4 py-2">
          <span class="font-mono">{id}</span>
          <span class="font-mono text-emerald-400">
            {prices[id] != null ? `$${prices[id].toLocaleString()}` : "…"}
          </span>
        </li>
      {/each}
    </ul>
  {/if}
</section>
