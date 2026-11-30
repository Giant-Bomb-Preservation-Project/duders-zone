import { dataStore } from '$lib/data'
import type { PageLoad } from './$types'

export const load = (() => {
	return { videos: dataStore.getVideos() }
}) satisfies PageLoad
