import { Heading } from "./Heading";
import { useEffect, useRef, useState } from "react";
import { projects, type CaseStudy } from "./content";
import { Icon } from "./icons";
import { closeProject, navigate, projectRoute } from "./motion";
const sample = {
  violet: "https://example.test/inbox",
  syshealth: "Battery and thermal sample",
  "voice-assistant": "How does retrieval work?",
  "few-shot": "Novel class · no-cap",
};
function Bottle({
  x = 0,
  y = 0,
  scale = 1,
}: {
  x?: number;
  y?: number;
  scale?: number;
}) {
  return (
    <g transform={"translate(" + x + " " + y + ") scale(" + scale + ")"}>
      <path
        d="M-9-47h18v10c0 8 12 13 12 24v48q0 9-8 9h-26q-8 0-8-9v-48c0-11 12-16 12-24z"
        fill="currentColor"
        fillOpacity=".12"
        stroke="currentColor"
      />
      <path
        d="M-18-6h36v24h-36zM-16 27h32m-32 5h32"
        fill="none"
        stroke="currentColor"
      />
    </g>
  );
}
export function ProjectArt({
  id,
  stage = 0,
}: {
  id: CaseStudy["id"];
  stage?: number;
}) {
  const bars = Array.from(
    { length: 60 },
    (_, i) =>
      8 +
      Math.abs(Math.sin(i * 2.7 + stage) * Math.cos(i * 0.13 + stage * 0.4)) *
        53,
  );
  return (
    <svg
      viewBox="0 0 390 205"
      className="project-art"
      aria-label={
        {
          violet: "Illustration of connected URL assessment stages",
          syshealth: "Synthetic component telemetry graph",
          "voice-assistant": "Illustrative avatar wireframe and voice waveform",
          "few-shot": "Schematic bottle inspection with bounding boxes",
        }[id]
      }
      role="img"
    >
      <g stroke="currentColor" opacity=".15" strokeWidth=".7">
        {Array.from({ length: 19 }, (_, i) => (
          <path key={i} d={"M" + i * 23 + " 0v205"} />
        ))}
        {Array.from({ length: 10 }, (_, i) => (
          <path key={i} d={"M0 " + i * 23 + "h390"} />
        ))}
      </g>
      {id === "violet" && (
        <g fill="none" stroke="currentColor">
          <g opacity=".47">
            {Array.from({ length: 12 }, (_, i) => {
              const a = (i * Math.PI) / 6,
                xx = 195 + Math.cos(a) * 145,
                yy = 100 + Math.sin(a) * 84;
              return (
                <g key={i}>
                  <path
                    d={
                      "M195 100 L" +
                      xx +
                      " " +
                      yy +
                      " h" +
                      (xx > 195 ? 34 : -34)
                    }
                  />
                  <circle cx={xx} cy={yy} r="3" fill="currentColor" />
                </g>
              );
            })}
          </g>
          <circle cx="195" cy="100" r="63" strokeDasharray="2 6" />
          <path
            d="m195 48 42 23v50l-42 24-42-24V71z"
            fill="var(--diagram-fill, var(--sand))"
          />
          <path
            d="m195 67 23 9v21c0 19-23 31-23 31s-23-12-23-31V76z"
            strokeWidth="2"
          />
          <path d="m185 96 7 8 14-18" strokeWidth="3" />
        </g>
      )}
      {id === "syshealth" && (
        <g fill="none" stroke="currentColor">
          <path d="M15 154H375" strokeDasharray="2 4" />
          {[0, 1, 2].map((j) => (
            <path
              key={j}
              opacity={1 - j * 0.26}
              strokeWidth={2 - j * 0.4}
              d={Array.from(
                { length: 92 },
                (_, i) =>
                  (i ? "L" : "M") +
                  (i * 4 + 12) +
                  " " +
                  (94 +
                    j * 25 -
                    Math.abs(Math.sin(i * 0.081 + stage * 0.43 + j)) *
                      Math.abs(Math.sin(i * 0.93 + j)) *
                      55 -
                    Math.sin(i * 0.3) * 11),
              ).join(" ")}
            />
          ))}
          <circle cx="280" cy="97" r="6" />
          <text x="16" y="23">
            SENSOR HISTORY
          </text>
        </g>
      )}
      {id === "voice-assistant" && (
        <g stroke="currentColor" fill="none">
          {bars.map((v, i) => (
            <path
              key={i}
              d={"M" + (12 + i * 6.2) + " " + (141 - v / 2) + "v" + v}
              opacity=".55"
            />
          ))}
          <g transform="translate(195 83)">
            <path
              d="m-31-33 18-15h29l20 17-1 38-23 30h-20l-24-28z"
              fill="var(--diagram-fill, var(--sand))"
            />
            <path d="m-31-33 18 15 29-30-4 34 24-17M-32 9l19-27 12 21 13-17 23 21M-32 9l31-6 36 4m-36-4-7 34m7-34 13 34m-43-70 8 42 18 14 21-14 8-40" />
          </g>
        </g>
      )}
      {id === "few-shot" && (
        <g>
          {[75, 194, 313].map((x, i) => (
            <g key={x}>
              <Bottle x={x} y={101} scale={1.27} />
              {i < 2 && (
                <rect
                  x={x - 13}
                  y="36"
                  width="26"
                  height="9"
                  rx="2"
                  fill="currentColor"
                />
              )}
              <rect
                x={x - 39}
                y="33"
                width="78"
                height="128"
                fill="none"
                stroke={
                  i === 2
                    ? "var(--diagram-highlight, var(--deep-red))"
                    : "currentColor"
                }
                strokeDasharray={i === 2 ? "0" : "5 3"}
              />
              <text x={x - 36} y="183">
                {["BASE", "BASE", "NOVEL"][i]}
              </text>
            </g>
          ))}
          <path
            d={"M12 " + (65 + stage * 17) + "H378"}
            stroke="currentColor"
            strokeWidth="2"
          />
        </g>
      )}
    </svg>
  );
}
function Demo({ project: p }: { project: CaseStudy }) {
  const [stage, setStage] = useState(0),
    [running, run] = useState(false),
    [shots, setShots] = useState(5);
  useEffect(() => {
    if (!running) return;
    const timeout = setTimeout(() => {
      if (stage >= p.architecture.length - 1) run(false);
      else setStage(stage + 1);
    }, 590);
    return () => clearTimeout(timeout);
  }, [running, stage, p]);
  return (
    <div className="demo">
      <div className="demo-label mono">
        <span className="signal" /> ILLUSTRATIVE SIMULATION
      </div>
      <ProjectArt id={p.id} stage={stage} />
      <div className="sample mono">
        {sample[p.id]}
        {p.id === "few-shot" && " / " + shots + " shots"}
      </div>
      <p className="demo-explanation">
        {
          {
            violet: [
              "A reserved example address enters the demonstration.",
              "The sequence groups illustrative URL features.",
              "Domain, certificate and classifier stages contribute signals.",
              "The example assessment collects the signals into an explanation.",
              "Sample outcome: the reader sees an explanation alongside the link.",
            ],
            syshealth: [
              "Sample CPU 48 °C · GPU 43 °C · RAM 52% · Battery 84% · Storage 71% free.",
              "The chart shows an invented series of sensor readings.",
              "The estimator examines changes in component health over time.",
              "EDITH groups related samples for diagnostic review.",
              "Sample outcome: review the cooling trend before scheduling maintenance.",
            ],
            "voice-assistant": [
              "A sample question asks how retrieval works.",
              "The retriever selects illustrative document passages.",
              "The response stage uses the retrieved passage as context.",
              "A synthetic waveform illustrates the speech stage.",
              "The abstract face illustrates where animation synchronizes with speech.",
            ],
            "few-shot": [
              "The line shows original bottle schematics.",
              "Familiar classes include cap, label and not-crumbled.",
              "The selected support set contains " +
                shots +
                " labeled examples per novel class.",
              "The detector adapts to no-cap and crumbled examples.",
              "The outlines illustrate class-wise evaluation. No model inference runs here.",
            ],
          }[p.id][stage]
        }
      </p>
      {p.id === "few-shot" && (
        <label className="shot-select">
          Examples per novel class{" "}
          <select
            value={shots}
            onChange={(e) => {
              setShots(Number(e.target.value));
              setStage(2);
            }}
          >
            {[1, 5, 10, 15].map((n) => (
              <option key={n}>{n}</option>
            ))}
          </select>
        </label>
      )}
      <ol className="flow">
        {p.architecture.map((v, i) => (
          <li key={v}>
            <button
              aria-current={i === stage ? "step" : undefined}
              onClick={() => {
                run(false);
                setStage(i);
              }}
            >
              {v}
            </button>
          </li>
        ))}
      </ol>
      <div className="demo-controls">
        <button
          className="btn secondary"
          onClick={() => {
            setStage(0);
            run(true);
          }}
        >
          <Icon name="play" size={15} />
          {running ? "Replay sequence" : "Run sequence"}
        </button>
        <output aria-live="polite">
          {stage + 1} / {p.architecture.length} · {p.architecture[stage]}
        </output>
      </div>
    </div>
  );
}
type OpenCase = { index: number; tab: "case" | "architecture" };
function CaseDialog({
  selected,
  onClose,
}: {
  selected: OpenCase;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null),
    p = projects[selected.index],
    [tab, setTab] = useState(selected.tab);
  useEffect(() => {
    const dialog = ref.current!,
      trigger = document.activeElement as HTMLElement;
    dialog.showModal();
    document.body.classList.add("modal-open");
    return () => {
      dialog.close();
      document.body.classList.remove("modal-open");
      trigger?.focus({ preventScroll: true });
    };
  }, []);
  return (
    <dialog
      ref={ref}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="case-dialog"
      data-project={p.id}
      aria-labelledby="case-title"
    >
      <div className="dialog-inner">
        <div className="dialog-top">
          <span className="mono">{p.chapter.toUpperCase()}</span>
          <button
            className="icon-btn"
            onClick={onClose}
            autoFocus
            aria-label="Close case study"
          >
            <Icon name="close" />
          </button>
        </div>
        <header className="case-cover">
          <div className="case-figure">
            <ProjectArt id={p.id} />
          </div>
          <h2 id="case-title">{p.title}</h2>
        </header>
        <div className="switches">
          <button aria-pressed={tab === "case"} onClick={() => setTab("case")}>
            Case study
          </button>
          <button
            aria-pressed={tab === "architecture"}
            onClick={() => setTab("architecture")}
          >
            Architecture
          </button>
        </div>
        {tab === "architecture" ? (
          <Demo project={p} />
        ) : (
          <div className="case-copy">
            <h3>Problem</h3>
            <p>{p.problem}</p>
            <h3>Solution</h3>
            <p>{p.solution}</p>
            <h3>System capabilities</h3>
            <ul>
              {p.features.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
            <h3>My contribution</h3>
            <p>{p.contribution}</p>
            <div className="tags">
              {p.stack.map((s) => (
                <span key={s}>{s}</span>
              ))}
            </div>
            <p className="status">{p.status}</p>
          </div>
        )}
        <a className="text-link" href={p.repo} target="_blank" rel="noreferrer">
          <Icon name="github" />
          View GitHub repository
        </a>
      </div>
    </dialog>
  );
}
function Slide({
  p,
  index,
  onOpen,
  hidden,
}: {
  p: CaseStudy;
  index: number;
  onOpen: (s: OpenCase) => void;
  hidden: boolean;
}) {
  return (
    <article className="work-slide" aria-hidden={hidden || undefined}>
      <button
        className="work-visual"
        id={"figure-" + p.id}
        tabIndex={hidden ? -1 : 0}
        aria-label={"Open " + p.shortName + " case study"}
        onClick={() => onOpen({ index, tab: "case" })}
      >
        <div className="visual-meta mono">
          <span>PROJECT {String(index + 1).padStart(2, "0")}</span>
          <span>{p.shortName}</span>
        </div>
        <ProjectArt id={p.id} />
      </button>
      <div className="work-info">
        <div className="section-kicker">{p.chapter}</div>
        <h3>
          <button
            className="project-title"
            tabIndex={hidden ? -1 : 0}
            onClick={() => onOpen({ index, tab: "case" })}
          >
            {p.title}
          </button>
        </h3>
        <p>{p.solution}</p>
        <div className="tags">
          {p.stack.slice(0, 4).map((v) => (
            <span key={v}>{v}</span>
          ))}
        </div>
        <div className="work-links">
          <button
            tabIndex={hidden ? -1 : 0}
            className="btn secondary"
            onClick={() => onOpen({ index, tab: "case" })}
          >
            View case study
          </button>
          <button
            tabIndex={hidden ? -1 : 0}
            className="text-link"
            onClick={() => onOpen({ index, tab: "architecture" })}
          >
            <Icon name="net" />
            Explore architecture
          </button>
        </div>
        <a
          tabIndex={hidden ? -1 : 0}
          className="repo-link"
          href={p.repo}
          target="_blank"
          rel="noreferrer"
        >
          <Icon name="github" size={15} />
          GitHub repository
        </a>
      </div>
    </article>
  );
}
export function Projects() {
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const ref = useRef<HTMLElement>(null),
    [active, setActive] = useState(0),
    [pinned, pin] = useState(false),
    [selected, open] = useState<OpenCase | null>(null);
  useEffect(() => {
    const sync = () => {
      const route = projectRoute();
      const index = projects.findIndex((p) => p.id === route?.[1]);
      if (index < 0) {
        open(null);
        return;
      }
      setActive(index);
      open({ index, tab: route?.[2] ? "architecture" : "case" });
    };
    sync();
    window.addEventListener("portfolio-route", sync);
    return () => window.removeEventListener("portfolio-route", sync);
  }, []);
  useEffect(() => {
    const mq = matchMedia(
      "(min-width:960px) and (min-height:680px) and (prefers-reduced-motion:no-preference)",
    );
    const sync = () => pin(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);
  useEffect(() => {
    if (!pinned) return;
    const scroll = () => {
      const r = ref.current!.getBoundingClientRect(),
        len = r.height - innerHeight + 64;
      setActive(Math.round(3 * Math.max(0, Math.min(1, (64 - r.top) / len))));
    };
    scroll();
    window.addEventListener("scroll", scroll, { passive: true });
    window.addEventListener("resize", scroll);
    return () => {
      window.removeEventListener("scroll", scroll);
      window.removeEventListener("resize", scroll);
    };
  }, [pinned]);
  function go(i: number) {
    if (i < 0 || i > 3) return;
    setActive(i);
    if (pinned) {
      const b = ref.current!.getBoundingClientRect();
      window.scrollTo({
        top:
          window.scrollY + b.top - 64 + (i / 3) * (b.height - innerHeight + 64),
        behavior: "instant",
      });
    }
  }
  return (
    <section ref={ref} id="work" className="projects">
      <div className="work-sticky">
        <div className="wrap">
          <div className="work-head">
            <Heading lines={["Selected work."]} />
            <div className="project-controls">
              <button
                className="icon-btn"
                aria-label="Previous project"
                disabled={active === 0}
                onClick={() => go(active - 1)}
              >
                <Icon name="prev" />
              </button>
              <span className="mono" aria-live="polite">
                0{active + 1} / 04
              </span>
              <button
                className="icon-btn"
                aria-label="Next project"
                disabled={active === 3}
                onClick={() => go(active + 1)}
              >
                <Icon name="next" />
              </button>
            </div>
          </div>
          <div
            className="work-window"
            onTouchStart={(e) => {
              touchStart.current = {
                x: e.touches[0].clientX,
                y: e.touches[0].clientY,
              };
            }}
            onTouchEnd={(e) => {
              const start = touchStart.current;
              if (!start || pinned) return;
              const dx = e.changedTouches[0].clientX - start.x,
                dy = e.changedTouches[0].clientY - start.y;
              if (Math.abs(dx) > 52 && Math.abs(dx) > Math.abs(dy) * 1.5)
                go(active + (dx < 0 ? 1 : -1));
              touchStart.current = null;
            }}
          >
            <div
              className="work-track"
              style={{ transform: "translateX(-" + active * 100 + "%)" }}
            >
              {projects.map((p, i) => (
                <Slide
                  key={p.id}
                  p={p}
                  index={i}
                  hidden={i !== active}
                  onOpen={(value) =>
                    navigate(
                      "#project/" +
                        projects[value.index].id +
                        (value.tab === "architecture" ? "/architecture" : ""),
                    )
                  }
                />
              ))}
            </div>
          </div>
          <div className="work-index">
            {projects.map((p, i) => (
              <button
                key={p.id}
                onClick={() => go(i)}
                aria-current={i === active ? "true" : undefined}
              >
                <span className="mono">0{i + 1}</span>
                {p.shortName}
              </button>
            ))}
          </div>
        </div>
      </div>
      {selected && <CaseDialog selected={selected} onClose={closeProject} />}
    </section>
  );
}
