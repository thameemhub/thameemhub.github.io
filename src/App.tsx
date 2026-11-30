import documentAvailability from "../public/documents/availability.json";
import { useEffect, useRef, useState } from "react";
import type { MouseEvent, ReactNode } from "react";
import {
  contact,
  experience,
  education,
  certifications,
  achievements,
  leadership,
  research,
  type RecordEntry,
} from "./content";
import { Hero, docLink, type DocumentsAvailable } from "./Hero";
import { Skills } from "./Skills";
import { Projects, ProjectArt } from "./Projects";
import { Icon } from "./icons";
const nav = [
  ["home", "Home"],
  ["about", "About"],
  ["work", "Work"],
  ["research", "Research"],
  ["experience", "Experience"],
];
function navigateSection(event: MouseEvent<HTMLElement>) {
  const link = (event.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
  if (!link || event.button !== 0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
  const section = document.getElementById(link.hash.slice(1));
  if (!section || !document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if (Math.abs(section.getBoundingClientRect().top) < innerHeight) return;
  event.preventDefault();
  document.startViewTransition(() => {
    if (location.hash !== link.hash) history.pushState(null, "", link.hash);
    section.scrollIntoView({behavior:"instant",block:"start"});
    section.setAttribute("tabindex","-1");
    section.focus({preventScroll:true});
  });
}
function Header() {
  const [open, setOpen] = useState(false),
    [current, select] = useState("home"),
    progress = useRef<HTMLDivElement>(null);
  useEffect(() => {
    function update() {
      let id = "home";
      for (const [key] of nav) {
        if (
          (document.getElementById(key)?.getBoundingClientRect().top ??
            Infinity) <= 150
        )
          id = key;
      }
      if (
        (document.getElementById("contact")?.getBoundingClientRect().top ??
          Infinity) <
        innerHeight * 0.65
      )
        id = "contact";
      select(id);
      progress.current?.style.setProperty(
        "--progress",
        String(
          window.scrollY /
            Math.max(1, document.documentElement.scrollHeight - innerHeight),
        ),
      );
    }
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  useEffect(() => {
    if (!open) return;
    const close = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        document.getElementById("menu-trigger")?.focus();
      }
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [open]);
  return (
    <>
      <a href="#main" className="skip">
        Skip to content
      </a>
      <header className="top" onClick={navigateSection}>
        <div className="wrap nav-wrap">
          <a className="brand" href="#home" aria-label="Thameem. Personal portfolio home">
            <img src="/mark.svg" width="38" height="38" alt="" />
            <span>
              THAMEEM<span className="brand-dot">.</span>
            </span>
          </a>
          <nav
            className={open ? "navlinks open" : "navlinks"}
            id="main-nav"
            aria-label="Primary navigation"
          >
            {nav.map(([id, title]) => (
              <a
                key={id}
                href={"#" + id}
                aria-current={current === id ? "location" : undefined}
                onClick={() => setOpen(false)}
              >
                {title}
              </a>
            ))}
          </nav>
          <a
            className="connect-top"
            href="#contact"
            onClick={() => setOpen(false)}
          >
            Let’s connect
          </a>
          <button
            id="menu-trigger"
            className="menu-toggle icon-btn"
            aria-expanded={open}
            aria-controls="main-nav"
            aria-label={open ? "Close navigation" : "Open navigation"}
            onClick={() => setOpen(!open)}
          >
            <Icon name={open ? "close" : "menu"} />
          </button>
        </div>
      </header>
      <div className="page-progress" ref={progress} aria-hidden="true">
        <i />
      </div>
    </>
  );
}
function SectionKicker({ children }: { children: ReactNode }) {
  return (
    <div className="section-kicker">
      <i />
      {children}
    </div>
  );
}
function Profile() {
  const profile = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!profile.current || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("profile-visible");
        observer.unobserve(entry.target);
      }
    }, { rootMargin: "0px 0px -5% 0px" });
    profile.current.querySelectorAll("[data-profile-reveal]").forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);
  return (
    <section ref={profile} id="about" className="about section-block">
      <div className="wrap">
        <SectionKicker>About me</SectionKicker>
        <div className="about-layout">
          <h2 className="section-title" data-profile-reveal>
            <b>Research mindset.</b>{" "}
            <em>Engineering practice.</em>
          </h2>
          <div>
            <p className="lead" data-profile-reveal>
              I study AI &amp; Data Science at St. Joseph’s College of
              Engineering in Chennai.
            </p>
            <p className="body-copy" data-profile-reveal>
              My work connects research questions with working software. I’m
              exploring how vision models learn from scarce examples, how
              assistants ground their answers in documents, and how predictive
              systems support everyday decisions.
            </p>
            <p className="body-copy" data-profile-reveal>
              Through internships and student ambassador work, I’m learning to
              build these systems and explain them to the people who use them.
            </p>
          </div>
        </div>
        <blockquote data-profile-reveal>
          “Intelligence is not just about learning patterns. It is about
          connecting ideas and turning them into meaningful solutions.”
        </blockquote>
      </div>
    </section>
  );
}
function Research() {
  return (
    <section id="research" className="research section-block">
      <div className="wrap">
        <SectionKicker>Research &amp; innovation</SectionKicker>
        <h2 className="section-title">
          In the lab<span>.</span>
        </h2>
        <div className="research-layout">
          <div className="research-fig">
            <div className="mono">INDUSTRIAL INSPECTION / SCHEMATIC</div>
            <ProjectArt index={3} />
            <div className="pipeline mono">
              {[
                "Dataset",
                "Base training",
                "Adaptation",
                "Evaluation",
                "Analysis",
              ].map((s) => (
                <span key={s}>{s}</span>
              ))}
            </div>
          </div>
          <div>
            <div className="status">
              <span className="signal" />
              {research.status}
            </div>
            <h3>{research.title}</h3>
            <p>{research.description}</p>
            <a
              href={research.notebook}
              target="_blank"
              rel="noreferrer"
              className="text-link"
            >
              <Icon name="file" />
              Read the experiment notebook
            </a>
          </div>
        </div>
        <details className="patent">
          <summary>
            {research.patent.title}
            <Icon name="plus" />
          </summary>
          <p>{research.patent.description}</p>
          <a
            href={research.patent.source}
            className="text-link"
            target="_blank"
            rel="noreferrer"
          >
            Official patent journal entry
          </a>
        </details>
      </div>
    </section>
  );
}
function Timeline({ items }: { items: RecordEntry[] }) {
  return (
    <ol className="timeline">
      {items.map((row) => (
        <li key={row.title + row.organization}>
          <span className="period-label mono">
            {row.period || row.organization}
          </span>
          <div>
            <h3>{row.title}</h3>
            <strong>{row.organization}</strong>
            <p>{row.description}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
function Background() {
  return (
    <section id="experience" className="background section-block">
      <div className="wrap">
        <SectionKicker>Professional experience</SectionKicker>
        <div className="record-layout">
          <div>
            <h2 className="section-title">
              Field notes<span>.</span>
            </h2>
            <p className="body-copy">
              Three internships across industrial hardware, machine learning and
              applied AI.
            </p>
          </div>
          <Timeline items={experience} />
        </div>
        <div className="record-archive">
          {[
            ["Education", education],
            ["Certifications & training", certifications],
            ["Achievements & hackathons", achievements],
          ].map(([title, entries]) => (
            <details key={title as string}>
              <summary>
                {title as string}
                <Icon name="plus" />
              </summary>
              <Timeline items={entries as RecordEntry[]} />
            </details>
          ))}
        </div>
        <div className="ambassador">
          <div>
            <SectionKicker>
              Leadership &amp; ambassador activities
            </SectionKicker>
            <h3>{leadership[0].title}</h3>
            <p>{leadership[0].description}</p>
          </div>
          <div>
            <h4>
              {leadership[1].organization} {leadership[1].title}
            </h4>
            <p>{leadership[1].description}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
function Documents({ available }: { available: DocumentsAvailable }) {
  return (
    <section className="documents section-block" id="documents">
      <div className="wrap">
        <SectionKicker>Professional documents</SectionKicker>
        <h2 className="section-title">
          Résumé &amp; CV<span>.</span>
        </h2>
        <div className="doc-list">
          {(["resume", "cv"] as const).map((t) => (
            <div key={t} className="doc-row">
              <Icon name="file" size={28} />
              <div>
                <h3>
                  {t === "cv" ? "Curriculum vitae" : "Professional résumé"}
                </h3>
                <span className="mono">
                  {available[t] ? "PDF DOCUMENT" : "AVAILABLE BY EMAIL"}
                </span>
              </div>
              <div className="doc-actions">
                {available[t] ? (
                  <>
                    <a
                      href={docLink(t, available)}
                      target="_blank"
                      rel="noreferrer"
                      className="text-link"
                    >
                      <Icon name="eye" />
                      View {t === "cv" ? "CV" : "resume"}
                    </a>
                    <a
                      className="btn secondary"
                      href={docLink(t, available)}
                      download={"Thameem-Sulthan-" + t + ".pdf"}
                    >
                      <Icon name="download" />
                      Download {t === "cv" ? "CV" : "resume"}
                    </a>
                  </>
                ) : (
                  <a className="btn secondary" href={docLink(t, available)}>
                    <Icon name="mail" />
                    Request by email
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
function Contact() {
  return (
    <section id="contact" className="contact section-block">
      <div className="wrap">
        <SectionKicker>Contact</SectionKicker>
        <h2 className="closing-title">
          EVERY CONNECTION
          <br />
          STARTS WITH A <em>CONVERSATION.</em>
        </h2>
        <p>
          For research collaborations, internships and conversations about
          applied AI.
        </p>
        <a className="contact-email" href={"mailto:" + contact.email}>
          <Icon name="mail" size={24} />
          {contact.email}
        </a>
        <div className="contact-links">
          <a href={contact.linkedin} target="_blank" rel="noreferrer">
            <Icon name="linkedin" />
            LinkedIn
          </a>
          <a href={contact.github} target="_blank" rel="noreferrer">
            <Icon name="github" />
            GitHub
          </a>
          <a href="#documents">
            <Icon name="file" />
            Résumé &amp; CV
          </a>
        </div>
      </div>
    </section>
  );
}
export default function App() {
  const docs: DocumentsAvailable = documentAvailability;
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          e.target.classList.toggle("in-view", e.isIntersecting);
          if (e.isIntersecting) e.target.classList.add("entered");
        }),
      { threshold: 0.05 },
    );
    document
      .querySelectorAll(".section-block,.work-sticky")
      .forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return (
    <>
      <Header />
      <main id="main">
        <Hero documents={docs} />
        <Profile />
        <Skills />
        <Projects />
        <Research />
        <Background />
        <Documents available={docs} />
        <Contact />
      </main>
      <footer className="footer">
        <div className="wrap">
          <span>© 2026 {contact.name}</span>
          <em>Learning Now and Leading Next!</em>
          <a href="#home">Back to top</a>
        </div>
      </footer>
    </>
  );
}
