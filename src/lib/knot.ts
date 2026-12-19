const { sin, cos, hypot, PI } = Math;
const radius = 53;
const segments = 224;
const ribs = 36;

// Project a trefoil and its tangent. Only the visible half of each circular
// cross-section is needed to draw a solid, engraved surface.
function section(t: number, tilt: number) {
  const x = sin(t) + 2 * sin(2 * t);
  const y = 2 * cos(2 * t) - cos(t);
  const z = 1.16 * sin(3 * t);
  const dx = cos(t) + 4 * cos(2 * t);
  const dy = sin(t) - 4 * sin(2 * t);
  const dz = 3.48 * cos(3 * t);
  const cy = y * cos(tilt) - z * sin(tilt);
  const depth = y * sin(tilt) + z * cos(tilt);
  const vy = dy * cos(tilt) - dz * sin(tilt);
  const vz = dy * sin(tilt) + dz * cos(tilt);
  const length = hypot(dx, vy);
  const ux = dx / length;
  const uy = vy / length;
  const pitch = vz / hypot(length, vz);
  const points = [];
  for (let i = 0; i <= ribs; i++) {
    const a = (PI * i) / ribs;
    points.push({
      x: 63 * x + radius * (uy * cos(a) - ux * pitch * sin(a)),
      y: 63 * cy + radius * (-ux * cos(a) - uy * pitch * sin(a)),
    });
  }
  return { depth, points };
}

export function drawKnot(canvas: HTMLCanvasElement, angle: number, tilt: number) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  ctx.resetTransform();
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.scale(canvas.width / 600, canvas.height / 540);
  ctx.translate(295, 246);
  ctx.rotate(angle);
  const rings = Array.from({ length: segments }, (_, i) =>
    section((2 * PI * i) / segments, tilt),
  );
  const strips = rings.map((ring, i) => ({
    ...ring,
    next: rings[(i + 1) % segments].points,
  }));

  // Paint back to front so that the strand passes over and under itself.
  for (const { points, next, depth } of strips.sort((a, b) => a.depth - b.depth)) {
    const left = points[0];
    const right = points[ribs];
    const shade = ctx.createLinearGradient(left.x, left.y, right.x, right.y);
    const highlight = 0.5 + (right.y - left.y) / 420;
    const light = Math.min(255, Math.round(227 + depth * 36));
    shade.addColorStop(0, "#181818");
    shade.addColorStop(highlight * 0.4, "#aaa9a5");
    shade.addColorStop(highlight, `rgb(${light},${light},${light - 4})`);
    shade.addColorStop(0.85 + highlight * 0.1, "#888881");
    shade.addColorStop(1, "#131313");

    ctx.beginPath();
    points.forEach(({ x, y }) => ctx.lineTo(x, y));
    for (let j = ribs; j >= 0; j--) ctx.lineTo(next[j].x, next[j].y);
    ctx.closePath();
    ctx.fillStyle = shade;
    ctx.fill();
    ctx.strokeStyle = "#141412";
    ctx.lineWidth = 1.05;
    ctx.stroke();

    ctx.beginPath();
    for (let j = 1; j < ribs; j++) {
      ctx.moveTo(points[j].x, points[j].y);
      ctx.lineTo(next[j].x, next[j].y);
    }
    ctx.strokeStyle = "rgba(15,15,13,.72)";
    ctx.lineWidth = 0.8;
    ctx.stroke();
  }
}
