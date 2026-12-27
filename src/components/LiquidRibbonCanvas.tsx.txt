"use client";

import { useEffect, useRef, useState } from "react";
import type { MaterialMode, ThemeMode } from "@/data/portfolio";

interface LiquidRibbonCanvasProps {
  theme: ThemeMode;
  material: MaterialMode;
  audioActive: boolean;
  paused?: boolean;
  getAudioPulse?: () => number;
}

const VERT_SRC = `#version 300 es
precision highp float;
in vec2 a_pos;
out vec2 v_uv;
void main() {
  v_uv = a_pos * 0.5 + 0.5;
  gl_Position = vec4(a_pos, 0.0, 1.0);
}`;

const FRAG_SRC = `#version 300 es
precision highp float;
in vec2 v_uv;
out vec4 fragColor;

uniform vec2 u_res;
uniform float u_time;
uniform vec2 u_mouse;
uniform float u_light;
uniform float u_glass;
uniform float u_pulse;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
  for (int i = 0; i < 4; i++) {
    v += a * noise(p);
    p = rot * p * 2.02;
    a *= 0.5;
  }
  return v;
}

void main() {
  vec2 uv = gl_FragCoord.xy / max(u_res, vec2(1.0));
  float aspect = u_res.x / max(u_res.y, 1.0);
  vec2 p = (uv - 0.5) * vec2(aspect, 1.0);
  vec2 m = (u_mouse - 0.5) * vec2(aspect, 1.0);

  float t = u_time * 0.22;
  float distMouse = length(p - m);
  float mousePull = exp(-distMouse * 2.2) * 0.16;

  vec2 q = vec2(
    fbm(p * 1.6 + vec2(t * 0.7, -t * 0.45)),
    fbm(p * 1.6 + vec2(-t * 0.55, t * 0.65) + vec2(3.1, 1.7))
  );

  float ribbon = fbm(p * 2.2 + q * (1.85 + u_pulse * 0.35) + m * mousePull);
  float waveA = sin(p.x * 3.4 - t * 2.1 + q.y * 4.2 + mousePull * 4.0);
  float waveB = cos(p.y * 2.9 + t * 1.6 - q.x * 3.8);
  float ridge = smoothstep(-0.35, 0.88, waveA * 0.52 + waveB * 0.48);

  float silk = clamp(ribbon * 0.75 + ridge * 0.42, 0.0, 1.0);
  float spec = pow(clamp(silk, 0.0, 1.0), mix(3.2, 5.4, u_glass));

  vec3 darkBase = vec3(0.024, 0.031, 0.055);
  vec3 darkMid = vec3(0.075, 0.115, 0.215);
  vec3 darkHi = mix(vec3(0.76, 0.83, 0.94), vec3(0.42, 0.78, 0.99), u_glass);
  vec3 darkWarm = vec3(0.92, 0.76, 0.56);

  vec3 darkCol = mix(darkBase, darkMid, smoothstep(0.18, 0.78, silk));
  darkCol += darkHi * spec * (0.55 + u_pulse * 0.32);
  darkCol += darkWarm * pow(max(0.0, ridge), 5.0) * (0.14 + u_glass * 0.12);

  vec3 lightBase = vec3(0.955, 0.958, 0.972);
  vec3 lightMid = vec3(0.84, 0.885, 0.955);
  vec3 lightAccent = mix(vec3(0.32, 0.44, 0.62), vec3(0.18, 0.56, 0.82), u_glass);

  vec3 lightCol = mix(lightBase, lightMid, smoothstep(0.22, 0.85, silk));
  lightCol = mix(lightCol, lightAccent, spec * (0.28 + u_glass * 0.14));
  lightCol += vec3(1.0) * pow(spec, 2.0) * 0.34;

  vec3 col = mix(darkCol, lightCol, u_light);
  float vig = smoothstep(1.38, 0.28, length(p * vec2(0.82, 1.0)));
  col *= mix(0.84, 1.0, vig);

  fragColor = vec4(col, 1.0);
}`;

function compileShader(
  gl: WebGL2RenderingContext,
  type: number,
  source: string
): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

export default function LiquidRibbonCanvas({
  theme,
  material,
  audioActive,
  paused = false,
  getAudioPulse,
}: LiquidRibbonCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [fallbackActive, setFallbackActive] = useState(false);

  const stateRef = useRef({
    theme,
    material,
    audioActive,
    paused,
    getAudioPulse,
  });
  const redrawRef = useRef<(() => void) | null>(null);
  const resumeLoopRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    stateRef.current = { theme, material, audioActive, paused, getAudioPulse };
    if (!paused) {
      resumeLoopRef.current?.();
      redrawRef.current?.();
    }
  }, [theme, material, audioActive, paused, getAudioPulse]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let gl: WebGL2RenderingContext | null = null;
    try {
      gl = canvas.getContext("webgl2", {
        alpha: false,
        antialias: false,
        depth: false,
        stencil: false,
        powerPreference: "high-performance",
      });
    } catch {
      gl = null;
    }

    if (!gl) {
      setFallbackActive(true);
      return;
    }

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERT_SRC);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAG_SRC);
    if (!vs || !fs) {
      if (vs) gl.deleteShader(vs);
      if (fs) gl.deleteShader(fs);
      setFallbackActive(true);
      return;
    }

    const program = gl.createProgram();
    if (!program) {
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      setFallbackActive(true);
      return;
    }

    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      setFallbackActive(true);
      return;
    }

    const vao = gl.createVertexArray();
    const vbo = gl.createBuffer();
    gl.bindVertexArray(vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
      gl.STATIC_DRAW
    );

    const aPos = gl.getAttribLocation(program, "a_pos");
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);
    gl.bindVertexArray(null);

    const uRes = gl.getUniformLocation(program, "u_res");
    const uTime = gl.getUniformLocation(program, "u_time");
    const uMouse = gl.getUniformLocation(program, "u_mouse");
    const uLight = gl.getUniformLocation(program, "u_light");
    const uGlass = gl.getUniformLocation(program, "u_glass");
    const uPulse = gl.getUniformLocation(program, "u_pulse");

    let targetMouseX = 0.5;
    let targetMouseY = 0.5;
    let mouseX = 0.5;
    let mouseY = 0.5;
    let lightMix = stateRef.current.theme === "light" ? 1 : 0;
    let glassMix = stateRef.current.material === "glass" ? 1 : 0;
    let rafId = 0;
    let disposed = false;
    let contextLost = false;
    const reducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const resize = () => {
      if (!canvas || !gl || contextLost) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = Math.max(1, Math.floor(window.innerWidth * dpr));
      const h = Math.max(1, Math.floor(window.innerHeight * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      gl.viewport(0, 0, w, h);
    };

    const drawFrame = (nowMs: number) => {
      if (!gl || disposed || contextLost) return;
      const { theme: curTheme, material: curMaterial, audioActive: curAudio, getAudioPulse: pulseFn } =
        stateRef.current;

      mouseX += (targetMouseX - mouseX) * 0.06;
      mouseY += (targetMouseY - mouseY) * 0.06;
      const targetLight = curTheme === "light" ? 1 : 0;
      const targetGlass = curMaterial === "glass" ? 1 : 0;
      lightMix += (targetLight - lightMix) * (reducedMotion ? 1 : 0.08);
      glassMix += (targetGlass - glassMix) * (reducedMotion ? 1 : 0.08);

      const pulse = curAudio && pulseFn ? pulseFn() : 0;

      gl.useProgram(program);
      gl.bindVertexArray(vao);
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uTime, reducedMotion ? 12.4 : nowMs * 0.001);
      gl.uniform2f(uMouse, mouseX, mouseY);
      gl.uniform1f(uLight, lightMix);
      gl.uniform1f(uGlass, glassMix);
      gl.uniform1f(uPulse, pulse);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      gl.bindVertexArray(null);
    };

    const loop = (nowMs: number) => {
      if (disposed || contextLost || document.hidden || stateRef.current.paused) {
        rafId = 0;
        return;
      }
      drawFrame(nowMs);
      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(loop);
      } else {
        rafId = 0;
      }
    };

    const startLoop = () => {
      if (disposed || contextLost || document.hidden || stateRef.current.paused) return;
      if (reducedMotion) {
        drawFrame(performance.now());
        return;
      }
      if (!rafId) {
        rafId = window.requestAnimationFrame(loop);
      }
    };

    redrawRef.current = () => {
      if (reducedMotion) drawFrame(performance.now());
    };
    resumeLoopRef.current = startLoop;

    const onResize = () => {
      resize();
      if (reducedMotion) drawFrame(performance.now());
    };

    const onPointerMove = (e: PointerEvent) => {
      targetMouseX = e.clientX / Math.max(window.innerWidth, 1);
      targetMouseY = 1 - e.clientY / Math.max(window.innerHeight, 1);
    };

    const onVisibilityChange = () => {
      if (document.hidden) {
        if (rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
        }
      } else {
        startLoop();
      }
    };

    const onContextLost = (e: Event) => {
      e.preventDefault();
      contextLost = true;
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
      setFallbackActive(true);
    };

    const onContextRestored = () => {
      contextLost = false;
      setFallbackActive(false);
      resize();
      startLoop();
    };

    resize();
    startLoop();

    window.addEventListener("resize", onResize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("visibilitychange", onVisibilityChange);
    canvas.addEventListener("webglcontextlost", onContextLost);
    canvas.addEventListener("webglcontextrestored", onContextRestored);

    return () => {
      disposed = true;
      redrawRef.current = null;
      resumeLoopRef.current = null;
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      canvas.removeEventListener("webglcontextlost", onContextLost);
      canvas.removeEventListener("webglcontextrestored", onContextRestored);
      if (gl && !contextLost) {
        gl.deleteBuffer(vbo);
        gl.deleteVertexArray(vao);
        gl.deleteProgram(program);
        gl.deleteShader(vs);
        gl.deleteShader(fs);
      }
    };
  }, []);

  const fallbackClass =
    theme === "light"
      ? "bg-gradient-to-br from-slate-100 via-sky-50 to-slate-200"
      : "bg-gradient-to-br from-[#060914] via-[#0c1630] to-[#050811]";

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      <canvas
        ref={canvasRef}
        className={`block h-full w-full ${fallbackActive ? "invisible" : "visible"}`}
      />
      {fallbackActive && (
        <div
          className={`absolute inset-0 transition-colors duration-500 ${fallbackClass}`}
        />
      )}
    </div>
  );
}
