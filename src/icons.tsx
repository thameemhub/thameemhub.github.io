import type { CSSProperties } from "react";
export type IconName =
  | "download"
  | "mail"
  | "work"
  | "pin"
  | "github"
  | "linkedin"
  | "down"
  | "next"
  | "prev"
  | "close"
  | "menu"
  | "file"
  | "net"
  | "play"
  | "eye"
  | "plus"
  | "layers"
  | "rotate";
const paths: Record<IconName, React.ReactNode> = {
  download: (
    <>
      <path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4" />
    </>
  ),
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m4 7 8 6 8-6" />
    </>
  ),
  work: (
    <>
      <rect x="3" y="7" width="18" height="14" rx="2" />
      <path d="M8 7V4h8v3M3 12q9 5 18 0" />
    </>
  ),
  pin: (
    <>
      <path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z" />
      <circle cx="12" cy="10" r="2" />
    </>
  ),
  github: (
    <>
      <path d="M8 20c-4 1-4-2-6-3m13 5v-4c0-1-.3-2-1-2 4 0 7-1 7-6 0-1.4-.5-2.4-1.2-3.4.2-1 .3-2.3-.3-3.5-1.8-.2-3.5 1-4.3 1.6a13 13 0 0 0-6.5 0C7 3.5 5.5 3 4.5 3.2c-.6 1.3-.6 2.5-.3 3.5C3.3 7.7 3 8.8 3 10c0 4.8 3 6 7 6-.7.5-1 1-1 2v4" />
    </>
  ),
  linkedin: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M7 10v7m0-10v.3M11 17v-7m0 3c0-4 6-4 6 0v4" />
    </>
  ),
  down: <path d="m6 9 6 6 6-6" />,
  next: <path d="m9 5 7 7-7 7" />,
  prev: <path d="m15 5-7 7 7 7" />,
  close: <path d="m5 5 14 14M19 5 5 19" />,
  menu: <path d="M3 6h18M3 12h18M3 18h18" />,
  file: (
    <>
      <path d="M5 3h9l5 5v13H5zM14 3v6h5M8 13h8m-8 4h6" />
    </>
  ),
  net: (
    <>
      <circle cx="5" cy="12" r="2" />
      <circle cx="18" cy="5" r="2" />
      <circle cx="18" cy="19" r="2" />
      <path d="m7 11 9-5m-9 7 9 5" />
    </>
  ),
  play: <path d="m7 4 13 8-13 8z" />,
  eye: (
    <>
      <path d="M2 12q10-15 20 0-10 15-20 0" />
      <circle cx="12" cy="12" r="3" />
    </>
  ),
  plus: <path d="M12 4v16M4 12h16" />,
  layers: (
    <>
      <path d="m12 3 10 6-10 6L2 9Zm-9 11 9 5 9-5m-18 4 9 5 9-5" />
    </>
  ),
  rotate: (
    <>
      <path d="M4 10a8 8 0 1 1 1 8m-1-14v6h6" />
    </>
  ),
};
export function Icon({
  name,
  size = 18,
  style,
}: {
  name: IconName;
  size?: number;
  style?: CSSProperties;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      style={style}
    >
      {paths[name]}
    </svg>
  );
}
