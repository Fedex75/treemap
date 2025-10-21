<script lang="ts">
	import type { Component, Snippet } from 'svelte';
	import * as Collapsible from '$lib/components/ui/collapsible/index.js';
	import * as Sidebar from '$lib/components/ui/sidebar/index.js';
	import ChevronRight from '@lucide/svelte/icons/chevron-right';
	import { page } from '$app/state';
	import SidebarGroupLabel from '../ui/sidebar/sidebar-group-label.svelte';

	let {
		title,
		Icon,
		isActive,
		items = [],
		collapsible = false
	}: {
		title?: string;
		Icon?: Component;
		isActive?: boolean;
		items?: {
			title: string;
			url: string;
			Icon: Component;
		}[];
		collapsible?: boolean;
	} = $props();
</script>

{#if collapsible}
	<Collapsible.Root open={isActive} class="group/collapsible">
		{#snippet child({ props })}
			<Sidebar.MenuItem {...props}>
				<Collapsible.Trigger>
					{#snippet child({ props })}
						<Sidebar.MenuButton {...props}>
							{#snippet tooltipContent()}
								{title}
							{/snippet}
							<Icon />
							<span>{title}</span>
							<ChevronRight
								class="ml-auto transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90"
							/>
						</Sidebar.MenuButton>
					{/snippet}
				</Collapsible.Trigger>
				<Collapsible.Content>
					{#if items.length > 0}
						<Sidebar.MenuSub>
							{#each items as subItem (subItem.title)}
								<Sidebar.MenuSubItem>
									<Sidebar.MenuSubButton isActive={page.url.pathname.startsWith(subItem.url)}>
										{#snippet child({ props })}
											<a href={subItem.url} {...props}>
												<subItem.Icon />
												<span>{subItem.title}</span>
											</a>
										{/snippet}
									</Sidebar.MenuSubButton>
								</Sidebar.MenuSubItem>
							{/each}
						</Sidebar.MenuSub>
					{/if}
				</Collapsible.Content>
			</Sidebar.MenuItem>
		{/snippet}
	</Collapsible.Root>
{:else}
	{#if title}
		<SidebarGroupLabel>{title}</SidebarGroupLabel>
	{/if}
	<Sidebar.Menu>
		{#each items as subItem (subItem.title)}
			<Sidebar.MenuSubItem>
				<Sidebar.MenuSubButton isActive={page.url.pathname.startsWith(subItem.url)}>
					{#snippet child({ props })}
						<a href={subItem.url} {...props}>
							<subItem.Icon />
							<span>{subItem.title}</span>
						</a>
					{/snippet}
				</Sidebar.MenuSubButton>
			</Sidebar.MenuSubItem>
		{/each}
	</Sidebar.Menu>
{/if}
