<script lang="ts">
  import type { Music } from '#lib/content';
  import { withBase } from '#lib/paths';
  export let data: { music: Music | null };
  $: m = data.music;
</script>

{#if !m}
  <p>Not found.</p>
{:else}
  <article class="space-y-6">
    <header>
      <div class="text-6xl mb-4">{m.foreign ? '📼' : '🎹'}</div>
      <h1 class="text-3xl font-bold break-words">{m.title}</h1>
      <p class="text-gray-600">{m.album}{m.track ? ` · #${m.track}` : ''}</p>
    </header>

    {#if m.foreign}
      <p class="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm">
        📼 Modul jiného autora ze sbírky (soubor {m.filename}). Autorství a kredity bývají uvedeny v názvech vzorků níže.
      </p>
    {/if}

    <dl class="grid grid-cols-2 sm:grid-cols-4 gap-4 rounded-2xl border p-5 text-sm">
      <div><dt class="text-gray-500">Délka</dt><dd class="font-medium tabular-nums">{m.duration}</dd></div>
      <div><dt class="text-gray-500">Kanály</dt><dd class="font-medium">{m.channels}</dd></div>
      <div><dt class="text-gray-500">Datum</dt><dd class="font-medium tabular-nums">{m.date}</dd></div>
      <div><dt class="text-gray-500">Tracker</dt><dd class="font-medium">{m.tracker}</dd></div>
    </dl>

    {#if m.file}
      <a href={withBase(m.file)} download class="inline-block rounded-full border px-4 py-2 hover:bg-gray-50">⬇ Stáhnout {m.file.split('/').pop()}</a>
    {/if}

    {#if m.Component}
      <div class="prose max-w-none"><svelte:component this={m.Component} /></div>
    {/if}

    {#if m.message}
      <section>
        <h2 class="text-lg font-semibold mb-2">Zpráva v modulu</h2>
        <pre class="whitespace-pre-wrap rounded-2xl bg-gray-50 border p-4 text-sm">{m.message}</pre>
      </section>
    {/if}

    {#if m.samples?.length}
      <section>
        <h2 class="text-lg font-semibold mb-2">Samply</h2>
        <ul class="flex flex-wrap gap-2 text-sm">
          {#each m.samples as s}<li class="rounded-full bg-gray-100 px-3 py-1 font-mono">{s}</li>{/each}
        </ul>
      </section>
    {/if}
  </article>
{/if}
