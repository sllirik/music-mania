import type { TrackListItemResource } from "../dal/api"
import styles from './TracksList.module.css'



type Props = {
	track: TrackListItemResource
	trackId: string | null
	getSelectedTrackId: (currentTrackId: string) => void
}


export const TrackItem = ({track, trackId, getSelectedTrackId}: Props) => {
	return (
		<li 
			className={styles.track + (track.id === trackId ? ' ' + styles.selected : '')}
			key={track.id}
			onClick={() => getSelectedTrackId(track.id)}
		>
			<div className={styles.trackTitle}>{track.attributes.title}</div>
			<audio src={track.attributes.attachments[0].url} controls></audio>
		</li>
	)
}
