<script lang="ts">
	import { mode } from 'mode-watcher';

	const {
		class: CSSClass = '',
		overrideMode,
		iso = false,
		logo = false
	}: { class?: string; overrideMode?: 'light' | 'dark'; iso?: boolean; logo?: boolean } = $props();

	let lightFileName = $derived(
		`/${iso ? 'isotipo' : logo ? 'logotipo' : 'imagotipo'}_positivo.svg`
	);

	let darkFileName = $derived(`/${iso ? 'isotipo' : logo ? 'logotipo' : 'imagotipo'}_negativo.svg`);
</script>

<img class={['only-on-light', CSSClass]} alt="Y36" src={lightFileName} />
<img class={['only-on-dark', CSSClass]} alt="Y36" src={darkFileName} />

<style>
	.only-on-dark {
		display: none;
	}

	@media (prefers-color-scheme: dark) {
		.only-on-dark {
			display: block;
		}

		.only-on-light {
			display: none;
		}
	}
</style>
