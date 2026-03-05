// Общая информация трека
export type TrackListItemResource = {
	id: string
	attributes: TrackListItemAttributes
}
type GetTrackListOutput = {
	data: Array<TrackListItemResource>
}
// Attributes трека
type TrackListItemAttributes = {
	title: string
	attachments: Array<TrackAttachment>
}
// Attachment трека
type TrackAttachment = {
	url: string
}

export const getTracks = () => {
	const promise: Promise<GetTrackListOutput> = fetch('https://musicfun.it-incubator.app/api/1.0/playlists/tracks', {
		headers: {
			"api-key": "360c744e-04ce-4cfa-9afe-6354974c5407"
		}
	})
	.then(res => res.json())
	return promise
}




// Получение деталей трека
type GetTrackDetailsOutput = {
	data: TrackDetailsResource
}
export type TrackDetailsResource = {
	id: string
	attributes: TrackDetailsAttributes
}
type TrackDetailsAttributes = {
	title: string
	lyrics: string | null
}

export const getTrackDetail = (selectedTrackId: string) => {
	const promise: Promise<GetTrackDetailsOutput> = 				
		fetch('https://musicfun.it-incubator.app/api/1.0/playlists/tracks/' + selectedTrackId, {
			headers: {
				"api-key":"360c744e-04ce-4cfa-9afe-6354974c5407"
			}
		})
		.then(res => res.json())

	return promise
}