<script lang="ts">
	import type { Snippet } from 'svelte';
	import * as Sidebar from '$lib/components/ui/sidebar';
	import { Separator } from '$lib/components/ui/separator';
	import * as Breadcrumb from '$lib/components/ui/breadcrumb/';
	import { cn } from '$lib/utils';
	import Button from '../button/button.svelte';

	interface Props {
		links: { title: string; url?: string }[];
		subtitle?: string;
		children?: Snippet;
		hidden?: boolean;
		button?: Snippet;
	}

	const { links, children, subtitle, hidden = false, button }: Props = $props();
</script>

<header
	class={cn([
		'topbar mb-4 flex shrink-0 items-center gap-2 px-4 pt-2 transition-[width,height] ease-linear group-has-[[data-collapsible=icon]]/sidebar-wrapper:h-12',
		hidden && 'hidden'
	])}
>
	<div class="flex flex-grow items-center gap-2">
		<Sidebar.Trigger class="-ml-1" />
		<Separator orientation="vertical" class="mr-2 h-4" />
		<div
			class="pointer-events-none absolute left-1/2 flex w-full -translate-x-1/2 transform justify-center md:static md:translate-x-0 md:justify-start"
		>
			<div class="flex flex-col items-center">
				<div class="pointer-events-auto">
					<Breadcrumb.Root>
						<Breadcrumb.List>
							{#each links.slice(0, -1) as item}
								<Breadcrumb.Item class="hidden md:block">
									<Breadcrumb.Link href={item.url}>{item.title}</Breadcrumb.Link>
								</Breadcrumb.Item>
								<Breadcrumb.Separator class="hidden md:block" />
							{/each}

							{#if links.length > 0}
								<Breadcrumb.Item>
									<Breadcrumb.Page class="text-lg md:text-sm"
										>{links[links.length - 1].title}</Breadcrumb.Page
									>
								</Breadcrumb.Item>
							{/if}
						</Breadcrumb.List>
					</Breadcrumb.Root>
				</div>
				{#if subtitle}
					<div class="mt-[-0.4rem] uppercase text-muted-foreground md:hidden">
						{subtitle}
					</div>
				{/if}
			</div>
		</div>

		<div class="flex-grow"></div>

		<div class="sm:hidden">
			{@render button?.()}
		</div>
	</div>
	{@render children?.()}
</header>

<svelte:head>
	<title>Y36{links.length > 0 ? ' | ' + links[links.length - 1].title : ''}</title>
</svelte:head>
