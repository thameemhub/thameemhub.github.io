import { useState } from "react";
import { projects } from "./content";
const clusters = [
  {
    name: "Machine learning",
    tools: ["XGBoost", "Python"],
    work: [0, 1],
    x: 20,
    y: 22,
  },
  {
    name: "Computer vision",
    tools: ["Detectron2", "OpenCV", "PyTorch"],
    work: [3],
    x: 77,
    y: 19,
  },
  {
    name: "RAG & LLMs",
    tools: ["LangChain", "Qdrant", "Piper"],
    work: [2],
    x: 87,
    y: 55,
  },
  {
    name: "Agentic systems",
    tools: ["Python", "LangChain"],
    work: [1],
    x: 71,
    y: 83,
  },
  {
    name: "Data science",
    tools: ["DuckDB", "Jupyter"],
    work: [1, 3],
    x: 29,
    y: 83,
  },
  {
    name: "Backend systems",
    tools: ["FastAPI", "WebSocket"],
    work: [0, 2],
    x: 12,
    y: 53,
  },
];
export function Skills() {
  const [selected, choose] = useState(0),
    c = clusters[selected];
  return (
    <section className="skills section-block" id="expertise">
      <div className="wrap skill-layout">
        <div>
          <div className="section-kicker">
            <i /> Technical expertise
          </div>
          <h2 className="section-title">
            Connected
            <br />
            disciplines<span>.</span>
          </h2>
          <p className="body-copy">
            Explore the tools and methods behind my projects.
          </p>
          <div className="skill-details" aria-live="polite">
            <h3>{c.name}</h3>
            <div className="tags">
              {c.tools.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
            <p>
              Applied in{" "}
              {c.work.map((i) => projects[i].shortName).join(" and ")}.
            </p>
          </div>
        </div>
        <div className="skill-network">
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            {clusters.map((n, i) => (
              <g key={n.name}>
                <path
                  d={
                    "M50 50 L" +
                    n.x +
                    " " +
                    n.y +
                    " L" +
                    clusters[(i + 1) % 6].x +
                    " " +
                    clusters[(i + 1) % 6].y
                  }
                  fill="none"
                  stroke={selected === i ? "#e4534a" : "#493033"}
                  strokeWidth=".32"
                />
              </g>
            ))}
          </svg>
          <div className="core">AI</div>
          {clusters.map((n, i) => (
            <button
              key={n.name}
              className={i === selected ? "selected" : ""}
              aria-pressed={i === selected}
              style={{ left: n.x + "%", top: n.y + "%" }}
              onFocus={() => choose(i)}
              onMouseEnter={() => choose(i)}
              onClick={() => choose(i)}
            >
              {n.name}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
