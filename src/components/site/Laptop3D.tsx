"use client";
import { useEffect, useRef } from "react";
import { animate, createTimeline, createSpring } from "animejs";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/examples/jsm/libs/meshopt_decoder.module.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { cn } from "@/lib/utils";

/**
 * Hero centrepiece: "Classic Laptop" by Arrangemonk (CC0, Poly Haven), rendered with three.js.
 * anime.js drives the intro (rise in → lid opens → terminal types itself), the click spin,
 * and the terminal text. The laptop eases toward the cursor and floats gently.
 */

type Line = { text: string; color: string; prompt?: boolean };
const LINES: Line[] = [
  { text: "whoami", color: "#e8e8e8", prompt: true },
  { text: "Venusai Yalamanchili", color: "#d2ff00" },
  { text: "Software Engineer @ Heizen", color: "#a3a7ae" },
  { text: "cat stack.txt", color: "#e8e8e8", prompt: true },
  { text: "TypeScript  Next.js  Node  Python", color: "#a3a7ae" },
  { text: "AWS  Postgres  LangGraph  LLMs", color: "#a3a7ae" },
  { text: "status", color: "#e8e8e8", prompt: true },
  { text: "* open for freelance work", color: "#d2ff00" },
];
const TOTAL_CHARS = LINES.reduce((n, l) => n + l.text.length, 0);

type Props = {
  className?: string;
  /** "hero": intro + cursor tilt + click spin. "explode": scroll-driven wireframe explode with callouts. */
  mode?: "hero" | "explode";
  /** explode mode: 0..1 progress, read every frame */
  progress?: React.MutableRefObject<number>;
};

// explode callouts: [part name, title, stack, colour, offset x, offset y] (offsets in a 960x720 frame)
const CALLOUTS: [string, string, string, string, number, number][] = [
  ["lid_floaters_low_1", "FRONTEND", "React · Next.js · Tailwind", "#d2ff00", -300, -70],
  ["lid_floaters_low", "AI LAYER", "LLMs · LangGraph · RAG", "#38bdf8", 260, -80],
  ["classic_laptop", "BACKEND", "Node · Nest · BullMQ", "#a78bfa", -330, 120],
  ["classic_laptop_stand", "INFRA", "AWS · Docker · Postgres", "#fb923c", 220, 130],
];
// narrow screens: labels go above the lid and below the base so they never sit on the model (CSS px)
const MOBILE_OFFSETS: [number, number][] = [
  [-70, -105],
  [40, -150],
  [-60, 85],
  [40, 95],
];
const EXPLODE_DIRS: Record<string, [number, number, number]> = {
  classic_laptop_stand: [0, -0.13, -0.16],
  classic_laptop: [0, -0.02, 0.05],
  lid_floaters_low: [0, 0.2, -0.14],
  lid_floaters_low_1: [0, 0.27, 0.12],
};
const smooth = (a: number, b: number, v: number) => {
  const t = Math.min(1, Math.max(0, (v - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

export default function Laptop3D({ className, mode = "hero", progress }: Props) {
  const host = useRef<HTMLDivElement>(null);
  const explode = mode === "explode";

  useEffect(() => {
    const el = host.current!;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    } catch {
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.0;
    renderer.domElement.style.cssText = `position:absolute;inset:0;width:100%;height:100%;${explode ? "" : "cursor:grab"}`;
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

    const camera = new THREE.PerspectiveCamera(28, 1, 0.01, 20);
    camera.position.set(0, 0.62, 2.05);
    camera.lookAt(0, 0.2, 0);

    // lights: soft key, cool fill, lime rim from behind
    const key = new THREE.DirectionalLight(0xffffff, 1.6);
    key.position.set(1.2, 2, 1.8);
    scene.add(key);
    const fill = new THREE.DirectionalLight(0x9fb3ff, 0.35);
    fill.position.set(-2, 0.6, 1);
    scene.add(fill);
    const rim = new THREE.PointLight(0xd2ff00, 2.2, 3, 1.6);
    rim.position.set(-0.4, 0.6, -0.8);
    scene.add(rim);

    // soft contact shadow
    const shadowCanvas = document.createElement("canvas");
    shadowCanvas.width = shadowCanvas.height = 256;
    const sg = shadowCanvas.getContext("2d")!;
    const grad = sg.createRadialGradient(128, 128, 10, 128, 128, 128);
    grad.addColorStop(0, "rgba(0,0,0,0.55)");
    grad.addColorStop(1, "rgba(0,0,0,0)");
    sg.fillStyle = grad;
    sg.fillRect(0, 0, 256, 256);
    const shadow = new THREE.Mesh(
      new THREE.PlaneGeometry(1.1, 0.75),
      new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(shadowCanvas), transparent: true, depthWrite: false })
    );
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.y = -0.002;
    scene.add(shadow);

    // terminal texture for the screen
    const screenCanvas = document.createElement("canvas");
    screenCanvas.width = 1024;
    screenCanvas.height = 768;
    const ctx = screenCanvas.getContext("2d")!;
    const screenTex = new THREE.CanvasTexture(screenCanvas);
    screenTex.colorSpace = THREE.SRGBColorSpace;
    screenTex.anisotropy = 8;
    const term = { chars: 0, power: 0, cursor: true };
    const drawScreen = () => {
      const W = screenCanvas.width;
      const H = screenCanvas.height;
      ctx.fillStyle = "#07090a";
      ctx.fillRect(0, 0, W, H);
      if (term.power > 0) {
        ctx.globalAlpha = term.power;
        // subtle glow
        const g = ctx.createRadialGradient(W / 2, H / 2, 50, W / 2, H / 2, W * 0.7);
        g.addColorStop(0, "rgba(210,255,0,0.06)");
        g.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, W, H);
        ctx.font = "600 38px ui-monospace, 'JetBrains Mono', Menlo, monospace";
        ctx.textBaseline = "top";
        let left = Math.floor(term.chars);
        let y = 70;
        let lastX = 70;
        let lastY = y;
        for (const line of LINES) {
          if (left <= 0) break;
          const shown = line.text.slice(0, left);
          left -= line.text.length;
          let x = 70;
          if (line.prompt) {
            ctx.fillStyle = "#d2ff00";
            ctx.fillText("$", x, y);
            x += 40;
          }
          ctx.fillStyle = line.color;
          ctx.fillText(shown, x, y);
          lastX = x + ctx.measureText(shown).width + 6;
          lastY = y;
          y += line.prompt ? 58 : 54;
          if (!line.prompt && LINES[LINES.indexOf(line) + 1]?.prompt) y += 22;
        }
        if (term.cursor) {
          ctx.fillStyle = "#d2ff00";
          ctx.fillRect(lastX, lastY + 2, 20, 38);
        }
        // scanlines
        ctx.globalAlpha = 0.06 * term.power;
        ctx.fillStyle = "#000";
        for (let i = 0; i < H; i += 4) ctx.fillRect(0, i, W, 2);
        ctx.globalAlpha = 1;
      }
      screenTex.needsUpdate = true;
    };
    drawScreen();

    // model
    const root = new THREE.Group(); // interaction + float
    const intro = new THREE.Group(); // intro rise / spin
    root.add(intro);
    scene.add(root);
    let hinge: THREE.Object3D | null = null; // pivot group at the lid's hinge line
    let LID_CLOSED = 1.75; // recomputed from the model: radians to fold the lid flat onto the base
    const state = { lid: LID_CLOSED, rise: 0, spin: 0 };
    type Part = { mesh: THREE.Mesh; lines: THREE.LineSegments; base: THREE.Vector3; dir: THREE.Vector3 };
    const parts: Record<string, Part> = {};

    const loader = new GLTFLoader();
    loader.setMeshoptDecoder(MeshoptDecoder);
    let disposed = false;
    loader.load("/models/classic-laptop.glb", (gltf) => {
      if (disposed) return;
      const model = gltf.scene;
      model.traverse((o) => {
        const m = o as THREE.Mesh;
        if (!m.isMesh) return;
        const mat = m.material as THREE.MeshStandardMaterial;
        if (mat?.name === "classic_laptop_screen") {
          // fit UVs to the screen face if the model doesn't provide them
          const geo = m.geometry;
          if (!geo.attributes.uv) {
            geo.computeBoundingBox();
            const bb = geo.boundingBox!;
            const pos = geo.attributes.position;
            const uv = new Float32Array(pos.count * 2);
            for (let i = 0; i < pos.count; i++) {
              uv[i * 2] = (pos.getX(i) - bb.min.x) / (bb.max.x - bb.min.x);
              uv[i * 2 + 1] = (pos.getY(i) - bb.min.y) / (bb.max.y - bb.min.y || 1);
            }
            geo.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
          }
          m.material = new THREE.MeshBasicMaterial({ map: screenTex, toneMapped: false });
        } else if (mat) {
          mat.envMapIntensity = 0.9;
          if (explode) {
            const c = mat.clone();
            c.transparent = true;
            m.material = c;
          }
        }
      });
      // centre the base on the origin
      const box = new THREE.Box3().setFromObject(model);
      const c = box.getCenter(new THREE.Vector3());
      model.position.set(-c.x, -box.min.y, -c.z);
      intro.add(model);
      scene.updateMatrixWorld(true);

      if (explode) {
        // wireframe edges for every mesh + an explode direction
        model.traverse((o) => {
          const m = o as THREE.Mesh;
          if (!m.isMesh) return;
          const isScreen = (m.material as THREE.Material & { map?: unknown }).map === screenTex;
          const lines = new THREE.LineSegments(
            new THREE.EdgesGeometry(m.geometry, 24),
            new THREE.LineBasicMaterial({ color: isScreen ? 0xd2ff00 : 0xdfe3d0, transparent: true, opacity: 0, toneMapped: false })
          );
          m.add(lines);
          const ps = new THREE.Vector3();
          m.parent!.getWorldScale(ps);
          parts[m.name] = {
            mesh: m,
            lines,
            base: m.position.clone(),
            dir: new THREE.Vector3(...(EXPLODE_DIRS[m.name] ?? [0, 0, 0])).divide(ps),
          };
        });
        term.power = 1;
        term.chars = TOTAL_CHARS;
        drawScreen();
        return;
      }

      // build a hinge: pivot at the bottom edge of the lid, so closing folds it onto the base
      const lid = model.getObjectByName("classic_laptop_screen");
      if (lid) {
        const pts: THREE.Vector3[] = [];
        lid.traverse((o) => {
          const m = o as THREE.Mesh;
          if (!m.isMesh) return;
          const pos = m.geometry.attributes.position;
          const step = Math.max(1, Math.floor(pos.count / 4000));
          for (let i = 0; i < pos.count; i += step) pts.push(intro.worldToLocal(new THREE.Vector3().fromBufferAttribute(pos, i).applyMatrix4(m.matrixWorld)));
        });
        const minY = Math.min(...pts.map((p) => p.y));
        const low = pts.filter((p) => p.y < minY + 0.01);
        const top = pts.reduce((a, b) => (b.y > a.y ? b : a));
        const hz = low.reduce((a, p) => a + p.z, 0) / low.length;
        const hy = minY;
        // lid leans back by `lean` from vertical; folding it flat forward is 90° + lean
        const lean = Math.atan2(hz - top.z, top.y - hy);
        LID_CLOSED = Math.PI / 2 + lean - 0.04;
        state.lid = LID_CLOSED;
        const pivot = new THREE.Group();
        pivot.position.set(0, hy, hz);
        intro.add(pivot);
        pivot.updateMatrixWorld(true);
        pivot.attach(lid);
        hinge = pivot;
        hinge.rotation.x = state.lid;
      }
      playIntro();
    });

    // ---- anime.js intro ----
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let introDone = false;
    const playIntro = () => {
      if (reduce) {
        state.lid = 0;
        state.rise = 1;
        term.power = 1;
        term.chars = TOTAL_CHARS;
        drawScreen();
        introDone = true;
        return;
      }
      createTimeline({ defaults: { ease: "out(3)" } })
        .add(state, { rise: [0, 1], duration: 1200 }, 200)
        .add(state, { lid: [LID_CLOSED, 0], duration: 1300, ease: "inOut(3)" }, 700)
        .add(term, { power: [0, 1], duration: 500, onUpdate: drawScreen }, 1700)
        .add(
          term,
          {
            chars: [0, TOTAL_CHARS],
            duration: TOTAL_CHARS * 38,
            ease: "linear",
            onUpdate: drawScreen,
            onComplete: () => (introDone = true),
          },
          2100
        );
    };

    // click / tap: a springy 360° spin
    const onClick = () => {
      if (!introDone || explode) return;
      animate(state, { spin: state.spin + Math.PI * 2, ease: createSpring({ stiffness: 60, damping: 12 }) });
    };
    renderer.domElement.addEventListener("click", onClick);

    // cursor easing
    const target = { x: 0, y: 0 };
    const cur = { x: 0, y: 0 };
    const onMove = (e: PointerEvent) => {
      target.x = (e.clientX / window.innerWidth) * 2 - 1;
      target.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove);

    // blinking cursor on the terminal
    const blink = window.setInterval(() => {
      if (term.power <= 0) return;
      term.cursor = !term.cursor;
      drawScreen();
    }, 530);

    // 2D overlay for explode callouts
    const overlay = document.createElement("canvas");
    overlay.style.cssText = "position:absolute;inset:0;width:100%;height:100%;pointer-events:none";
    if (explode) el.appendChild(overlay);
    const og = overlay.getContext("2d")!;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const tmpBox = new THREE.Box3();
    const tmpV = new THREE.Vector3();

    const drawCallouts = (p: number) => {
      const w = overlay.width / dpr;
      const h = overlay.height / dpr;
      og.setTransform(dpr, 0, 0, dpr, 0, 0);
      og.clearRect(0, 0, w, h);
      const k = smooth(0.62, 0.95, p);
      if (k <= 0) return;
      const sc = Math.min(1, w / 960);
      CALLOUTS.forEach(([name, title, stack, color, ox0, oy0], i) => {
        const part = parts[name];
        if (!part) return;
        tmpBox.setFromObject(part.mesh).getCenter(tmpV).project(camera);
        const ax = ((tmpV.x + 1) / 2) * w;
        const ay = ((1 - tmpV.y) / 2) * h;
        const narrow = w < 640;
        const ox = narrow ? MOBILE_OFFSETS[i][0] : ox0 * sc;
        const oy = narrow ? MOBILE_OFFSETS[i][1] : oy0 * sc;
        const ey = Math.min(h - 26, Math.max(22, ay + oy));
        // keep the label inside the canvas
        og.font = `600 ${sc < 0.6 ? 10 : 12}px ui-monospace, 'JetBrains Mono', monospace`;
        const tw = Math.max(og.measureText(title).width, og.measureText(stack).width * (sc < 0.6 ? 0.9 : 0.92)) + 12;
        const tx = ox < 0 ? Math.max(ax + ox, tw + 4) : Math.min(ax + ox, w - tw - 4);
        const ex = ax + (tx - ax) * 0.55;
        const kk = Math.min(1, Math.max(0, k * 1.6 - i * 0.15));
        if (kk <= 0) return;
        og.globalAlpha = kk;
        og.strokeStyle = color;
        og.fillStyle = color;
        og.lineWidth = 1;
        og.beginPath();
        og.arc(ax, ay, 3.5, 0, Math.PI * 2);
        og.fill();
        og.globalAlpha = kk * 0.35;
        og.beginPath();
        og.arc(ax, ay, 8, 0, Math.PI * 2);
        og.stroke();
        og.globalAlpha = kk;
        const s1 = Math.min(1, kk * 2);
        const s2 = Math.min(1, Math.max(0, kk * 2 - 1));
        og.beginPath();
        og.moveTo(ax, ay);
        og.lineTo(ax + (ex - ax) * s1, ay + (ey - ay) * s1);
        if (s2 > 0) og.lineTo(ex + (tx - ex) * s2, ey);
        og.stroke();
        if (s2 >= 1) {
          const left = ox < 0;
          og.textAlign = left ? "right" : "left";
          const px = left ? tx - 8 : tx + 8;
          og.font = `600 ${sc < 0.6 ? 10 : 12}px ui-monospace, 'JetBrains Mono', monospace`;
          og.fillText(title, px, ey - 6);
          og.fillStyle = "#9a9ea6";
          og.font = `400 ${sc < 0.6 ? 9 : 11}px ui-monospace, 'JetBrains Mono', monospace`;
          og.fillText(stack, px, ey + 12);
        }
      });
      og.globalAlpha = 1;
    };

    const resize = () => {
      const r = el.getBoundingClientRect();
      const w = Math.max(1, r.width);
      const h = Math.max(1, r.height);
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      overlay.width = Math.round(w * dpr);
      overlay.height = Math.round(h * dpr);
      if (explode) {
        camera.fov = 30;
        camera.position.set(0, 0.8, w / h < 0.9 ? 3.6 : 2.55);
        camera.lookAt(0, 0.24, 0);
      } else {
        // keep the laptop comfortably framed on narrow screens
        camera.position.z = w / h < 0.9 ? 2.6 : 2.05;
      }
      camera.updateProjectionMatrix();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(el);

    let visible = true;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(el);

    const clock = new THREE.Clock();
    let raf = 0;
    const loop = () => {
      raf = requestAnimationFrame(loop);
      if (!visible) return;
      const t = clock.getElapsedTime();
      if (explode) {
        const p = progress?.current ?? 0;
        const solid = 1 - smooth(0.08, 0.4, p);
        const lines = smooth(0.05, 0.32, p);
        const ex = smooth(0.3, 0.95, p);
        cur.x += (target.x - cur.x) * 0.04;
        root.rotation.y = -0.5 - ex * 0.25 + cur.x * 0.08;
        root.rotation.x = ex * 0.06;
        root.position.y = reduce ? 0 : Math.sin(t * 1.1) * 0.008;
        shadow.material.opacity = solid;
        for (const [n, o] of Object.entries(parts)) {
          o.mesh.position.copy(o.base).addScaledVector(o.dir, ex);
          const isScreen = n === "lid_floaters_low_1";
          const mat = o.mesh.material as THREE.MeshStandardMaterial;
          if (!isScreen) {
            mat.opacity = solid;
            mat.depthWrite = solid > 0.5;
            o.mesh.visible = solid > 0.005 || lines > 0;
          }
          (o.lines.material as THREE.LineBasicMaterial).opacity = lines * (isScreen ? 0.9 : 0.75);
        }
        renderer.render(scene, camera);
        drawCallouts(p);
        return;
      }
      cur.x += (target.x - cur.x) * 0.06;
      cur.y += (target.y - cur.y) * 0.06;
      // scroll: tip the laptop away as the hero leaves the screen
      const r = el.getBoundingClientRect();
      const out = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height)));

      root.rotation.y = -0.45 + cur.x * 0.35 + state.spin;
      root.rotation.x = cur.y * 0.08 + out * 0.35;
      root.position.y = (reduce ? 0 : Math.sin(t * 1.1) * 0.012) - out * 0.15;
      intro.position.y = (1 - state.rise) * -0.25;
      intro.scale.setScalar(0.85 + state.rise * 0.15);
      shadow.material.opacity = state.rise * (1 - out);
      if (hinge) hinge.rotation.x = state.lid;
      renderer.render(scene, camera);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      clearInterval(blink);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      renderer.domElement.removeEventListener("click", onClick);
      scene.traverse((o) => {
        const m = o as THREE.Mesh;
        m.geometry?.dispose?.();
        const mat = m.material as THREE.Material | THREE.Material[] | undefined;
        (Array.isArray(mat) ? mat : mat ? [mat] : []).forEach((x) => x.dispose());
      });
      screenTex.dispose();
      pmrem.dispose();
      renderer.dispose();
      renderer.domElement.remove();
      overlay.remove();
    };
  }, [explode, progress]);

  return (
    <div
      ref={host}
      className={cn("relative", className)}
      role="img"
      aria-label={
        explode
          ? "A laptop that turns into wireframe line art and explodes into labelled layers: frontend, AI layer, backend and infra"
          : "3D model of a laptop showing a terminal with my name and stack"
      }
    />
  );
}
