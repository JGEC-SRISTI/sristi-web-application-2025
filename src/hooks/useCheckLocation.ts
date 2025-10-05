"use client";

import { Coordinates } from "@/types/OfflinePayment";
import React, { useEffect, useState } from "react";

import haversine from "haversine-distance";

const fixedLocJGEC = { lat: 26.55, lng: 88.7 };
const myLOC = { lat: 22.87, lng: 88.64 };

function useCheckLocation() {
	const [coords, setCoords] = useState<Coordinates>({
		lat: 0,
		lng: 0,
	});
	const [distance, setDistance] = useState<number | null>(null);
	const [error, setError] = useState<string | null>(null);

	useEffect(() => {
		if (!("geolocation" in navigator)) {
			setError("Geolocation not supported");
			return;
		}

		const watcher = navigator.geolocation.watchPosition(
			(pos) => {
				const userCoords = {
					lat: pos.coords.latitude,
					lng: pos.coords.longitude,
				};
				setCoords(userCoords);
				setDistance(haversine(myLOC, userCoords));
			},
			(err) => setError(err.message),
			{ enableHighAccuracy: true }
		);

		return () => navigator.geolocation.clearWatch(watcher);
	}, [myLOC]);

	return { coords, distance, error };
}

export default useCheckLocation;
