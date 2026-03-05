import { useTrackDetail } from "../bll/useTrackDetail";
import styles from './TrackDetail.module.css';


type Props = {
	selectedTrackId: string | null
}



export const TrackDetail = ({selectedTrackId}: Props) => {
	const { trackDetails } = useTrackDetail(selectedTrackId)


  return (
	<div className={styles.trackDetail}>
		<div>Трек</div>
			{!trackDetails && !selectedTrackId && "Трек не выбран"}
			{!trackDetails && selectedTrackId && "Загрузка информации..."}
			{trackDetails && selectedTrackId && trackDetails.id !== selectedTrackId && "Загрузка информации..."}
			{trackDetails &&  <>
									<h3>{trackDetails.attributes.title}</h3>
									<div>Текст песни:</div>
									<p>{trackDetails.attributes.lyrics ?? 'Нет текста песни'}</p> 
								</>
					

			}
	</div>
  )
}
