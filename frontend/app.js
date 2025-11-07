const API_BASE = "http://localhost:3000";

const $a = document.getElementById("a");
const $b = document.getElementById("b");
const $op = document.getElementById("op");
const $btn = document.getElementById("btn");
const $res = document.getElementById("resultado");
const $status = document.getElementById("status");

async function checkBackend() {
  try {
    const r = await fetch(`${API_BASE}/health`, { cache: "no-store" });
    if (r.ok) {
      const d = await r.json();
      $status.textContent = "Backend OK";
      $status.className = "badge ok";
    } else {
      throw new Error("bad status");
    }
  } catch {
    $status.textContent = "Backend caído";
    $status.className = "badge err";
  }
}

function opSymbol(op) {
  return op === "sum" ? "+" : op === "sub" ? "−" : op === "mul" ? "×" : "÷";
}

async function calcular() {
  const a = $a.value.trim();
  const b = $b.value.trim();
  const op = $op.value;

  if (a === "" || b === "") {
    $res.textContent = "Completa A y B.";
    $res.className = "result err";
    return;
  }

  $res.textContent = "Calculando…";
  $res.className = "result";

  try {
    const resp = await fetch(`${API_BASE}/api/calc`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ a, b, op })
    });
    const data = await resp.json();

    if (!resp.ok) {
      $res.textContent = `❌ ${data.error || "Error al calcular"}`;
      $res.className = "result err";
      return;
    }

    const sym = opSymbol(op);
    $res.innerHTML = `✅ <strong>Resultado: ${data.result}</strong><br><span class="muted">${a} ${sym} ${b}</span>`;
    $res.className = "result ok";
  } catch (e) {
    $res.textContent = "❌ No se pudo conectar con el backend. ¿Está iniciado?";
    $res.className = "result err";
  }
}

$btn.addEventListener("click", calcular);
[a, b].forEach(() => {}); // no-op para mantener orden
[$a, $b, $op].forEach(ctrl => ctrl.addEventListener("keydown", e => {
  if (e.key === "Enter") calcular();
}));

checkBackend();
