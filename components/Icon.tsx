const paths = {
  cap: "M2 9l10-5 10 5-10 5L2 9Zm4 2v5c3.2 3.1 8.8 3.1 12 0v-5m4-2v6",
  calendar:
    "M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2ZM7 3v4m10-4v4M3 10h18M8 14h.01m4 0h.01m4 0h.01M8 17h.01m4 0h.01",
  down: "m6 9 6 6 6-6",
  grid: "M4 3h5q1 0 1 1v5q0 1-1 1H4Q3 10 3 9V4q0-1 1-1ZM15 3h5q1 0 1 1v5q0 1-1 1h-5q-1 0-1-1V4q0-1 1-1ZM4 14h5q1 0 1 1v5q0 1-1 1H4q-1 0-1-1v-5q0-1 1-1Zm11 0h5q1 0 1 1v5q0 1-1 1h-5q-1 0-1-1v-5q0-1 1-1Z",
  leads:
    "M14 20v-1a5 5 0 0 0-5-5H7a5 5 0 0 0-5 5v1M8 3.5a3.7 3.7 0 1 0 0 7.4 3.7 3.7 0 0 0 0-7.4Zm7 0a3.7 3.7 0 0 1 0 7.4m2 3.1a5.4 5.4 0 0 1 5 5.5",
  person: "M12 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8ZM4 21v-2c0-3 3-5 8-5s8 2 8 5v2",
  college: "M2 9 12 3l10 6H2Zm2 11h16M6 12v5m4-5v5m4-5v5m4-5v5",
  cutoff: "M4 20h17M4 20V3m4 12v-4m5 4V6m5 9V9",
  phone: "M5 3h3l2 5-2.5 2q2 4.5 6.5 6.5l2-2.5 5 2v3q0 2-2.2 2C10.9 20.2 3.8 13.1 3 5.2Q3 3 5 3Z",
  bell: "M18.5 10a6.5 6.5 0 1 0-13 0C5.5 14 4 15 3.4 16.5q-.5 1 1 1h15.2q1.5 0 1-1c-.6-1.5-2.1-2.5-2.1-6.5ZM10 21q2 1.6 4 0M12 2v1.5",
  workflow:
    "M5 3h4q2 0 2 2v4q0 2-2 2H5q-2 0-2-2V5q0-2 2-2ZM15 13h4q2 0 2 2v4q0 2-2 2h-4q-2 0-2-2v-4q0-2 2-2ZM7 11v3q0 3 3 3h3",
  check: "m5 12 4 4L19 6",
  checkCircle: "M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0Zm-15-.2 3.3 3.3 6.8-6.8",
  puzzle:
    "M9 4a3 3 0 1 1 6 0v2h4q1 0 1 1v4h-1.5a2.5 2.5 0 0 0 0 5H20v4q0 1-1 1H5q-1 0-1-1v-4H3a3 3 0 1 1 0-6h1V7q0-1 1-1h4V4Z",
  close: "m6 6 12 12M6 18 18 6",
  menu: "M3 6h18M3 12h18M3 18h18",
  play: "M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0Zm-12-4 6 4-6 4Z",
  add: "M5 12h14M12 5v14",
  minus: "M5 12h14",
  time: "M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM12 6v6l4 2",
  trend: "m3 17 6-6 4 4 8-9m-6 0h6v6",
  mail: "M4 5h16q2 0 2 2v10q0 2-2 2H4q-2 0-2-2V7q0-2 2-2ZM3 7l9 6 9-6",
  layers: "M2 7l10-5 10 5-10 5L2 7Zm0 5 10 5 10-5M2 17l10 5 10-5",
  list: "M9 5h12M9 12h12M9 19h12M3 5h.5M3 12h.5M3 19h.5",
  copy: "M10 8h9q2 0 2 2v9q0 2-2 2h-9q-2 0-2-2v-9q0-2 2-2ZM5 16q-2 0-2-2V5q0-2 2-2h9q2 0 2 2",
  sheet: "M5 3h10l5 5v13H5ZM14 3v6h6M8 13h9m-9 4h9m-5-4v4",
  filter: "M3 6h6m4 0h8M3 12h12m4 0h2M3 18h2m4 0h12M9 4v4m6 2v4M5 16v4",
  cash: "M6 4h12M6 9h12M6 4h4a5 5 0 0 1 0 10H6l8 7",
  search: "M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0ZM16 16l5 5",
  panel: "M3 5q0-2 2-2h14q2 0 2 2v14q0 2-2 2H5q-2 0-2-2ZM9 3v18",
};
export type IconName = keyof typeof paths;

export function Icon({
  name,
  size = 20,
  className = "",
}: {
  name: IconName;
  size?: number;
  className?: string;
}) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      width={size}
      height={size}
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={paths[name]} />
    </svg>
  );
}
