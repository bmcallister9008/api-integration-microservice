import express from "express";
import weatherRoute from "./routes/weather.js";
import path from "path";
import { fileURLToPath } from "url";

const app = express();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.get("/health", (req, res) => res.json({ ok: true }));

app.use("/weather", weatherRoute);
app.use(express.static(path.join(__dirname, "..", "public")));


// Centralized error handler
app.use((err, req, res, next) => {
  const status = Number(err.status) || 500;

  const code =
    status === 404 ? "NOT_FOUND" :
    status === 400 ? "BAD_REQUEST" :
    status === 502 ? "BAD_GATEWAY" :
    status === 504 ? "GATEWAY_TIMEOUT" :
    "INTERNAL_ERROR";

  res.status(status).json({
    error: {
      code,
      message: err.message || "Unexpected error",
      upstream: err.upstream ?? undefined
    }
  });
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Listening on http://localhost:${port}`));
