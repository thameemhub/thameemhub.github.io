import { useState } from "react";
import { Icon } from "./icons";
import { contact } from "./content";
export type DocumentsAvailable = { resume: boolean; cv: boolean };
export function docLink(type: "resume" | "cv", available: DocumentsAvailable) {
  return available[type]
    ? "/documents/" + type + ".pdf"
    : "mailto:" +
        contact.email +
        "?subject=" +
        encodeURIComponent(
          "Portfolio " + (type === "cv" ? "CV" : "resume") + " request",
        );
}
export function Hero({ documents }: { documents: DocumentsAvailable }) {
  const [darkroom, setDarkroom] = useState(false);
  return (
    <section id="home" className="hero">
      <div className="cover wrap">
        <div className="cover-dateline">
          <span>AI &amp; Data Science</span>
          <span>Chennai, India</span>
        </div>
        <h1 className="cover-name" aria-label={contact.name}>
          <span>Thameem</span> <em>Sulthan</em>
          <b aria-hidden="true">.</b>
        </h1>
        <div className="cover-spread">
          <figure
            className="portrait-plate"
            data-darkroom={darkroom || undefined}
          >
            <div className="portrait-frame" id="portrait-exposure">
              <div className="darkroom-print" aria-hidden="true">
                <div className="exposure-light" />
              </div>
              <svg
                className="portrait-thread"
                viewBox="0 0 400 465"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <g fill="none" stroke="currentColor" strokeWidth=".85">
                  <path d="M404 -4 10 145 M404 -4 160 257 M404 -4 330 325 M404 -4 407 262" />
                  <path d="M318 29 Q329 44 350 54 Q369 61 386 77 M241 59 Q262 91 302 105 Q333 115 366 160 M143 96 Q179 147 243 168 Q310 191 349 244" />
                </g>
                <path
                  className="thread-ink"
                  pathLength="1"
                  d="M404 -4 241 59 Q262 91 302 105"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                />
              </svg>
              <div className="portrait-subject">
                <img
                  src="/images/portrait.webp"
                  srcSet="/images/portrait-small.webp 448w, /images/portrait.webp 660w"
                  sizes="(max-width:700px) 94vw, 48vw"
                  width="660"
                  height="660"
                  loading="eager"
                  alt="Mohammed Thameem Sulthan M in a black blazer and white shirt"
                />
              </div>
            </div>
            <figcaption className="portrait-caption">
              <span className="print-signature" aria-hidden="true">
                M. Thameem Sulthan
              </span>
              <button
                type="button"
                aria-pressed={darkroom}
                aria-controls="portrait-exposure"
                onClick={() => setDarkroom(!darkroom)}
              >
                <span className="exposure-icon" aria-hidden="true">
                  ◐
                </span>{" "}
                Darkroom
              </button>
            </figcaption>
          </figure>
          <div className="cover-story">
            <div className="cover-byline">{contact.name}</div>
            <h2>
              Building <em>intelligence.</em>
            </h2>
            <div className="cover-note">Beyond the ordinary.</div>
            <p>
              I study AI &amp; Data Science in Chennai. My work explores how
              detectors learn from scarce examples and how assistants find
              evidence in documents.
            </p>
            <div className="hero-actions">
              <a className="btn primary" href="#work">
                <Icon name="layers" />
                Explore my work
              </a>
              <a
                className="btn secondary"
                href={docLink("resume", documents)}
                download={
                  documents.resume ? "Thameem-Sulthan-Resume.pdf" : undefined
                }
              >
                <Icon name="download" />
                {documents.resume ? "Download resume" : "Request resume"}
              </a>
            </div>
            <div className="hero-minor">
              <a
                href={docLink("cv", documents)}
                download={documents.cv ? "Thameem-Sulthan-CV.pdf" : undefined}
              >
                {documents.cv ? "Download CV" : "Request CV"}
              </a>
              <i />
              <a href="#contact">Connect with me</a>
            </div>
          </div>
        </div>
      </div>
      <div className="hero-foot wrap">
        <a href="#about" className="scroll">
          <span className="scroll-icon">
            <i />
          </span>{" "}
          SCROLL TO EXPLORE
        </a>
        <span className="hero-foot-line" />
        <span className="home-location">Chennai, India</span>
        <div className="socials">
          <a
            href={contact.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub profile"
          >
            <Icon name="github" size={17} />
          </a>
          <a
            href={contact.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn profile"
          >
            <Icon name="linkedin" size={17} />
          </a>
          <a href={"mailto:" + contact.email} aria-label="Email Thameem">
            <Icon name="mail" size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}
