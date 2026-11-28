<script lang="ts">
  import type { Music } from '#lib/content';
  import { withBase } from '#lib/paths';
  export let data: { items: Omit<Music, 'Component'>[] };
  $: items = data.items;
  $: albums = [...new Set(items.map((m) => m.album ?? ''))];
</script>

<h1 class="text-2xl font-bold mb-2">Hudba</h1>
<p class="text-gray-600 mb-6">
  Tracker moduly složené Kubowem v Impulse Tracker 2.14 (2000–2003). Soubory <code>.it</code> lze přehrát např. v
  <a class="underline" href="https://openmpt.org/" target="_blank" rel="noopener">OpenMPT</a>
  nebo <a class="underline" href="https://vlc.org/" target="_blank" rel="noopener">VLC</a>.
</p>

{#each albums as album}
  {@const tracks = items.filter((m) => (m.album ?? '') === album)}
  <section class="mb-10">
    <h2 class="text-xl font-semibold mb-1">{tracks[0]?.foreign ? '📼' : '🎹'} {album}</h2>
    <p class="text-sm text-gray-500 mb-3">
      {tracks.length} skladeb{tracks[0]?.foreign ? ' · moduly jiných autorů, ze sbírky (autoři uvedeni ve vzorcích)' : ''}
    </p>
    <div class="overflow-x-auto rounded-2xl border">
      <table class="w-full text-sm">
        <thead class="bg-gray-50 text-left text-gray-600">
          <tr>
            <th class="px-3 py-2">#</th>
            <th class="px-3 py-2">Název</th>
            <th class="px-3 py-2">Délka</th>
            <th class="px-3 py-2 hidden sm:table-cell">Kanály</th>
            <th class="px-3 py-2 hidden sm:table-cell">Datum</th>
            <th class="px-3 py-2"></th>
          </tr>
        </thead>
        <tbody>
          {#each tracks as m}
            <tr class="border-t hover:bg-gray-50">
              <td class="px-3 py-2 text-gray-500">{m.track}</td>
              <td class="px-3 py-2"><a class="font-medium hover:underline" href={withBase(`/music/${m.slug}`)}>{m.title}</a></td>
              <td class="px-3 py-2 tabular-nums">{m.duration}</td>
              <td class="px-3 py-2 hidden sm:table-cell">{m.channels}</td>
              <td class="px-3 py-2 hidden sm:table-cell tabular-nums">{m.date}</td>
              <td class="px-3 py-2 text-right">{#if m.file}<a class="underline" href={withBase(m.file)} download>.it</a>{/if}</td>
            </tr>
          {/each}
        </tbody>
      </table>
    </div>
  </section>
{/each}
