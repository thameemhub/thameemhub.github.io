import { Heading } from "./Heading";
import { useState } from "react";
import { projects } from "./content";
const clusters = [
  {
    name: "Machine learning",
    tools: ["XGBoost", "Python"],
    work: [0, 1],
  },
  {
    name: "Computer vision",
    tools: ["Detectron2", "OpenCV", "PyTorch"],
    work: [3],
  },
  {
    name: "RAG & LLMs",
    tools: ["LangChain", "Qdrant", "Piper"],
    work: [2],
  },
  {
    name: "Agentic systems",
    tools: ["Python", "LangChain"],
    work: [1],
  },
  {
    name: "Data science",
    tools: ["DuckDB", "Jupyter"],
    work: [1, 3],
  },
  {
    name: "Backend systems",
    tools: ["FastAPI", "WebSocket"],
    work: [0, 2],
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
          <Heading lines={["Connected", "disciplines."]} />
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
          {clusters.map((n, i) => (
            <button
              key={n.name}
              className={i === selected ? "selected" : ""}
              aria-pressed={i === selected}
              onFocus={() => choose(i)}
              onMouseEnter={() => choose(i)}
              onClick={() => choose(i)}
            >
              <span>{n.name}</span>
              <span aria-hidden="true">↗</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
