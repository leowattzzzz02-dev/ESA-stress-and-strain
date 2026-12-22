// Tab Switching
document.querySelectorAll(".tab-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
    document.querySelectorAll(".tab-content").forEach((c) => c.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById(btn.dataset.tab).classList.add("active");
  });
});

const degToRad = (d) => (d * Math.PI) / 180;
const radToDeg = (r) => (r * 180) / Math.PI;
const fmt = (n, unit = "") => `${Number(n).toFixed(2)}${unit ? " " + unit : ""}`;

// ================= 1. 2D STRESS ANALYSIS =================
const sxInput = document.getElementById("sx");
const syInput = document.getElementById("sy");
const txyInput = document.getElementById("txy");
const thetaInput = document.getElementById("theta");
const thetaSlider = document.getElementById("theta-slider");

function updateStress() {
  const sx = parseFloat(sxInput.value) || 0;
  const sy = parseFloat(syInput.value) || 0;
  const txy = parseFloat(txyInput.value) || 0;
  const thetaDeg = parseFloat(thetaInput.value) || 0;

  document.getElementById("theta-display").textContent = `${thetaDeg}°`;
  document.getElementById("elem-angle-label").textContent = `${thetaDeg}°`;

  const savg = (sx + sy) / 2;
  const diff = (sx - sy) / 2;
  const R = Math.sqrt(diff * diff + txy * txy);

  const s1 = savg + R;
  const s2 = savg - R;
  const tp1 = radToDeg(0.5 * Math.atan2(2 * txy, sx - sy));
  const ts = tp1 - 45;

  const twoTheta = degToRad(2 * thetaDeg);
  const sxp = savg + diff * Math.cos(twoTheta) + txy * Math.sin(twoTheta);
  const syp = savg - diff * Math.cos(twoTheta) - txy * Math.sin(twoTheta);
  const txyp = -diff * Math.sin(twoTheta) + txy * Math.cos(twoTheta);

  document.getElementById("res-savg").textContent = fmt(savg, "MPa");
  document.getElementById("res-s1").textContent = fmt(s1, "MPa");
  document.getElementById("res-s2").textContent = fmt(s2, "MPa");
  document.getElementById("res-tp1").textContent = fmt(tp1, "°");
  document.getElementById("res-tmax").textContent = fmt(R, "MPa");
  document.getElementById("res-ts").textContent = fmt(ts, "°");
  document.getElementById("res-sxp").textContent = fmt(sxp, "MPa");
  document.getElementById("res-syp").textContent = fmt(syp, "MPa");
  document.getElementById("res-txyp").textContent = fmt(txyp, "MPa");

  drawMohrCircle({ sx, sy, txy, savg, R, s1, s2, sxp, syp, txyp, thetaDeg });
  drawStressElement({ sxp, syp, txyp, thetaDeg });
}

function drawMohrCircle({ sx, sy, txy, savg, R, s1, s2, sxp, syp, txyp, thetaDeg }) {
  const svg = document.getElementById("mohr-svg");
  const W = 460, H = 360;
  const maxAbsStress = Math.max(Math.abs(s1), Math.abs(s2), R, 10);
  const scale = 125 / maxAbsStress;

  // Center of plot shifted so 0 is visible when possible
  const midSigma = savg;
  const cxPlot = W / 2 - midSigma * scale * 0.35;
  const cyPlot = H / 2;

  const toX = (sig) => cxPlot + sig * scale;
  const toY = (tau) => cyPlot + tau * scale; // +tau downward -> 2*theta CCW

  const cX = toX(savg);
  const rPx = Math.max(R * scale, 2);

  const x0 = toX(sx), y0 = toY(txy);
  const y0Opp = toX(sy), y0OppY = toY(-txy);

  const xp = toX(sxp), yp = toY(txyp);
  const ypOpp = toX(syp), ypOppY = toY(-txyp);

  svg.innerHTML = `
    <!-- Axes -->
    <line x1="20" y1="${cyPlot}" x2="${W - 20}" y2="${cyPlot}" stroke="#64748b" stroke-width="1.5" />
    <line x1="${cxPlot}" y1="20" x2="${cxPlot}" y2="${H - 20}" stroke="#64748b" stroke-width="1.5" />
    <text x="${W - 55}" y="${cyPlot - 8}" font-size="12" font-weight="bold" fill="#334155">&sigma; (MPa)</text>
    <text x="${cxPlot + 8}" y="32" font-size="12" font-weight="bold" fill="#334155">-&tau; (MPa)</text>
    <text x="${cxPlot + 8}" y="${H - 12}" font-size="12" font-weight="bold" fill="#334155">+&tau; (MPa)</text>

    <!-- Mohr's Circle -->
    <circle cx="${cX}" cy="${cyPlot}" r="${rPx}" fill="rgba(43, 123, 186, 0.08)" stroke="#2b7bba" stroke-width="2.5" />

    <!-- Reference Diameter X-Y -->
    <line x1="${x0}" y1="${y0}" x2="${y0Opp}" y2="${y0OppY}" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="5,4" />
    <circle cx="${x0}" cy="${y0}" r="4.5" fill="#475569" />
    <text x="${x0 + 7}" y="${y0 - 6}" font-size="11" fill="#334155">X(${sx.toFixed(1)}, ${txy.toFixed(1)})</text>

    <!-- Rotated Diameter X'-Y' -->
    <line x1="${xp}" y1="${yp}" x2="${ypOpp}" y2="${ypOppY}" stroke="#d9534f" stroke-width="2.2" />
    <circle cx="${xp}" cy="${yp}" r="5.5" fill="#d9534f" />
    <text x="${xp + 8}" y="${yp + 14}" font-size="11" font-weight="bold" fill="#b91c1c">X'(${sxp.toFixed(1)}, ${txyp.toFixed(1)})</text>

    <!-- Center & Principal Points -->
    <circle cx="${cX}" cy="${cyPlot}" r="4" fill="#1b4965" />
    <text x="${cX - 18}" y="${cyPlot - 8}" font-size="11" fill="#1b4965">C(${savg.toFixed(1)})</text>

    <circle cx="${toX(s1)}" cy="${cyPlot}" r="4.5" fill="#0f766e" />
    <text x="${toX(s1) + 6}" y="${cyPlot - 8}" font-size="11" font-weight="bold" fill="#0f766e">&sigma;1=${s1.toFixed(1)}</text>

    <circle cx="${toX(s2)}" cy="${cyPlot}" r="4.5" fill="#0f766e" />
    <text x="${toX(s2) - 52}" y="${cyPlot - 8}" font-size="11" font-weight="bold" fill="#0f766e">&sigma;2=${s2.toFixed(1)}</text>

    <text x="16" y="22" font-size="11" fill="#475569">2&theta; = ${(2 * thetaDeg).toFixed(1)}° CCW</text>
  `;
}

function drawArrow(x1, y1, x2, y2, color) {
  const angle = Math.atan2(y2 - y1, x2 - x1);
  const head = 8;
  const p1x = x2 - head * Math.cos(angle - Math.PI / 6);
  const p1y = y2 - head * Math.sin(angle - Math.PI / 6);
  const p2x = x2 - head * Math.cos(angle + Math.PI / 6);
  const p2y = y2 - head * Math.sin(angle + Math.PI / 6);
  return `
    <line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="2.2" />
    <polygon points="${x2},${y2} ${p1x},${p1y} ${p2x},${p2y}" fill="${color}" />
  `;
}

function drawStressElement({ sxp, syp, txyp, thetaDeg }) {
  const svg = document.getElementById("element-svg");
  const cx = 230, cy = 150, half = 48;

  // Normal arrow helper (outward if >= 0, inward if < 0)
  const normXRight = sxp >= 0
    ? drawArrow(cx + half, cy, cx + half + 42, cy, "#1b4965")
    : drawArrow(cx + half + 42, cy, cx + half, cy, "#1b4965");
  const normXLeft = sxp >= 0
    ? drawArrow(cx - half, cy, cx - half - 42, cy, "#1b4965")
    : drawArrow(cx - half - 42, cy, cx - half, cy, "#1b4965");

  const normYTop = syp >= 0
    ? drawArrow(cx, cy - half, cx, cy - half - 42, "#2b7bba")
    : drawArrow(cx, cy - half - 42, cx, cy - half, "#2b7bba");
  const normYBot = syp >= 0
    ? drawArrow(cx, cy + half, cx, cy + half + 42, "#2b7bba")
    : drawArrow(cx, cy + half + 42, cx, cy + half, "#2b7bba");

  // Shear arrows (+txyp: upward on +x face, downward on -x face, rightward on +y face, leftward on -y face)
  const sOff = half + 8;
  const shearArrows = Math.abs(txyp) < 0.01 ? "" : (txyp > 0
    ? drawArrow(cx + sOff, cy + 28, cx + sOff, cy - 28, "#d9534f") +
      drawArrow(cx - sOff, cy - 28, cx - sOff, cy + 28, "#d9534f") +
      drawArrow(cx - 28, cy - sOff, cx + 28, cy - sOff, "#d9534f") +
      drawArrow(cx + 28, cy + sOff, cx - 28, cy + sOff, "#d9534f")
    : drawArrow(cx + sOff, cy - 28, cx + sOff, cy + 28, "#d9534f") +
      drawArrow(cx - sOff, cy + 28, cx - sOff, cy - 28, "#d9534f") +
      drawArrow(cx + 28, cy - sOff, cx - 28, cy - sOff, "#d9534f") +
      drawArrow(cx - 28, cy + sOff, cx + 28, cy + sOff, "#d9534f"));

  svg.innerHTML = `
    <!-- Reference horizontal axis -->
    <line x1="${cx - 120}" y1="${cy}" x2="${cx + 120}" y2="${cy}" stroke="#cbd5e1" stroke-dasharray="4,4" />
    <text x="${cx + 124}" y="${cy + 4}" font-size="11" fill="#64748b">x</text>

    <!-- Rotated Group (SVG rotate is CW, so use -thetaDeg for CCW) -->
    <g transform="rotate(${-thetaDeg}, ${cx}, ${cy})">
      <rect x="${cx - half}" y="${cy - half}" width="${half * 2}" height="${half * 2}"
            fill="rgba(27, 73, 101, 0.1)" stroke="#1b4965" stroke-width="2" />
      ${normXRight}
      ${normXLeft}
      ${normYTop}
      ${normYBot}
      ${shearArrows}
      <text x="${cx + half + 46}" y="${cy + 4}" font-size="11" font-weight="bold" fill="#1b4965">&sigma;x'=${sxp.toFixed(1)}</text>
      <text x="${cx - 26}" y="${cy - half - 46}" font-size="11" font-weight="bold" fill="#2b7bba">&sigma;y'=${syp.toFixed(1)}</text>
      <text x="${cx + sOff + 6}" y="${cy - 24}" font-size="11" font-weight="bold" fill="#d9534f">&tau;x'y'=${txyp.toFixed(1)}</text>
    </g>
    <text x="14" y="22" font-size="11" fill="#475569">Element rotated &theta; = ${thetaDeg}° CCW (Units: MPa)</text>
  `;
}

// Sync numeric angle input & slider
thetaInput.addEventListener("input", () => {
  thetaSlider.value = thetaInput.value;
  updateStress();
});
thetaSlider.addEventListener("input", () => {
  thetaInput.value = thetaSlider.value;
  updateStress();
});
[sxInput, syInput, txyInput].forEach((el) => el.addEventListener("input", updateStress));

document.getElementById("preset-stress-1").addEventListener("click", () => {
  sxInput.value = 80; syInput.value = -40; txyInput.value = 30;
  thetaInput.value = 30; thetaSlider.value = 30;
  updateStress();
});
document.getElementById("preset-stress-2").addEventListener("click", () => {
  sxInput.value = 0; syInput.value = 0; txyInput.value = 50;
  thetaInput.value = 45; thetaSlider.value = 45;
  updateStress();
});

// ================= 2. STRAIN ROSETTE ANALYSIS =================
const rosType = document.getElementById("rosette-type");
const eaInput = document.getElementById("ea");
const ebInput = document.getElementById("eb");
const ecInput = document.getElementById("ec");
const eInput = document.getElementById("youngs");
const nuInput = document.getElementById("poisson");

function updateRosette() {
  const type = rosType.value;
  const ea = parseFloat(eaInput.value) || 0; // microstrain
  const eb = parseFloat(ebInput.value) || 0;
  const ec = parseFloat(ecInput.value) || 0;
  const E_GPa = parseFloat(eInput.value) || 200;
  const nu = parseFloat(nuInput.value) || 0.3;

  let ex, ey, gxy;
  if (type === "rectangular") {
    ex = ea;
    ey = ec;
    gxy = 2 * eb - (ea + ec);
  } else {
    ex = ea;
    ey = (2 * (eb + ec) - ea) / 3;
    gxy = (2 / Math.sqrt(3)) * (eb - ec);
  }

  const eAvg = (ex + ey) / 2;
  const eRad = Math.sqrt(Math.pow((ex - ey) / 2, 2) + Math.pow(gxy / 2, 2));
  const e1 = eAvg + eRad;
  const e2 = eAvg - eRad;
  const ep1 = radToDeg(0.5 * Math.atan2(gxy, ex - ey));

  // Convert microstrain (1e-6) and GPa (1e3 MPa) -> MPa: (E_GPa * 1e-3) * microstrain
  const factor = (E_GPa * 1e-3) / (1 - nu * nu);
  const s1 = factor * (e1 + nu * e2);
  const s2 = factor * (e2 + nu * e1);
  const tmax = (s1 - s2) / 2;

  document.getElementById("res-ex").textContent = fmt(ex, "με");
  document.getElementById("res-ey").textContent = fmt(ey, "με");
  document.getElementById("res-gxy").textContent = fmt(gxy, "με");
  document.getElementById("res-e1").textContent = fmt(e1, "με");
  document.getElementById("res-e2").textContent = fmt(e2, "με");
  document.getElementById("res-ep1").textContent = fmt(ep1, "°");
  document.getElementById("res-rs1").textContent = fmt(s1, "MPa");
  document.getElementById("res-rs2").textContent = fmt(s2, "MPa");
  document.getElementById("res-rtmax").textContent = fmt(tmax, "MPa");
}

[rosType, eaInput, ebInput, ecInput, eInput, nuInput].forEach((el) =>
  el.addEventListener("input", updateRosette)
);

document.getElementById("preset-ros-rect").addEventListener("click", () => {
  rosType.value = "rectangular";
  eaInput.value = 400; ebInput.value = 200; ecInput.value = -100;
  eInput.value = 200; nuInput.value = 0.3;
  updateRosette();
});
document.getElementById("preset-ros-delta").addEventListener("click", () => {
  rosType.value = "delta";
  eaInput.value = 300; ebInput.value = 150; ecInput.value = -150;
  eInput.value = 70; nuInput.value = 0.33;
  updateRosette();
});

// Initialize on load
updateStress();
updateRosette();