import { browser } from '$app/environment'
import { dataStore } from '$lib/data'
import { textToDate } from '$lib/text'
import { error } from '@sveltejs/kit'
import type { PageLoad } from './$types'

export const load = (({ url }) => {
	const dateCode: string | null = browser ? url.searchParams.get('date') : null
	if (dateCode === null) return {}
	const date = textToDate(dateCode)
	if (date === null) throw error(400, `Unable to parse date: "${dateCode}"`)
	const videos = dataStore.getVideosForDay(date)
	return { date, videos }
}) satisfies PageLoad
