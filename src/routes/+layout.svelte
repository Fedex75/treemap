<script lang="ts">
	import type { Snippet } from 'svelte';
	import { ModeWatcher } from 'mode-watcher';
	import { Toaster } from '$lib/components/ui/sonner';
	import '../app.css';

	let { children }: { children: Snippet } = $props();
</script>

<div class="app">
	<ModeWatcher />

	<Toaster position="bottom-center" richColors />

	{@render children()}
</div>

<style>
	.app {
		height: 100%;
		width: 100%;
	}
</style>
