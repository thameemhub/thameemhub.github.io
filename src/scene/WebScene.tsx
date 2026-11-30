import { useEffect, useRef, useState } from "react";
import { webGeometry } from "./geometry";
function silhouette(intro: boolean) {
  const { lines, nodes } = webGeometry(intro);
  const dim: string[] = [],
    bright: string[] = [];
  const point = (x: number, y: number) =>
    (x * 100).toFixed(1) + " " + (-y * 100).toFixed(1);
  for (const { a, b, energy } of lines) {
    (energy > 0.65 ? bright : dim).push(
      "M" + point(a[0], a[1]) + "L" + point(b[0], b[1]),
    );
  }
  return {
    dim: dim.join(""),
    bright: bright.join(""),
    nodes: nodes.map(([x, y]) => "M" + point(x, y) + "h.01").join(""),
  };
}
const stills = [silhouette(false), silhouette(true)];
export function WebScene({ intro = false }: { intro?: boolean }) {
  const still = stills[intro ? 1 : 0];
  const ref = useRef<HTMLCanvasElement>(null),
    [ready, setReady] = useState(false);
  useEffect(() => {
    if (
      !ref.current ||
      matchMedia("(prefers-reduced-motion: reduce), (max-width: 760px)").matches
    )
      return;
    const canvas = ref.current;
    let disposed = false,
      cleanup: (() => void) | undefined;
    import("./renderer")
      .then(({ renderWeb }) => {
        if (disposed) return;
        try {
          cleanup = renderWeb(canvas, intro);
          setReady(true);
        } catch {
          setReady(false);
        }
      })
      .catch(() => setReady(false));
    const lost = () => setReady(false);
    canvas.addEventListener("webglcontextlost", lost);
    return () => {
      disposed = true;
      cleanup?.();
      canvas.removeEventListener("webglcontextlost", lost);
    };
  }, [intro]);
  return (
    <div className="web-scene" aria-hidden="true">
      {!ready && (
        <svg viewBox="-200 -100 400 200" preserveAspectRatio="xMidYMid slice">
          <path d={still.dim} stroke="#483031" strokeWidth=".23" fill="none" />
          <path
            d={still.bright}
            stroke="#994340"
            strokeWidth=".23"
            fill="none"
          />
          <path
            d={still.nodes}
            stroke="#d74b43"
            strokeWidth=".72"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
      )}
      <canvas ref={ref} />
    </div>
  );
}
