// Real OpenStreetMap embeds (no API key needed). The OSM export embed renders
// live map tiles centred on the given coordinates with a marker.

export interface BBox {
  minLat: number;
  maxLat: number;
  minLng: number;
  maxLng: number;
}

export function bboxAround(lat: number, lng: number, dLat = 0.007, dLng = 0.01): BBox {
  return { minLat: lat - dLat, maxLat: lat + dLat, minLng: lng - dLng, maxLng: lng + dLng };
}

/** BBox covering all given points, with padding. */
export function bboxCovering(
  points: { lat: number; lng: number }[],
  padLat = 0.01,
  padLng = 0.012
): BBox {
  const lats = points.map((p) => p.lat);
  const lngs = points.map((p) => p.lng);
  return {
    minLat: Math.min(...lats) - padLat,
    maxLat: Math.max(...lats) + padLat,
    minLng: Math.min(...lngs) - padLng,
    maxLng: Math.max(...lngs) + padLng,
  };
}

export function osmEmbedUrl(bbox: BBox, marker?: { lat: number; lng: number }): string {
  const b = `${bbox.minLng.toFixed(4)},${bbox.minLat.toFixed(4)},${bbox.maxLng.toFixed(4)},${bbox.maxLat.toFixed(4)}`;
  const m = marker ? `&marker=${marker.lat},${marker.lng}` : "";
  return `https://www.openstreetmap.org/export/embed.html?bbox=${b}&layer=mapnik${m}`;
}

/** Project a lat/lng onto the embed as CSS left/top percentages (0–100). */
export function projectToPercent(
  lat: number,
  lng: number,
  bbox: BBox
): { left: number; top: number } {
  const left = ((lng - bbox.minLng) / (bbox.maxLng - bbox.minLng)) * 100;
  const top = ((bbox.maxLat - lat) / (bbox.maxLat - bbox.minLat)) * 100;
  return { left, top };
}
