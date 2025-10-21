<script lang="ts">
	import { cn, isElementFullyVisible } from '$lib/utils';
	import type { Snippet } from 'svelte';

	let {
		children,
		alwaysVisible = false,
		element = $bindable()
	}: { children?: Snippet; alwaysVisible?: boolean; element?: HTMLElement } = $props();
</script>

<h1
	bind:this={element}
	class={cn(['text-3xl font-bold tracking-tight sm:block', !alwaysVisible && 'hidden'])}
>
	{@render children?.()}
</h1>
