import { useRef, useState } from "react";
import { navigate, quiet } from "./motion";
import { Icon } from "./icons";
const sections = [
  ["home", "Home"],
  ["about", "About"],
  ["expertise", "Expertise"],
  ["work", "Work"],
  ["research", "Research"],
  ["experience", "Experience"],
  ["documents", "Résumé & CV"],
  ["contact", "Contact"],
];
export function Header() {
  const menu = useRef<HTMLDialogElement>(null);
  const openingScroll = useRef(0);
  const [open, setOpen] = useState(false);
  async function close(hash?: string) {
    const el = menu.current;
    if (!el?.open || el.dataset.closing) return;
    el.dataset.closing = "true";
    if (!quiet())
      await el.animate(
        [{ clipPath: "inset(0)" }, { clipPath: "inset(0 0 100% 0)" }],
        {
          duration: 650,
          easing: "cubic-bezier(.76,0,.24,1)",
          fill: "forwards",
        },
      ).finished;
    el.close();
    el.getAnimations().forEach((a) => a.cancel());
    delete el.dataset.closing;
    document.body.classList.remove("modal-open");
    window.scrollTo({ top: openingScroll.current, behavior: "instant" });
    setOpen(false);
    if (hash) navigate(hash);
  }
  return (
    <>
      <a href="#main" className="skip">
        Skip to content
      </a>
      <i className="travel-slash" aria-hidden="true" />
      <header className="top">
        <div className="wrap nav-wrap">
          <a href="#home" className="brand" aria-label="Thameem Sulthan, home">
            <img src="/mark.svg" width="25" height="25" alt="" />
            MTS<span>.</span>
          </a>
          <nav className="short-nav" aria-label="Primary navigation">
            <svg
              className="nav-thread"
              viewBox="0 0 240 12"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                d="M0 3 Q40 14 80 4 Q127 13 166 4 Q203 12 240 2"
                fill="none"
                stroke="currentColor"
              />
            </svg>
            <a href="#work">Work</a>
            <a href="#research">Research</a>
            <a href="#contact">Contact</a>
          </nav>
          <button
            className="menu-toggle"
            id="menu-trigger"
            aria-label="Open navigation"
            aria-expanded={open}
            aria-controls="site-menu"
            onClick={() => {
              openingScroll.current = scrollY;
              menu.current?.showModal();
              document.body.classList.add("modal-open");
              setOpen(true);
            }}
          >
            Menu <Icon name="menu" size={18} />
          </button>
        </div>
      </header>
      <dialog
        ref={menu}
        id="site-menu"
        className="site-menu"
        aria-label="Site menu"
        onCancel={(e) => {
          e.preventDefault();
          void close();
        }}
      >
        <div className="wrap menu-head">
          <span className="brand">Contents</span>
          <button
            autoFocus
            onClick={() => void close()}
            aria-label="Close navigation"
          >
            Close <Icon name="close" />
          </button>
        </div>
        <nav className="wrap menu-list" aria-label="All sections">
          {sections.map(([id, title]) => (
            <a
              key={id}
              href={"#" + id}
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
                e.preventDefault();
                void close("#" + id);
              }}
            >
              {title}
            </a>
          ))}
        </nav>
      </dialog>
    </>
  );
}
