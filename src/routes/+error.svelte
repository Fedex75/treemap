<script lang="ts">
	import { page } from '$app/state';
</script>

<div class="wrapper">
	<div class="code">{page.status}</div>
	<div class="line"></div>
	<div class="message">{page.error?.message}</div>
</div>

<style>
	.wrapper {
		height: 100%;
		width: 100%;
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 20px;
		color: #777;
	}

	.line {
		height: 50px;
		width: 1px;
		background-color: #777;
	}

	.code {
		font-size: 2.5rem;
	}

	.message {
		font-size: 1.5rem;
	}
</style>
