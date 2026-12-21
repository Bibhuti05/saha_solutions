import type { ReactNode, SVGProps } from "react";

export type IconName =
  | "api"
  | "workflow"
  | "agent"
  | "audit"
  | "blueprint"
  | "build"
  | "launch"
  | "target"
  | "plug"
  | "shield"
  | "pulse"
  | "clock"
  | "chart"
  | "bolt"
  | "check"
  | "arrow-right"
  | "arrow-down"
  | "arrow-up-right"
  | "mail"
  | "chat"
  | "calendar"
  | "database"
  | "phone"
  | "plus"
  | "menu"
  | "close";

const icons: Record<IconName, ReactNode> = {
  api: (
    <>
      <path d="M8 7 3 12l5 5" />
      <path d="m16 7 5 5-5 5" />
      <path d="m13.5 5-3 14" />
    </>
  ),
  workflow: (
    <>
      <rect x="3" y="3" width="6.5" height="6.5" rx="1.5" />
      <rect x="14.5" y="14.5" width="6.5" height="6.5" rx="1.5" />
      <rect x="14.5" y="3" width="6.5" height="6.5" rx="1.5" />
      <path d="M9.5 6.25h5" />
      <path d="M6.25 9.5v5.25a3 3 0 0 0 3 3h5.25" />
    </>
  ),
  agent: (
    <>
      <rect x="4" y="7" width="16" height="12" rx="4" />
      <path d="M12 3v4" />
      <circle cx="12" cy="3" r="1" fill="currentColor" stroke="none" />
      <circle cx="9" cy="12.5" r="1.1" fill="currentColor" stroke="none" />
      <circle cx="15" cy="12.5" r="1.1" fill="currentColor" stroke="none" />
      <path d="M9.5 16h5" />
      <path d="M2 11.5v3M22 11.5v3" />
    </>
  ),
  audit: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="m20.5 20.5-4-4" />
      <path d="M7.5 11h1.6l1.1-2.4 1.6 4.4 1.1-2h2.5" />
    </>
  ),
  blueprint: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="2.5" />
      <path d="M3 9h18M9 21V9" />
      <path d="M13 13h4M13 17h2.5" />
    </>
  ),
  build: (
    <>
      <rect x="3" y="3" width="7.5" height="7.5" rx="1.5" />
      <rect x="13.5" y="3" width="7.5" height="7.5" rx="1.5" />
      <rect x="3" y="13.5" width="7.5" height="7.5" rx="1.5" />
      <path d="M17.25 13.5v7.5M13.5 17.25h7.5" />
    </>
  ),
  launch: (
    <>
      <path d="M21 3 10 14" />
      <path d="M21 3 14.5 21l-4.5-7-7-4.5L21 3Z" />
    </>
  ),
  target: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <circle cx="12" cy="12" r="4.5" />
      <circle cx="12" cy="12" r="1.2" fill="currentColor" stroke="none" />
    </>
  ),
  plug: (
    <>
      <path d="M9 2v6M15 2v6" />
      <path d="M6.5 8h11v2.5a5.5 5.5 0 0 1-11 0V8Z" />
      <path d="M12 16v5" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3 5 6v5c0 4.5 3 8.5 7 10 4-1.5 7-5.5 7-10V6l-7-3Z" />
      <path d="m9 12 2 2 4-4" />
    </>
  ),
  pulse: <path d="M3 12h4l2.5-7 5 14 2.5-7h4" />,
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  chart: (
    <>
      <path d="M4 20V4" />
      <path d="M4 20h16" />
      <rect x="7.5" y="12" width="2.5" height="5" rx="0.8" />
      <rect x="12" y="9" width="2.5" height="8" rx="0.8" />
      <rect x="16.5" y="6" width="2.5" height="11" rx="0.8" />
    </>
  ),
  bolt: <path d="M13 2 4 14h6l-1 8 9-12h-6l1-8Z" />,
  check: <path d="m5 12 4.5 4.5L19 7" />,
  "arrow-right": (
    <>
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </>
  ),
  "arrow-down": (
    <>
      <path d="M12 5v14" />
      <path d="m6 13 6 6 6-6" />
    </>
  ),
  "arrow-up-right": (
    <>
      <path d="M7 17 17 7" />
      <path d="M9 7h8v8" />
    </>
  ),
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="m4 8 8 6 8-6" />
    </>
  ),
  chat: (
    <>
      <path d="M21 11.5a8.5 8.5 0 0 1-12.4 7.6L3 21l1.9-5.6A8.5 8.5 0 1 1 21 11.5Z" />
      <path d="M8.5 11.5h.01M12 11.5h.01M15.5 11.5h.01" />
    </>
  ),
  calendar: (
    <>
      <rect x="3" y="5" width="18" height="16" rx="2.5" />
      <path d="M16 3v4M8 3v4M3 10h18" />
      <path d="M8 14h.01M12 14h.01M16 14h.01M8 17.5h.01M12 17.5h.01" />
    </>
  ),
  database: (
    <>
      <ellipse cx="12" cy="6" rx="8" ry="3" />
      <path d="M4 6v6c0 1.7 3.6 3 8 3s8-1.3 8-3V6" />
      <path d="M4 12v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6" />
    </>
  ),
  phone: (
    <path d="M6.6 3.5h2.2l1.6 4-2 1.4a12.5 12.5 0 0 0 6.7 6.7l1.4-2 4 1.6v2.2A2.6 2.6 0 0 1 17.9 20C10.2 19.5 4.5 13.8 4 6.1a2.6 2.6 0 0 1 2.6-2.6Z" />
  ),
  plus: <path d="M12 5v14M5 12h14" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  close: <path d="M6 6l12 12M18 6 6 18" />,
};

type IconProps = Omit<SVGProps<SVGSVGElement>, "name"> & {
  name: IconName;
  className?: string;
  strokeWidth?: number;
};

export function Icon({
  name,
  className = "h-5 w-5",
  strokeWidth = 1.6,
  ...rest
}: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      {...rest}
    >
      {icons[name]}
    </svg>
  );
}
