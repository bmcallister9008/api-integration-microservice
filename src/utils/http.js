export async function fetchJson(url, { timeoutMs = 6000 } = {}) {
  const controller = new AbortController();
  const t = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const res = await fetch(url, {
      signal: controller.signal,
      headers: {
        "User-Agent": "api-integration-microservice/1.0",
        "Accept": "application/json",
        "Referer": "http://localhost"
      }
    });

    const text = await res.text();

    let data;
    try { data = text ? JSON.parse(text) : null; }
    catch { data = { raw: text }; }

    if (!res.ok) {
      const err = new Error(`Upstream HTTP ${res.status}`);
      err.status = res.status;
      err.upstream = data;
      throw err;
    }
    return data;
  } finally {
    clearTimeout(t);
  }
}
