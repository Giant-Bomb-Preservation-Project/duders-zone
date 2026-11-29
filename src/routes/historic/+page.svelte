<script lang="ts">
	import { goto } from '$app/navigation'
	import { base } from '$app/paths'
	import VideoEmbed from '$lib/components/VideoEmbed.svelte'
	import VideoList from '$lib/components/VideoList.svelte'
	import { dateToText } from '$lib/text'
	import { daysInEachMonth, months } from '$lib/dates'
	import type { PageData } from './$types'
	import LoadingIndicator from '$lib/components/LoadingIndicator.svelte'

	interface Props {
		data: PageData
	}

	const { data }: Props = $props()

	let selectedMonth = $state(1)
	let selectedDay = $state(1)

	$effect(() => {
		if (!data.date) {
			goto(`${base}/historic/?date=${dateToText(new Date())}`, { replaceState: true })
		} else {
			selectedMonth = data.date.getMonth() + 1
			selectedDay = data.date.getDate()
		}
	})

	let daysInSelectedMonth = $derived(daysInEachMonth[selectedMonth - 1])

	$effect(() => {
		selectedDay = Math.min(selectedDay, daysInSelectedMonth)
	})

	function gotoDate(event: SubmitEvent & { currentTarget: EventTarget & HTMLFormElement }) {
		event.preventDefault()
		if (!event.currentTarget) {
			return
		}

		const month = event.currentTarget.month.value.padStart(2, '0')
		const day = event.currentTarget.day.value.padStart(2, '0')

		goto(`${base}/historic/?date=${month}${day}`)
	}
</script>

<svelte:head>
	<title>Historic Duders Zone</title>
</svelte:head>
<h1 class="sr-only">Historic</h1>

{#if !data.videos}
	<LoadingIndicator />
{:else}
	{#if data.videos.length}
		<section>
			<VideoEmbed video={data.videos[0]} linkToVideo />
		</section>
	{/if}
	<section class="container videos">
		<form onsubmit={gotoDate}>
			<select name="month" bind:value={selectedMonth}>
				{#each months as month, i}
					<option value={i + 1}>{month}</option>
				{/each}
			</select>
			<select name="day" bind:value={selectedDay}>
				{#each { length: daysInSelectedMonth } as _, i}
					<option value={i + 1}>{i + 1}</option>
				{/each}
			</select>
			<input type="submit" value="Go" />
		</form>

		{#if data.videos.length}
			<VideoList
				videos={data.videos.slice(0, 16)}
				currentVideo={data.videos[0] ?? undefined}
				title="This Day in Giant Bomb History"
			/>
		{:else}
			No videos found on {data.date.getMonth() + 1}/{data.date.getDate()}
		{/if}
	</section>
{/if}

<style>
	form {
		margin-bottom: var(--spacing);
	}

	.videos {
		margin-bottom: var(--spacing);
		margin-top: var(--spacing);
	}
</style>
