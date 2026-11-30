export type Vertex = [number, number, number];
export type Strand = { a: Vertex; b: Vertex; energy: number };
export function webGeometry(intro = false) {
  let seed = 49014;
  function random() {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  }
  const lines: Strand[] = [];
  const nodes: Vertex[] = [];
  function fan(
    cx: number,
    cy: number,
    sx: number,
    sy: number,
    rings: number,
    spokes: number,
    depth: number,
  ) {
    const angles = Array.from(
      { length: spokes },
      (_, i) => ((i + 0.18 * (random() - 0.5)) / spokes) * Math.PI * 2,
    );
    let last: Vertex[] = [];
    for (let r = 0; r < rings; r++) {
      const row: Vertex[] = angles.map((angle) => {
        const distance = (r + 0.18) * (1 + (random() - 0.5) * 0.32);
        return [
          cx + Math.cos(angle) * distance * sx,
          cy + Math.sin(angle) * distance * sy,
          depth + Math.sin(angle + r * 0.5) * 0.16 + random() * 0.12,
        ];
      });
      row.forEach((v, i) => {
        const add = (b: Vertex) => lines.push({ a: v, b, energy: random() });
        if (r > 0) {
          add(last[i]);
          if (random() > 0.26) add(row[(i + 1) % spokes]);
          if (random() > 0.68) add(last[(i + 1) % spokes]);
        }
        if (random() > 0.54) nodes.push(v);
      });
      last = row;
    }
  }
  if (intro) {
    fan(0, 0, 0.26, 0.22, 12, 28, -0.2);
  } else {
    fan(1.45, -0.65, 0.32, 0.27, 7, 17, -0.4);
    fan(-1.91, 0.66, 0.27, 0.21, 6, 14, -0.65);
    fan(0.41, 1.2, 0.28, 0.23, 6, 12, -0.8);
  }
  return { lines, nodes };
}
