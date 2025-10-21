<script lang="ts">
	import type { Snippet } from 'svelte';
	import { cn } from '$lib/utils';
	import type { ClassValue } from 'clsx';

	interface Props {
		children?: Snippet;
		class?: ClassValue;
	}

	const { children, class: className }: Props = $props();
</script>

<div class={cn(['toolbar block w-full border-t bg-secondary px-4 py-2 md:hidden', className])}>
	{@render children?.()}
</div>

<style>
	@media (display-mode: standalone) {
		.toolbar {
			padding-bottom: calc(0.3rem + env(safe-area-inset-bottom));
		}
	}
</style>
