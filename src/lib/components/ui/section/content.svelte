<script lang="ts">
	import { cn } from '$lib/utils';
	import type { ClassValue } from 'clsx';
	import type { Snippet } from 'svelte';

	const { children, class: className }: { class?: ClassValue; children?: Snippet } = $props();
</script>

<div class={cn(['section-content min-h-0 flex-1 p-2 md:p-4', className])}>
	{@render children?.()}
</div>

<style>
	@media (display-mode: standalone) {
		.section-content:last-child {
			padding-bottom: calc(0.3rem + env(safe-area-inset-bottom));
		}
	}
</style>
