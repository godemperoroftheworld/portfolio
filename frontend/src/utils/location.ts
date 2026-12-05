export interface AposLocation {
  lat: number;
  lng: number;
  zoom?: number;
}

export function getLocation(raw?: string | null): AposLocation | null {
  if (!raw) return null;

  try {
    const value = JSON.parse(raw);
    return Number.isFinite(value?.lat) && Number.isFinite(value?.lng)
      ? { lat: value.lat, lng: value.lng, zoom: value.zoom }
      : null;
  } catch {
    return null;
  }
}
