const express = require("express");
const cors = require("cors");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Health
app.get("/health", (req, res) => {
  res.json({ ok: true, service: "calculadora-openshift", time: new Date().toISOString() });
});

// API
app.post("/api/calc", (req, res) => {
  const { a, b, op } = req.body || {};
  const A = Number(a);
  const B = Number(b);

  if (Number.isNaN(A) || Number.isNaN(B))
    return res.status(400).json({ error: "Parámetros inválidos: a y b deben ser números." });

  if (!["sum", "sub", "mul", "div"].includes(op))
    return res.status(400).json({ error: "Operación inválida. Use: sum | sub | mul | div." });

  if (op === "div" && B === 0)
    return res.status(400).json({ error: "No se puede dividir entre cero." });

  let result;
  switch (op) {
    case "sum": result = A + B; break;
    case "sub": result = A - B; break;
    case "mul": result = A * B; break;
    case "div": result = A / B; break;
  }
  res.json({ a: A, b: B, op, result });
});

// FRONTEND estático (sirve todo desde /public)
const publicPath = path.join(__dirname, "public");
app.use(express.static(publicPath));

// Fallback al index.html (por si recargas rutas del frontend)
app.get("*", (_, res) => {
  res.sendFile(path.join(publicPath, "index.html"));
});

app.listen(PORT, () => {
  console.log(`✅ App escuchando en 0.0.0.0:${PORT}`);
});
