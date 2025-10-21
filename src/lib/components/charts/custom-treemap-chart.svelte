<script lang="ts" module>
	export type TreemapData = {
		name: string;
	} & (
		| {
				value: number;
				children?: undefined;
		  }
		| {
				value?: undefined;
				children: TreemapData[];
		  }
	);
</script>

<script lang="ts">
	import {
		Chart,
		Svg,
		Bounds,
		ChartClipPath,
		Treemap,
		Group,
		RectClipPath,
		Rect,
		Text,
		findAncestor
	} from 'layerchart';
	import { cubicOut } from 'svelte/easing';
	import { fade } from 'svelte/transition';
	import { hierarchy, type HierarchyNode, type HierarchyRectangularNode } from 'd3-hierarchy';
	import { format, sortFunc } from '@layerstack/utils';
	import type { ComponentProps } from 'svelte';
	import { scaleSequential, scaleOrdinal } from 'd3-scale';
	import * as chromatic from 'd3-scale-chromatic';
	import { hsl } from 'd3-color';
	import { isNodeVisible } from '$lib/utils/treemap';
	import { cls } from '@layerstack/tailwind';

	let { data }: { data: TreemapData } = $props();

	const complexDataHierarchy = hierarchy(data)
		.sum((d) => d.value ?? 0)
		.sort(sortFunc('value', 'desc'));

	let tile: ComponentProps<Treemap>['tile'] = $state('squarify');
	let selectedZoomable: HierarchyRectangularNode<any> | null = $state(null);

	const sequentialColor = scaleSequential([4, -1], chromatic.interpolateGnBu);
	// filter out hard to see yellow and green
	const ordinalColor = scaleOrdinal(
		chromatic.schemeSpectral[9].filter((c) => hsl(c).h < 60 || hsl(c).h > 90)
	);
	// const ordinalColor = scaleOrdinal(chromatic.schemeCategory10)

	function getNodeColor(node: HierarchyNode<any>, colorBy: string) {
		switch (colorBy) {
			case 'children':
				return node.children ? 'hsl(var(--color-primary-500))' : 'hsl(var(--color-primary-400))';
			case 'depth':
				return sequentialColor(node.depth).toString();
			case 'parent':
				const colorParent = findAncestor(node, (n) => n.depth === 1);
				return colorParent
					? hsl(ordinalColor(colorParent.data.name))
							.brighter(node.depth * 0.3)
							.toString()
					: '#ddd';
		}
		return '';
	}

	function getTitle(data: TreemapData) {
		let result = data.name;
		if (data.children && data.children.length > 0) {
			result += ` (${data.children.length})`;
		}
		return result;
	}

	const colorBy = 'children';

	$inspect(selectedZoomable);
</script>

<div class="h-[600px] w-full rounded border p-4">
	<Chart data={complexDataHierarchy.copy()}>
		<Svg>
			<Bounds
				domain={selectedZoomable}
				tweened={{ duration: 800, easing: cubicOut }}
				let:xScale
				let:yScale
			>
				<ChartClipPath>
					<Treemap let:nodes {tile} bind:selected={selectedZoomable}>
						{#each nodes as node}
							<Group
								x={xScale(node.x0)}
								y={yScale(node.y0)}
								onclick={() => (node.children ? (selectedZoomable = node) : null)}
							>
								{@const nodeWidth = xScale(node.x1) - xScale(node.x0)}
								{@const nodeHeight = yScale(node.y1) - yScale(node.y0)}
								<RectClipPath width={nodeWidth} height={nodeHeight}>
									{@const nodeColor = getNodeColor(node, colorBy)}
									{#if isNodeVisible(node, selectedZoomable)}
										<g transition:fade={{ duration: 600 }}>
											<Rect
												width={nodeWidth}
												height={nodeHeight}
												stroke={colorBy === 'children'
													? 'hsl(var(--color-primary-content))'
													: hsl(nodeColor).darker(1).toString()}
												stroke-opacity={colorBy === 'children' ? 0.2 : 1}
												fill={nodeColor}
												rx={5}
											/>
											<Text
												value={getTitle(node.data)}
												class={cls(
													'text-[10px] font-medium',
													colorBy === 'children' ? 'fill-primary-content' : 'fill-black'
												)}
												verticalAnchor="start"
												x={4}
												y={2}
											/>
											<Text
												value={format(node.value ?? 0, 'integer')}
												class={cls(
													'text-[8px] font-extralight',
													colorBy === 'children' ? 'fill-primary-content' : 'fill-black'
												)}
												verticalAnchor="start"
												x={4}
												y={16}
											/>
										</g>
									{/if}
								</RectClipPath>
							</Group>
						{/each}
					</Treemap>
				</ChartClipPath>
			</Bounds>
		</Svg>
	</Chart>
</div>
