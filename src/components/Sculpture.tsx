"use client";

import { useEffect, useRef } from "react";
import { Rotate3D } from "lucide-react";

const tau = Math.PI * 2;
const { sin, cos, hypot } = Math;

// Build a tube along a trefoil. Each ring lies in the plane normal to the curve.
function createKnot() {
  const points = [];
  for (let i = 0; i < 540; i++) {
    const t = (i * tau) / 540;
    const x = sin(t) + 2 * sin(2 * t);
    const y = cos(t) - 2 * cos(2 * t);
    const z = -1.15 * sin(3 * t);
    const dx = cos(t) + 4 * cos(2 * t);
    const dy = -sin(t) + 4 * sin(2 * t);
    const dz = -3.45 * cos(3 * t);
    const d = hypot(dx, dy);
    const length = hypot(d, dz);
    for (let j = 0; j < 100; j++) {
      const u = (j * tau) / 100 + t;
      const a = cos(u) / d;
      const b = sin(u) / length;
      const nx = -dy * a - (dx * dz * b) / d;
      const ny = dx * a - (dy * dz * b) / d;
      const nz = d * b;
      points.push({ x: x + nx * 0.82, y: y + ny * 0.82, z: z + nz * 0.82, nx, ny, nz });
    }
  }
  return points;
}

export function Sculpture() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const points = createKnot();
    let yaw = -0.23,
      pitch = 0.27;
    let startX = 0,
      startY = 0;
    let frame = 0;

    function render() {
      if (!ctx) return;
      const w = canvas.width,
        h = canvas.height;
      const scale = Math.min(w / 8.2, h / 7.9);
      ctx.clearRect(0, 0, w, h);
      const cy = cos(yaw),
        sy = sin(yaw),
        cp = cos(pitch),
        sp = sin(pitch);
      const dark = document.documentElement.classList.contains("dark");
      const buckets: number[][] = Array.from({ length: 32 }, () => []);
      for (const p of points) {
        const x = p.x * cy + p.z * sy;
        const depth = p.z * cy - p.x * sy;
        const y = p.y * cp - depth * sp;
        const z = p.y * sp + depth * cp;
        const nz = (p.nz * cy - p.nx * sy) * cp + p.ny * sp;
        const light = (p.ny * cp - (p.nz * cy - p.nx * sy) * sp) * 0.18;
        const index = Math.max(
          0,
          Math.min(31, Math.floor(14 + 5 * z + 6 * nz + 15 * light)),
        );
        buckets[index].push(
          w / 2 + (x * 0.96 - y * 0.28) * scale,
          h / 2 + (x * 0.28 + y * 0.96 + 0.18) * scale,
        );
      }
      buckets.forEach((coords, i) => {
        const size = scale * (0.019 + 0.00069 * i);
        ctx.fillStyle =
          "hsla(228, 98%, " +
          (dark ? 50 + i : 70 - i * 1.28) +
          "%, " +
          (0.27 + i * 0.023) +
          ")";
        ctx.beginPath();
        for (let k = 0; k < coords.length; k += 2) {
          ctx.moveTo(coords[k] + size / 2, coords[k + 1]);
          ctx.arc(coords[k], coords[k + 1], size / 2, 0, tau);
        }
        ctx.fill();
      });
    }

    function schedule() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(render);
    }
    const resize = new ResizeObserver(() => {
      const density = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.round(canvas.clientWidth * density);
      canvas.height = Math.round(canvas.clientHeight * density);
      schedule();
    });
    resize.observe(canvas);
    const theme = new MutationObserver(schedule);
    theme.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    function start(e: PointerEvent) {
      canvas.setPointerCapture(e.pointerId);
      startX = e.clientX;
      startY = e.clientY;
    }
    function rotate(e: PointerEvent) {
      if (!canvas.hasPointerCapture(e.pointerId)) return;
      yaw += (e.clientX - startX) * 0.008;
      pitch -= (e.clientY - startY) * 0.008;
      startX = e.clientX;
      startY = e.clientY;
      schedule();
    }
    function keys(e: KeyboardEvent) {
      if (e.key === "ArrowLeft") yaw -= 0.2;
      else if (e.key === "ArrowRight") yaw += 0.2;
      else if (e.key === "ArrowDown") pitch -= 0.2;
      else if (e.key === "ArrowUp") pitch += 0.2;
      else return;
      e.preventDefault();
      schedule();
    }
    canvas.addEventListener("pointerdown", start);
    canvas.addEventListener("pointermove", rotate);
    canvas.addEventListener("keydown", keys);
    return () => {
      resize.disconnect();
      theme.disconnect();
      cancelAnimationFrame(frame);
      canvas.removeEventListener("pointerdown", start);
      canvas.removeEventListener("pointermove", rotate);
      canvas.removeEventListener("keydown", keys);
    };
  }, []);

  return (
    <figure className="sculpture">
      <span aria-hidden>+</span>
      <span aria-hidden>+</span>
      <canvas
        ref={ref}
        tabIndex={0}
        aria-label="Blue 3D trefoil knot. Drag or use the arrow keys to rotate."
      />
      <figcaption>
        <Rotate3D size={15} /> Drag to rotate
      </figcaption>
      <span aria-hidden>+</span>
      <span aria-hidden>+</span>
    </figure>
  );
}
