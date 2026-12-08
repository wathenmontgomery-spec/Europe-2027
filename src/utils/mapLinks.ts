export function getAppleMapsUrl(name: string, lat: number, lng: number): string {
  const q = encodeURIComponent(name);
  return `https://maps.apple.com/?q=${q}&ll=${lat},${lng}`;
}

export function getGoogleMapsUrl(
  name: string,
  address: string,
  lat: number,
  lng: number
): string {
  const query = encodeURIComponent(`${name}, ${address}`);
  return `https://www.google.com/maps/search/?api=1&query=${query}&center=${lat},${lng}`;
}
