import { useState } from "react";

export function useTrackSelection() {
	const [trackId, setTrackId] = useState<string | null>(null);	// id выбранного трека

	return {
		trackId,
		setTrackId
	}
}
