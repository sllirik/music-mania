import { TrackItem } from "./TrackItem";
import { useTracks } from "../bll/useTracks";
import styles from './TracksList.module.css'

type Props = {
	trackId: string | null
	getSelectedTrackId: (id: string | null) => void
}



export const TracksList = ({trackId, getSelectedTrackId}: Props) => {
	const { tracks } = useTracks();

	// Если треков нет
	if(tracks === null) {
		console.log("Если появились проблемы, проверьте запрос треков на https://musicfun.it-incubator.app/api");
		return <span>Загрузка...</span>
		
	}

	if(tracks.length === 0) {
		console.log("В этом API нет треков");
		return <span>Нет треков</span>
	}

  return (
	<ul className={styles.tracks}>
		{ tracks.map(track =>  
			<TrackItem 
				key={track.id} 
				track={track}
				trackId={trackId}
				getSelectedTrackId={getSelectedTrackId}
			/>) 
		}
	</ul>
  )
}
