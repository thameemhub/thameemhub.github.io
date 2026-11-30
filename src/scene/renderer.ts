import * as THREE from "three";
import { webGeometry } from "./geometry";
export function renderWeb(canvas: HTMLCanvasElement, intro: boolean) {
  const context = canvas.getContext("webgl2", {
    alpha: true,
    antialias: false,
    powerPreference: "low-power",
  });
  if (!context) throw new Error("WebGL unavailable");
  const renderer = new THREE.WebGLRenderer({
    canvas,
    context,
    alpha: true,
    antialias: false,
    powerPreference: "low-power",
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
  const scene = new THREE.Scene(),
    camera = new THREE.PerspectiveCamera(38, 1, 0.1, 22);
  const group = new THREE.Group();
  scene.add(group);
  const { lines, nodes } = webGeometry(intro);
  const verts: number[] = [],
    colors: number[] = [];
  lines.forEach(({ a, b, energy }) => {
    verts.push(...a, ...b);
    const color = new THREE.Color(
      energy > 0.77 ? "#d34941" : energy > 0.39 ? "#93423f" : "#513e42",
    );
    colors.push(color.r, color.g, color.b, color.r, color.g, color.b);
  });
  const strands = new THREE.BufferGeometry();
  strands.setAttribute("position", new THREE.Float32BufferAttribute(verts, 3));
  strands.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
  const silk = new THREE.LineBasicMaterial({
    vertexColors: true,
    transparent: true,
    opacity: 0.52,
  });
  group.add(new THREE.LineSegments(strands, silk));
  const dots = new THREE.BufferGeometry();
  dots.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(nodes.flat(), 3),
  );
  const points = new THREE.PointsMaterial({
    color: 0xf15651,
    size: 0.008,
    sizeAttenuation: true,
    transparent: true,
    opacity: 0.9,
  });
  group.add(new THREE.Points(dots, points));
  const pulseGeo = new THREE.SphereGeometry(0.009, 6, 6),
    pulseMat = new THREE.MeshBasicMaterial({ color: 0xff6962 });
  const pulses = Array.from(
    { length: matchMedia("(max-width:700px)").matches ? 7 : 18 },
    () => {
      const mesh = new THREE.Mesh(pulseGeo, pulseMat);
      group.add(mesh);
      return mesh;
    },
  );
  let tx = 0,
    ty = 0,
    visible = false,
    raf = 0,
    prev = -100;
  const mobile = matchMedia("(max-width:700px)").matches;
  const frameInterval = mobile ? 1000 / 30 : 1000 / 60;
  const begin = performance.now();
  const move = (e: PointerEvent) => {
    tx = (e.clientX / window.innerWidth - 0.5) * 0.12;
    ty = (0.5 - e.clientY / window.innerHeight) * 0.06;
  };
  const resize = () => {
    const w = canvas.clientWidth,
      h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  };
  function frame(now: number) {
    raf = 0;
    if (!visible || document.hidden) return;
    if (now - prev >= frameInterval - 1 || intro) {
      const t = (now - begin) / 1000;
      camera.position.z = intro ? 3.7 - Math.min(t / 3.6, 1) * 2.3 : 2.75;
      camera.position.x += (tx - camera.position.x) * 0.07;
      camera.position.y += (ty - camera.position.y) * 0.07;
      if (intro) silk.opacity = 0.08 + Math.min(t / 1.2, 1) * 0.46;
      group.rotation.z = intro ? t * 0.034 : Math.sin(t * 0.13) * 0.008;
      group.rotation.y = intro ? Math.sin(t * 0.56) * 0.15 : tx * 0.12;
      pulses.forEach((p, i) => {
        const n = t * 0.35 + i * 8.53,
          u = n % 1,
          l = lines[(Math.floor(n) * 13 + i * 19) % lines.length];
        p.position.set(
          l.a[0] + (l.b[0] - l.a[0]) * u,
          l.a[1] + (l.b[1] - l.a[1]) * u,
          l.a[2] + (l.b[2] - l.a[2]) * u,
        );
        p.scale.setScalar(Math.sin(u * Math.PI));
      });
      renderer.render(scene, camera);
      prev = now;
    }
    raf = requestAnimationFrame(frame);
  }
  function restart() {
    if (visible && !document.hidden && !raf) raf = requestAnimationFrame(frame);
  }
  const ob = new IntersectionObserver((es) => {
    visible = es[0].isIntersecting;
    restart();
  });
  const ro = new ResizeObserver(resize);
  ro.observe(canvas);
  ob.observe(canvas);
  resize();
  window.addEventListener("pointermove", move, { passive: true });
  document.addEventListener("visibilitychange", restart);
  return () => {
    visible = false;
    cancelAnimationFrame(raf);
    ob.disconnect();
    ro.disconnect();
    window.removeEventListener("pointermove", move);
    document.removeEventListener("visibilitychange", restart);
    strands.dispose();
    dots.dispose();
    silk.dispose();
    points.dispose();
    pulseGeo.dispose();
    pulseMat.dispose();
    renderer.dispose();
    renderer.forceContextLoss();
  };
}
