import { error } from '@sveltejs/kit'
import { dataStore } from '$lib/data'
import type { PageLoad } from './$types'

export const load = (({ params }) => {
	const person = dataStore.getPersonById(params.person)
	if (person === null) throw error(404, 'Not found')

	const videos = dataStore.getVideosForPerson(person)

	return { person, videos }
}) satisfies PageLoad
