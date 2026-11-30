import { useEffect, useRef } from "react";
import { WebScene } from "./scene/WebScene";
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
  const art = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const host = art.current;
    if (!host || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0,
      visible = true;
    const position = () => {
      raf = 0;
      host.style.setProperty(
        "--scroll-shift",
        Math.min(1, Math.max(0, window.scrollY / host.offsetHeight)).toFixed(3),
      );
    };
    const scroll = () => {
      if (visible && !raf) raf = requestAnimationFrame(position);
    };
    const ob = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) scroll();
    });
    ob.observe(host);
    window.addEventListener("scroll", scroll, { passive: true });
    return () => {
      ob.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", scroll);
    };
  }, []);
  return (
    <section
      id="home"
      className="hero"
      onPointerMove={(e) => {
        if (
          e.pointerType !== "mouse" ||
          matchMedia("(prefers-reduced-motion: reduce)").matches
        )
          return;
        const r = e.currentTarget.getBoundingClientRect();
        art.current?.style.setProperty(
          "--dx",
          (e.clientX / r.width - 0.5) * 9 + "px",
        );
        art.current?.style.setProperty(
          "--tilt",
          (e.clientX / r.width - 0.5) * 1.6 + "deg",
        );
        art.current?.style.setProperty(
          "--dy",
          ((e.clientY - r.top) / r.height) * 5 - 2.5 + "px",
        );
      }}
    >
      <WebScene />
      <div className="hero-shade" />
      <div className="hero-body wrap" ref={art}>
        <div className="hero-text">
          <div className="eyebrow">
            <span /> AI ENGINEER PORTFOLIO
          </div>
          <h1>
            <span>BUILDING</span>
            <span>
              INTELLIGENCE<span className="period">.</span>
            </span>
          </h1>
          <div className="hero-script">Beyond the ordinary.</div>
          <p>
            I’m <strong>{contact.name}</strong>, an AI &amp; Data Science
            undergraduate exploring intelligent systems and applied research.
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
        <div className="portrait-world" aria-hidden="true">
          <div className="rings">
            <svg viewBox="0 0 500 500">
              <defs>
                <linearGradient id="ring">
                  <stop stopColor="#d24c3d" />
                  <stop offset=".55" stopColor="#572322" />
                  <stop offset="1" stopColor="#cd3936" />
                </linearGradient>
              </defs>
              <g fill="none" stroke="url(#ring)">
                <circle cx="250" cy="250" r="214" strokeWidth=".7" />
                <circle
                  cx="250"
                  cy="250"
                  r="225"
                  strokeWidth=".8"
                  strokeDasharray="127 12 12 28 63 7"
                />
                <circle
                  cx="250"
                  cy="250"
                  r="205"
                  strokeDasharray=".7 4"
                  strokeWidth="2"
                />
                <circle
                  cx="250"
                  cy="250"
                  r="234"
                  strokeDasharray="1 21"
                  strokeWidth="4"
                />
              </g>
              <g className="portrait-orbit">
                <g className="portrait-orbit-entry">
                  <path d="M250 25 A225 225 0 0 1 362.5 55.14" fill="none" stroke="url(#ring)" strokeWidth="2" />
                  <circle cx="362.5" cy="55.14" r="3" fill="#ff8a7d" />
                </g>
              </g>
            </svg>
          </div>
          <span className="crosshair cross-one" />
          <span className="crosshair cross-two" />
        </div>
        <div className="portrait-frame">
          <img
            src="/images/portrait.webp"
            srcSet="/images/portrait-small.webp 448w, /images/portrait.webp 660w"
            sizes="(max-width:700px) 90vw, 44vw"
            width="660"
            height="660"
            loading="eager"
            alt="Mohammed Thameem Sulthan M in a black blazer and white shirt"
          />
        </div>
        <div className="portrait-id">
          <span className="signal" />
          <span>CHENNAI, INDIA</span>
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
