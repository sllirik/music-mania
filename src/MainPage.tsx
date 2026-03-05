import { TrackDetail } from "./ui/TrackDetail"
import { TracksList } from "./ui/TracksList"
import { useTrackSelection } from "./bll/useTrackSelection";





export const MainPage = () => {
	const {trackId, setTrackId} = useTrackSelection();

	// Получить id кликнутого трека
	const handleTrackSelect = (id: string | null): void => {
		setTrackId(id)
	}


  return (
	<>
		<h1>MusicMania</h1>
		<div style={{display: "flex", alignItems: "flex-start", gap: "30px"}}>
			<TracksList 
				trackId={trackId} 
				getSelectedTrackId={handleTrackSelect}
			/>
			<TrackDetail 
				selectedTrackId={trackId}
			/>
		</div>
	</>
  )
}
