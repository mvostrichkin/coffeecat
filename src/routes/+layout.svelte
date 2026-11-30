<script lang="ts">
	import './layout.css';
	import favicon from '#lib/assets/favicon.svg';
	import type { LayoutProps } from './$types';
  import Sidebar from '#lib/components/Sidebar.svelte';

	let { children, data }: LayoutProps = $props();

  let lastUpdatedUTC = $derived(data.lastUpdatedUTC);
  
  const lastUpdatedLocal = $derived(lastUpdatedUTC
    ? new Intl.DateTimeFormat('ru-RU', {
        timeZone: 'Europe/Moscow',
        dateStyle: 'short',
        timeStyle: 'short'
      }).format(lastUpdatedUTC)
    : 'Неизвестно');
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<div class="app min-h-screen flex flex-col">
  <div class="flex justify-end items-center px-8 py-4 gap-4 bg-violet-300">
    <span>Последнее обновление: { lastUpdatedLocal }</span>
    <a href="/api/update" class="bg-violet-800 text-white px-4 py-2 rounded-full">Обновить</a>
  </div>
  <div class="body-wrapper flex-1 flex flex-col md:flex-row">
    <Sidebar />
    <div class="content-wrapper md:max-h-screen overflow-y-auto flex-1 h-2000 p-4 pb-8 md:p-8">
      {@render children()}
    </div>
  </div>
</div>

<style>
	.app {
    background-color: var(--color-canvas);
  }

  .content-wrapper {
    border-color: var(--color-border);
  }
</style>
