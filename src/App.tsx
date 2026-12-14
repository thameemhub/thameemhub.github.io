import { Heading } from "./Heading";
import documentAvailability from "../public/documents/availability.json";
import { useEffect } from "react";
import type { ReactNode } from "react";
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
import { Header } from "./Header";
import { mountMotion } from "./motion";
function SectionKicker({ children }: { children: ReactNode }) {
  return (
    <div className="section-kicker">
      <i />
      {children}
    </div>
  );
}
function Profile() {
  return (
    <section id="about" className="about section-block">
      <div className="wrap">
        <SectionKicker>About me</SectionKicker>
        <div className="about-layout">
          <div>
            <Heading lines={["Research mindset.", "Engineering practice."]} />{" "}
            <blockquote>
              “Intelligence is not just about learning patterns. It is about
              connecting ideas and turning them into meaningful solutions.”
            </blockquote>
          </div>
          <div>
            <p className="lead">
              I study AI &amp; Data Science at St. Joseph’s College of
              Engineering in Chennai.
            </p>
            <p className="body-copy">
              My work connects research questions with working software. I’m
              exploring how vision models learn from scarce examples, how
              assistants ground their answers in documents, and how predictive
              systems support everyday decisions.
            </p>
            <p className="body-copy">
              Through internships and student ambassador work, I’m learning to
              build these systems and explain them to the people who use them.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
function Research() {
  return (
    <section id="research" className="research section-block">
      <div className="wrap">
        <SectionKicker>Research &amp; innovation</SectionKicker>
        <Heading lines={["In the lab."]} />
        <div className="research-layout">
          <div className="research-fig">
            <div className="mono">INDUSTRIAL INSPECTION / SCHEMATIC</div>
            <ProjectArt id="few-shot" />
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
            <Heading lines={["Field notes."]} />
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
        <Heading lines={["Résumé & CV."]} />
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
        <div className="contact-spread">
          <h2 className="closing-title">
            Every connection
            <br />
            starts with a <em>conversation.</em>
          </h2>
          <div className="contact-address">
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
        </div>
      </div>
    </section>
  );
}
export default function App() {
  const docs: DocumentsAvailable = documentAvailability;
  useEffect(mountMotion, []);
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
          <span className="signed-footer">
            <img src="/mark.svg" width="21" height="21" alt="" />© 2026{" "}
            {contact.name}
          </span>
          <em>Learning Now and Leading Next!</em>
          <a href="#home">Back to top</a>
        </div>
      </footer>
    </>
  );
}
