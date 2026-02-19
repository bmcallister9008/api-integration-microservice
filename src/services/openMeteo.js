import { fetchJson } from "../utils/http.js";

export async function geocodeCityState(city, state) {
  const q = encodeURIComponent(`${city}, ${state}`);
  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${q}&count=1&language=en&format=json`;
  const data = await fetchJson(url);

  const r = data?.results?.[0];
  if (!r) {
    const err = new Error("Location not found");
    err.status = 404;
    throw err;
  }

  return {
    name: r.name,
    admin1: r.admin1,
    country: r.country,
    latitude: r.latitude,
    longitude: r.longitude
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
