<script lang="ts">
	import * as Sidebar from '$lib/components/ui/sidebar/';
	import { type ComponentProps } from 'svelte';
	import NavGroup from './nav-group.svelte';
	import Graph from '@lucide/svelte/icons/chart-no-axes-column';
	import * as DropdownMenu from '$lib/components/ui/dropdown-menu/';
	import Logo from '../logo.svelte';
	import { ScrollArea } from '../ui/scroll-area';
	import { route } from '$lib/__generated__/routes';

	let {
		ref = $bindable(null),
		collapsible = 'offcanvas',
		...restProps
	}: ComponentProps<typeof Sidebar.Root> = $props();

	const headerPages = [
		{
			title: 'Treemap',
			url: route('/app/treemap'),
			Icon: Graph
		}
	];
</script>

<Sidebar.Root bind:ref {collapsible} {...restProps}>
	<Sidebar.Header>
		<Sidebar.Menu>
			<Sidebar.MenuItem>
				<DropdownMenu.Root>
					<DropdownMenu.Trigger>
						{#snippet child({ props })}
							<Sidebar.MenuButton
								{...props}
								size="lg"
								class="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
							>
								<Logo iso class="h-8" />

								<span class="truncate">
									<Logo logo class="h-6" />
								</span>
							</Sidebar.MenuButton>
						{/snippet}
					</DropdownMenu.Trigger>
				</DropdownMenu.Root>
			</Sidebar.MenuItem>
		</Sidebar.Menu>
	</Sidebar.Header>
	<Sidebar.Content>
		<ScrollArea class="h-full">
			<div class="flex h-full flex-col">
				{#if headerPages.length > 0}
					<Sidebar.Group>
						<NavGroup items={headerPages} />
					</Sidebar.Group>
				{/if}
			</div>
		</ScrollArea>
	</Sidebar.Content>
</Sidebar.Root>
