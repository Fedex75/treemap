<script lang="ts">
	import type { ComponentProps } from 'svelte';
	import { Button } from '../button';
	import ArrowUpDownIcon from '@lucide/svelte/icons/arrow-up-down';
	import ArrowUpIcon from '@lucide/svelte/icons/arrow-up';
	import ArrowDownIcon from '@lucide/svelte/icons/arrow-down';
	import type { SortDirection } from '@tanstack/table-core';

	type Props = { title: string; sortDirection: false | SortDirection } & ComponentProps<
		typeof Button
	>;

	const { title, sortDirection, ...restProps }: Props = $props();
</script>

<Button {...restProps} variant="ghost" class="group -ml-1 p-1 text-left">
	{title}
	{#if sortDirection === 'asc'}
		<ArrowUpIcon class="h-4" />
	{:else if sortDirection === 'desc'}
		<ArrowDownIcon class="h-4" />
	{:else}
		<ArrowUpDownIcon class="h-4 opacity-0 transition-opacity group-hover:opacity-100" />
	{/if}
</Button>
