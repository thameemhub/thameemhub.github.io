import { useEffect, useRef, useState } from "react";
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
    const timer = setTimeout(() => set(false), 3650);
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
        <img src="/mark.svg" alt="" />
        <span className="mono red">MTS / PORTFOLIO</span>
        <strong>
          {contact.name
            .toUpperCase()
            .split(" ")
            .map((s, i) => (
              <span key={s} aria-label={s} className="intro-word">
                {[...s].map((letter, j) => (
                  <b
                    aria-hidden="true"
                    key={j}
                    style={{ animationDelay: 0.8 + i * 0.18 + j * 0.037 + "s" }}
                  >
                    {letter}
                  </b>
                ))}{" "}
              </span>
            ))}
        </strong>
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
export function Cursor() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const mq = matchMedia(
      "(pointer:fine) and (hover:hover) and (prefers-reduced-motion:no-preference)",
    );
    const el = ref.current;
    if (!el || !mq.matches) return;
    const tails = Array.from(
      el.querySelectorAll<HTMLElement>(".cursor-thread"),
    );
    const history = Array.from({ length: 5 }, () => ({ x: 0, y: 0 }));
    let magnet: HTMLElement | null = null;
    function release() {
      if (magnet) {
        magnet.style.translate = "";
        magnet = null;
      }
    }
    let started = false,
      raf = 0,
      x = 0,
      y = 0;
    function draw() {
      raf = 0;
      let lastX = x,
        lastY = y,
        distance = 0;
      tails.forEach((t, i) => {
        const p = history[i];
        p.x += (lastX - p.x) * 0.4;
        p.y += (lastY - p.y) * 0.4;
        const dx = lastX - p.x,
          dy = lastY - p.y,
          sz = Math.hypot(dx, dy);
        distance += sz;
        t.style.transform =
          "translate(" +
          (p.x - x) +
          "px," +
          (p.y - y) +
          "px) rotate(" +
          Math.atan2(dy, dx) +
          "rad) scaleX(" +
          Math.min(sz, 32) +
          ")";
        lastX = p.x;
        lastY = p.y;
      });
      if (distance > 1) raf = requestAnimationFrame(draw);
    }
    const move = (e: PointerEvent) => {
      const t = e.target;
      if (!(t instanceof Element) || e.pointerType !== "mouse") return;
      const target = t.closest<HTMLElement>(
        "a.btn,.connect-top,.work-links button",
      );
      if (target !== magnet) {
        release();
        magnet = target;
      }
      if (magnet) {
        const r = magnet.getBoundingClientRect();
        magnet.style.translate =
          (e.clientX - r.left - r.width / 2) * 0.045 +
          "px " +
          (e.clientY - r.top - r.height / 2) * 0.08 +
          "px";
      }
      const native = !!t.closest(
        "input,textarea,select,[contenteditable],p,h1,h2,h3,blockquote,dialog",
      );
      document.documentElement.classList.toggle("custom-pointer", !native);
      el.style.opacity = native ? "0" : "1";
      x = e.clientX;
      y = e.clientY;
      if (!started) {
        history.forEach((p) => {
          p.x = x;
          p.y = y;
        });
        started = true;
      }
      el.style.transform = "translate(" + x + "px," + y + "px)";
      el.classList.toggle("hover", !!t.closest("a,button,summary,img"));
      if (!raf) raf = requestAnimationFrame(draw);
    };
    const hide = () => {
      release();
      el.style.opacity = "0";
      document.documentElement.classList.remove("custom-pointer");
    };
    const click = () => {
      el.animate(
        [{ filter: "drop-shadow(0 0 9px #f33)" }, { filter: "none" }],
        350,
      );
      el.querySelector(".pulse")?.animate(
        [
          { transform: "scale(.3)", opacity: 1 },
          { transform: "scale(3)", opacity: 0 },
        ],
        380,
      );
    };
    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerleave", hide);
    window.addEventListener("blur", hide);
    window.addEventListener("pointerdown", click);
    return () => {
      cancelAnimationFrame(raf);
      hide();
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", hide);
      window.removeEventListener("blur", hide);
      window.removeEventListener("pointerdown", click);
    };
  }, []);
  return (
    <div ref={ref} className="custom-cursor" aria-hidden="true">
      {[0, 1, 2, 3, 4].map((i) => (
        <i key={i} className="cursor-thread" />
      ))}
      <i className="pulse" />
      <img src="/mark.svg" alt="" />
    </div>
  );
}
