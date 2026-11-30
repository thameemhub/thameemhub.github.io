import { useEffect, useState } from "react";
import { WebScene } from "./WebScene";
import { Icon } from "../icons";
import { contact } from "../content";
export function Intro() {
  const [show, set] = useState(() => {
    try {
      return (
        !location.hash &&
        !matchMedia("(prefers-reduced-motion: reduce)").matches &&
        !sessionStorage.getItem("mts-intro")
      );
    } catch {
      return false;
    }
  });
  useEffect(() => {
    if (!show) return;
    document.body.classList.add("intro-playing");
    try {
      sessionStorage.setItem("mts-intro", "1");
    } catch {
      /* session storage may be disabled */
    }
    const timer = setTimeout(() => set(false), 1850);
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") set(false);
    };
    window.addEventListener("keydown", key);
    return () => {
      document.body.classList.remove("intro-playing");
      document.body.classList.add("intro-complete");
      clearTimeout(timer);
      window.removeEventListener("keydown", key);
    };
  }, [show]);
  if (!show) return null;
  return (
    <div
      className="intro"
      role="dialog"
      aria-modal="true"
      aria-label="Portfolio introduction"
      onKeyDown={(e) => {
        if (e.key === "Tab") {
          e.preventDefault();
          e.currentTarget.querySelector("button")?.focus();
        }
      }}
    >
      <WebScene intro />
      <div className="intro-identity">
        <strong>{contact.name}</strong>
        <small className="mono">
          ARTIFICIAL INTELLIGENCE &amp; DATA SCIENCE
        </small>
      </div>
      <button className="skipintro" autoFocus onClick={() => set(false)}>
        Skip intro <Icon name="next" size={14} />
      </button>
    </div>
  );
}
