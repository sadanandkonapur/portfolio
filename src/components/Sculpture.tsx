"use client";

import { useEffect, useRef } from "react";
import { Rotate3D } from "lucide-react";

const tau = Math.PI * 2;
const { sin, cos, hypot } = Math;
/** Auto-rotation speed in radians per second (0.6 ≈ one full turn every 10s). */
const SPIN_SPEED = 0.6;

const RINGS = 540;
const SIDES = 100;
/** Floats stored per point: x, y, z, nx, ny, nz. */
const STRIDE = 6;

// Build a tube along a trefoil. Each ring lies in the plane normal to the curve.
// Stored in one flat typed array (no per-point objects) and the ring's sin/cos
// come from a lookup table, so this takes a few ms instead of ~40 ms.
function createKnot() {
  const data = new Float32Array(RINGS * SIDES * STRIDE);
  const ringCos = new Float64Array(SIDES);
  const ringSin = new Float64Array(SIDES);
  for (let j = 0; j < SIDES; j++) {
    ringCos[j] = cos((j * tau) / SIDES);
    ringSin[j] = sin((j * tau) / SIDES);
  }
  let k = 0;
  for (let i = 0; i < RINGS; i++) {
    const t = (i * tau) / RINGS;
    const ct = cos(t),
      st = sin(t);
    const x = st + 2 * sin(2 * t);
    const y = ct - 2 * cos(2 * t);
    const z = -1.15 * sin(3 * t);
    const dx = ct + 4 * cos(2 * t);
    const dy = -st + 4 * sin(2 * t);
    const dz = -3.45 * cos(3 * t);
    const d = hypot(dx, dy);
    const length = hypot(d, dz);
    for (let j = 0; j < SIDES; j++) {
      // u = j * tau / SIDES + t, via the angle-addition formulas.
      const a = (ringCos[j] * ct - ringSin[j] * st) / d;
      const b = (ringSin[j] * ct + ringCos[j] * st) / length;
      const nx = -dy * a - (dx * dz * b) / d;
      const ny = dx * a - (dy * dz * b) / d;
      const nz = d * b;
      data[k++] = x + nx * 0.82;
      data[k++] = y + ny * 0.82;
      data[k++] = z + nz * 0.82;
      data[k++] = nx;
      data[k++] = ny;
      data[k++] = nz;
    }
  }
  return data;
}

/** Run `fn` when the browser is idle, so heavy setup doesn't block page load. */
function whenIdle(fn: () => void): () => void {
  if ("requestIdleCallback" in window) {
    const id = requestIdleCallback(fn, { timeout: 1500 });
    return () => cancelIdleCallback(id);
  }
  const id = setTimeout(fn, 100);
  return () => clearTimeout(id);
}

const BUCKETS = 32;
const dotSize = (bucket: number, scale: number) => scale * (0.019 + 0.00069 * bucket);
const dotLightness = (bucket: number) => 70 - bucket * 1.28;
const dotAlpha = (bucket: number) => 0.27 + bucket * 0.023;

function hslToRgb(h: number, s: number, l: number): [number, number, number] {
  const a = s * Math.min(l, 1 - l);
  const f = (n: number) => {
    const k = (n + h / 30) % 12;
    return l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1));
  };
  return [f(0), f(8), f(4)];
}

// Each dot is an instanced quad (faster than GL_POINTS on Windows/ANGLE).
const VERTEX_SHADER = `
attribute vec2 a_corner; // quad corner, -1..1
attribute vec3 a_point;  // per dot: x, y in canvas pixels; z = shading bucket
uniform vec2 u_res;
uniform float u_scale;
uniform vec4 u_colors[${BUCKETS}];
varying vec4 v_color;
varying vec2 v_offset;
varying float v_radius;
void main() {
  v_radius = u_scale * (0.019 + 0.00069 * a_point.z) * 0.5;
  v_offset = a_corner * (v_radius + 1.0);
  vec2 clip = (a_point.xy + v_offset) / u_res * 2.0 - 1.0;
  gl_Position = vec4(clip.x, -clip.y, 0.0, 1.0);
  v_color = u_colors[int(a_point.z)];
}`;

const FRAGMENT_SHADER = `
precision mediump float;
varying vec4 v_color;
varying vec2 v_offset;
varying float v_radius;
void main() {
  float a = v_color.a * clamp(v_radius - length(v_offset) + 0.5, 0.0, 1.0);
  if (a <= 0.0) discard;
  gl_FragColor = vec4(v_color.rgb * a, a);
}`;

type Draw = (data: Float32Array, w: number, h: number, scale: number) => void;

/** GPU renderer: draws every dot as a round point. Returns null if WebGL is unavailable. */
function createWebGLDraw(canvas: HTMLCanvasElement): Draw | null {
  const gl = canvas.getContext("webgl", { antialias: false, premultipliedAlpha: true });
  const instancing = gl?.getExtension("ANGLE_instanced_arrays");
  if (!gl || !instancing) return null;
  const compile = (type: number, source: string) => {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    return shader;
  };
  const program = gl.createProgram()!;
  gl.attachShader(program, compile(gl.VERTEX_SHADER, VERTEX_SHADER));
  gl.attachShader(program, compile(gl.FRAGMENT_SHADER, FRAGMENT_SHADER));
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);

  const colors = new Float32Array(BUCKETS * 4);
  for (let i = 0; i < BUCKETS; i++) {
    colors.set([...hslToRgb(228, 0.98, dotLightness(i) / 100), dotAlpha(i)], i * 4);
  }
  gl.uniform4fv(gl.getUniformLocation(program, "u_colors"), colors);
  const res = gl.getUniformLocation(program, "u_res");
  const scaleLoc = gl.getUniformLocation(program, "u_scale");

  const corner = gl.getAttribLocation(program, "a_corner");
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(corner);
  gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0);

  const point = gl.getAttribLocation(program, "a_point");
  const pointBuffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, pointBuffer);
  gl.enableVertexAttribArray(point);
  gl.vertexAttribPointer(point, 3, gl.FLOAT, false, 0, 0);
  instancing.vertexAttribDivisorANGLE(point, 1);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  gl.clearColor(0, 0, 0, 0);

  return (data, w, h, scale) => {
    gl.viewport(0, 0, w, h);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform2f(res, w, h);
    gl.uniform1f(scaleLoc, scale);
    gl.bindBuffer(gl.ARRAY_BUFFER, pointBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, data, gl.DYNAMIC_DRAW);
    instancing.drawArraysInstancedANGLE(gl.TRIANGLE_STRIP, 0, 4, data.length / 3);
  };
}

/** Fallback renderer using the 2D canvas (much slower, but works everywhere). */
function create2DDraw(canvas: HTMLCanvasElement): Draw | null {
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  return (data, w, h, scale) => {
    ctx.clearRect(0, 0, w, h);
    let k = 0;
    for (let bucket = 0; bucket < BUCKETS; bucket++) {
      const size = dotSize(bucket, scale);
      ctx.fillStyle =
        "hsla(228, 98%, " + dotLightness(bucket) + "%, " + dotAlpha(bucket) + ")";
      ctx.beginPath();
      for (; k < data.length && data[k + 2] === bucket; k += 3) {
        ctx.moveTo(data[k] + size / 2, data[k + 1]);
        ctx.arc(data[k], data[k + 1], size / 2, 0, tau);
      }
      ctx.fill();
    }
  };
}

export function Sculpture() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    // Set up lazily, in small idle-time steps, after the page has loaded:
    // 1) WebGL context + shaders, 2) knot geometry, 3) first frame + spin.
    let draw: Draw | null = null;
    let points: Float32Array | null = null;
    const count = RINGS * SIDES;
    // Reused every frame: projected x, y, bucket per point, then sorted by bucket
    // so darker/nearer dots are drawn over lighter/farther ones.
    const projected = new Float32Array(count * 3);
    const sorted = new Float32Array(count * 3);
    const offsets = new Uint32Array(BUCKETS);
    let yaw = -0.23,
      pitch = 0.27;
    let startX = 0,
      startY = 0;
    let frame = 0;
    let spinning = false;
    let dragging = false;
    let onScreen = true;
    let ready = false;
    let last = 0;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    function render() {
      const w = canvas.width,
        h = canvas.height;
      if (!w || !h || !draw || !points) return;
      const scale = Math.min(w / 8.2, h / 7.9);
      const cy = cos(yaw),
        sy = sin(yaw),
        cp = cos(pitch),
        sp = sin(pitch);
      offsets.fill(0);
      for (let i = 0; i < count; i++) {
        const k = i * STRIDE;
        const px = points[k],
          py = points[k + 1],
          pz = points[k + 2],
          pnx = points[k + 3],
          pny = points[k + 4],
          pnz = points[k + 5];
        const x = px * cy + pz * sy;
        const depth = pz * cy - px * sy;
        const y = py * cp - depth * sp;
        const z = py * sp + depth * cp;
        const nDepth = pnz * cy - pnx * sy;
        const nz = nDepth * cp + pny * sp;
        const light = (pny * cp - nDepth * sp) * 0.18;
        const index = Math.max(
          0,
          Math.min(BUCKETS - 1, Math.floor(14 + 5 * z + 6 * nz + 15 * light)),
        );
        projected[i * 3] = w / 2 + (x * 0.96 - y * 0.28) * scale;
        projected[i * 3 + 1] = h / 2 + (x * 0.28 + y * 0.96 + 0.18) * scale;
        projected[i * 3 + 2] = index;
        offsets[index]++;
      }
      // Counting sort by bucket.
      for (let b = 0, start = 0; b < BUCKETS; b++) {
        const n = offsets[b];
        offsets[b] = start;
        start += n;
      }
      for (let i = 0; i < count; i++) {
        const o = offsets[projected[i * 3 + 2]]++ * 3;
        sorted[o] = projected[i * 3];
        sorted[o + 1] = projected[i * 3 + 1];
        sorted[o + 2] = projected[i * 3 + 2];
      }
      draw(sorted, w, h, scale);
    }

    // Spin continuously, pausing while dragged, off-screen, in a hidden tab,
    // or when the visitor prefers reduced motion.
    function tick(now: number) {
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 0;
      last = now;
      if (!dragging) yaw = (yaw + SPIN_SPEED * dt) % tau;
      render();
      frame = requestAnimationFrame(tick);
    }
    function schedule() {
      if (spinning) return; // the running loop draws the next frame anyway
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(render);
    }
    function updateSpin() {
      const shouldSpin =
        ready && onScreen && !document.hidden && !reducedMotion.matches;
      if (shouldSpin === spinning) return;
      spinning = shouldSpin;
      cancelAnimationFrame(frame);
      if (spinning) {
        last = 0;
        frame = requestAnimationFrame(tick);
      } else {
        schedule();
      }
    }
    const resize = new ResizeObserver(() => {
      const density = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.round(canvas.clientWidth * density);
      canvas.height = Math.round(canvas.clientHeight * density);
      schedule();
    });
    resize.observe(canvas);
    const visibility = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      updateSpin();
    });
    visibility.observe(canvas);
    document.addEventListener("visibilitychange", updateSpin);
    reducedMotion.addEventListener("change", updateSpin);

    function start(e: PointerEvent) {
      canvas.setPointerCapture(e.pointerId);
      dragging = true;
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
    function stop() {
      dragging = false;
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
    canvas.addEventListener("pointerup", stop);
    canvas.addEventListener("pointercancel", stop);
    canvas.addEventListener("keydown", keys);

    let cancelIdle = whenIdle(() => {
      draw = createWebGLDraw(canvas) ?? create2DDraw(canvas);
      if (!draw) return;
      cancelIdle = whenIdle(() => {
        points = createKnot();
        cancelIdle = whenIdle(() => {
          ready = true;
          render();
          canvas.classList.add("is-ready");
          updateSpin();
        });
      });
    });
    return () => {
      cancelIdle();
      resize.disconnect();
      visibility.disconnect();
      document.removeEventListener("visibilitychange", updateSpin);
      reducedMotion.removeEventListener("change", updateSpin);
      cancelAnimationFrame(frame);
      canvas.removeEventListener("pointerdown", start);
      canvas.removeEventListener("pointermove", rotate);
      canvas.removeEventListener("pointerup", stop);
      canvas.removeEventListener("pointercancel", stop);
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
