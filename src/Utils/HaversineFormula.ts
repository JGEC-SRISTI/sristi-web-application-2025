export const getDistance_in_KM = (
	loc1: { lat: number; lng: number },
	loc2: { lat: number; lng: number }
) => {
	const earthRadius = 6371;
	const diff_lat = toRad(loc2.lat - loc1.lat);
	const diff_lng = toRad(loc2.lng - loc1.lng);
};

const toRad = (n: number) => {
	return (n * Math.PI) / 180;
};
