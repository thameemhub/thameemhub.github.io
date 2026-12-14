import { Heading } from "./Heading";
import { useState } from "react";
import { violet, syshealth, voiceAssistant, fewShot } from "./content";
const clusters = [
  {
    name: "Machine learning",
    tools: ["XGBoost", "Python"],
    work: [violet, syshealth],
  },
  {
    name: "Computer vision",
    tools: ["Detectron2", "OpenCV", "PyTorch"],
    work: [fewShot],
  },
  {
    name: "RAG & LLMs",
    tools: ["LangChain", "Qdrant", "Piper"],
    work: [voiceAssistant],
  },
  {
    name: "Agentic systems",
    tools: ["Python", "LangChain"],
    work: [syshealth],
  },
  {
    name: "Data science",
    tools: ["DuckDB", "Jupyter"],
    work: [syshealth, fewShot],
  },
  {
    name: "Backend systems",
    tools: ["FastAPI", "WebSocket"],
    work: [violet, voiceAssistant],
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
              {c.work.map((project) => project.shortName).join(" and ")}.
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
