<script lang="ts">
	import type { Snippet } from 'svelte';

	const { href, children }: { href: string; children: Snippet } = $props();
</script>

<a
	{href}
	class="underline decoration-blue-500 decoration-2 underline-offset-4 transition-all hover:text-blue-500"
>
	{@render children?.()}
</a>
