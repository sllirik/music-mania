import { useEffect, useState } from "react";
import { getTrackDetail, type TrackDetailsResource } from "../dal/api";

export function useTrackDetail(selectedTrackId: string | null) {
	const [trackDetails, setTrackDetails] = useState< TrackDetailsResource | null>(null);   // Выбранный трек

	// Запрашиваем детальную информацию о треке
	useEffect(()=> {
		if(!selectedTrackId) {
			setTrackDetails(null);
			return;
		}

		getTrackDetail(selectedTrackId)
			.then(data => setTrackDetails(data.data));
	}, [selectedTrackId])

	return {
		trackDetails
	}
}