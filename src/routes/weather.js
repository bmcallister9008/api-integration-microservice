import express from "express";
import { geocodeCityState, getCurrentWeather } from "../services/openMeteo.js";

const router = express.Router();

// 5-minute in-memory cache
const cache = new Map(); // key -> { exp, val }
const TTL_MS = 5 * 60 * 1000;

function getCache(key) {
  const hit = cache.get(key);
  if (!hit) return null;
  if (Date.now() > hit.exp) { cache.delete(key); return null; }
  return hit.val;
}
function setCache(key, val) {
  cache.set(key, { exp: Date.now() + TTL_MS, val });
}

router.get("/", async (req, res, next) => {
  try {
    const city = (req.query.city || "").toString().trim();
    const state = (req.query.state || "").toString().trim();

    if (!city || !state) {
      return res.status(400).json({
        error: { code: "BAD_REQUEST", message: "Provide ?city=...&state=..." }
      });
    }

    const key = `${city.toLowerCase()}|${state.toLowerCase()}`;
    const cached = getCache(key);
    if (cached) return res.json({ ...cached, cached: true });

    const loc = await geocodeCityState(city, state);
    const wx = await getCurrentWeather(loc.latitude, loc.longitude);

    const out = {
      location: {
        name: loc.name,
        region: loc.admin1,
        country: loc.country,
        lat: loc.latitude,
        lon: loc.longitude
      },
      current: wx
    };

    setCache(key, out);
    res.json({ ...out, cached: false });
  } catch (err) {
    next(err);
  }
});

export default router;
