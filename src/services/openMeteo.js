import { fetchJson } from "../utils/http.js";


export async function geocodeCityState(city, state) {
  const q = encodeURIComponent(`${city}, ${state}, USA`);
  const url = `https://nominatim.openstreetmap.org/search?q=${q}&format=json&limit=1`;

  const data = await fetchJson(url, { timeoutMs: 8000 });

  const r = data?.[0];
  if (!r) {
    const err = new Error("Location not found");
    err.status = 404;
    err.upstream = data;
    throw err;
  }

  return {
    name: city,
    admin1: state,
    country: "USA",
    latitude: Number(r.lat),
    longitude: Number(r.lon)
  };
}



export async function getCurrentWeather(lat, lon) {
  const url =
    `https://api.open-meteo.com/v1/forecast?latitude=${encodeURIComponent(lat)}` +
    `&longitude=${encodeURIComponent(lon)}&current=temperature_2m,wind_speed_10m&timezone=auto`;

  const data = await fetchJson(url);
  const cur = data?.current;

  if (!cur) {
    const err = new Error("Weather data unavailable");
    err.status = 502;
    err.upstream = data;
    throw err;
  }

  return {
    temperatureC: cur.temperature_2m,
    windKph: cur.wind_speed_10m,
    observedAt: cur.time
  };
}
