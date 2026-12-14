import { gsap } from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { flushSync } from "react-dom";

const ease = "editorial";
gsap.registerPlugin(CustomEase);
CustomEase.create(ease, "0.76,0,0.24,1");
export const quiet = () =>
  matchMedia("(prefers-reduced-motion: reduce)").matches;
type Entry = { step: number; y: number; project: boolean };
const entry = (): Entry =>
  history.state?.portfolio ?? { step: 0, y: scrollY, project: false };
let last = 0;
let sequence = 0;
let flight: ViewTransition | undefined;
export const projectRoute = () =>
  /^#project\/([\w-]+)(?:\/(architecture))?$/.exec(location.hash);
export function navigate(hash: string) {
  const target = document.getElementById(hash.slice(1));
  if (hash === location.hash) {
    target?.scrollIntoView({ behavior: "instant" });
    return;
  }
  const old = entry();
  history.replaceState(
    { ...history.state, portfolio: { ...old, y: scrollY } },
    "",
  );
  history.pushState(
    {
      portfolio: {
        step: old.step + 1,
        y: scrollY,
        project: hash.startsWith("#project/"),
      },
    },
    "",
    hash,
  );
  runRoute(false);
}
export function closeProject() {
  if (entry().project && entry().step > 0) history.back();
  else navigate("#work");
}
function runRoute(pop: boolean) {
  const id = ++sequence,
    state = entry(),
    match = projectRoute();
  const before = document.querySelector<HTMLElement>(".case-dialog");
  const key = match?.[1] ?? before?.dataset.project;
  const origin = key ? document.getElementById("figure-" + key) : null;
  const oldFigure = before ?? origin;
  const rect = origin?.getBoundingClientRect();
  const dir = state.step < last ? "back" : "forward";
  last = state.step;
  flight?.skipTransition();
  const root = document.documentElement;
  root.dataset.travel = key ? "project" : dir;
  if (oldFigure) oldFigure.style.viewTransitionName = "folio-sheet";
  const change = () => {
    if (id !== sequence) return;
    if (oldFigure) oldFigure.style.viewTransitionName = "";
    flushSync(() => window.dispatchEvent(new Event("portfolio-route")));
    const panel = document.querySelector<HTMLElement>(".case-dialog");
    const nextFigure = panel ?? origin;
    if (nextFigure && key) nextFigure.style.viewTransitionName = "folio-sheet";
    if (!match) {
      const target = document.getElementById(location.hash.slice(1) || "home");
      if (pop && (before || !location.hash)) window.scrollTo({ top: state.y, behavior: "instant" });
      else target?.scrollIntoView({ behavior: "instant" });
      if (!before && target) {
        target.setAttribute("tabindex", "-1");
        target.focus({ preventScroll: true });
      }
    }
  };
  const clean = () => {
    if (id !== sequence) return;
    delete root.dataset.travel;
    document
      .querySelectorAll<HTMLElement>('[style*="folio-sheet"]')
      .forEach((el) => (el.style.viewTransitionName = ""));
    flight = undefined;
  };
  if (!quiet() && document.startViewTransition) {
    flight = document.startViewTransition(change);
    flight.finished.finally(clean);
  } else {
    change();
    if (!quiet()) {
      const target =
        document.querySelector<HTMLElement>(".case-dialog") ??
        document.getElementById(location.hash.slice(1));
      if (match && target && rect)
        gsap.from(target, {
          clipPath:
            "inset(" +
            Math.max(0, rect.top) +
            "px " +
            Math.max(0, innerWidth - rect.right) +
            "px " +
            Math.max(0, innerHeight - rect.bottom) +
            "px " +
            Math.max(0, rect.left) +
            "px)",
          duration: 0.85,
          ease,
          clearProps: "clipPath",
        });
      else if (target)
        gsap.from(target, {
          xPercent: dir === "back" ? -12 : 12,
          duration: 0.85,
          ease,
          clearProps: "transform",
        });
    }
    clean();
  }
}
export function mountMotion() {
  last = entry().step;
  const restore = history.scrollRestoration;
  history.scrollRestoration = "manual";
  const pop = () => runRoute(true);
  const click = (e: MouseEvent) => {
    if (
      e.defaultPrevented ||
      e.button ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey
    )
      return;
    const a = (e.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
    if (!a || !document.getElementById(a.hash.slice(1))) return;
    e.preventDefault();
    navigate(a.hash);
  };
  window.addEventListener("popstate", pop);
  document.addEventListener("click", click);
  let prev = scrollY,
    direction = 1;
  const scroll = () => {
    if (scrollY !== prev) direction = scrollY > prev ? 1 : -1;
    prev = scrollY;
  };
  window.addEventListener("scroll", scroll, { passive: true });
  const context = gsap.context(() => {});
  const observer = new IntersectionObserver(
    (entries) => {
      if (quiet() || rootTravelling()) return;
      context.add(() =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const wrap = e.target.firstElementChild;
          if (!wrap) return;
          gsap.fromTo(
            wrap,
            { y: direction * 22 },
            {
              y: 0,
              duration: 0.7,
              ease,
              overwrite: true,
              clearProps: "transform",
            },
          );
          gsap.fromTo(
            wrap.querySelectorAll(".line-inner"),
            { yPercent: 105 },
            {
              yPercent: 0,
              duration: 0.7,
              stagger: 0.08,
              ease,
              overwrite: true,
              clearProps: "transform",
            },
          );
        }),
      );
    },
    { threshold: 0 },
  );
  document
    .querySelectorAll(".section-block")
    .forEach((el) => observer.observe(el));
  return () => {
    observer.disconnect();
    context.revert();
    flight?.skipTransition();
    history.scrollRestoration = restore;
    window.removeEventListener("scroll", scroll);
    window.removeEventListener("popstate", pop);
    document.removeEventListener("click", click);
  };
}
function rootTravelling() {
  return !!document.documentElement.dataset.travel;
}
