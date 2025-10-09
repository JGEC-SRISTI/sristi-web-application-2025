"use client";

import { Coordinates } from "@/types/OfflinePayment";
import { useEffect, useState } from "react";

function useGetLocation() {
	const [coords, setCoords] = useState<Coordinates>({ lat: 0, lng: 0 });
	const [error, setError] = useState<string | null>(null);
	const [location, setLocation] = useState<string | null>(null);

	useEffect(() => {
		if (!("geolocation" in navigator)) {
			setError("Geolocation not supported");
			return;
		}

		const watcher = navigator.geolocation.watchPosition(
			(pos) => {
				setCoords({
					lat: pos.coords.latitude,
					lng: pos.coords.longitude,
				});
			},
			(err) => setError(err.message),
			{ enableHighAccuracy: true }
		);

		return () => navigator.geolocation.clearWatch(watcher);
	}, []);

	useEffect(() => {
		if (!coords.lat || !coords.lng) return;

		const getLocationName = async () => {
			try {
				const res = await fetch(
					`https://maps.googleapis.com/maps/api/geocode/json?latlng=${coords.lat},${coords.lng}&key=${process.env.NEXT_PUBLIC_MAPS_API_KEY}`
				);
				const data = await res.json();
				const name = data.results?.[0]?.formatted_address || "Unknown location";
				setLocation(name);
			} catch (err) {
				console.error("Reverse geocode error:", err);
				setError("Failed to get location name");
			}
		};

		getLocationName();
	}, [coords]);

	return { coords, location, error };
}

export default useGetLocation;
