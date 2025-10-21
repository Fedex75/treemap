<script lang="ts">
	import * as Section from '$lib/components/ui/section';
	import * as Card from '$lib/components/ui/card/index.js';
	import { ScrollArea } from '$lib/components/ui/scroll-area';
	import CustomTreemapChart from '$lib/components/charts/custom-treemap-chart.svelte';
</script>

<CustomTreemapChart
	data={{
		name: 'Countries',
		children: [
			{ name: 'Argentina', value: 500 },
			{ name: 'Brazil', value: 400 },
			{ name: 'Uruguay', value: 300 },
			{ name: 'Paraguay', value: 200 }
		]
	}}
/>
