// Small line icons of the demo screens (24x24, drawn with currentColor), so
// they follow the text color of whatever they sit in.
const PATHS = {
  search: (
    <>
      <circle cx='11' cy='11' r='7' />
      <path d='m20 20-3.5-3.5' />
    </>
  ),
  cart: (
    <>
      <circle cx='9' cy='20' r='1.5' />
      <circle cx='18' cy='20' r='1.5' />
      <path d='M3 4h2.5l2.2 11h10.6l2-8H6.4' />
    </>
  ),
  box: (
    <>
      <path d='m21 8-9-5-9 5v8l9 5 9-5V8Z' />
      <path d='m3.3 7.7 8.7 5 8.7-5M12 22.5v-10' />
    </>
  ),
  file: (
    <>
      <path d='M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5Z' />
      <path d='M14 3v5h5M9 13h6M9 17h6' />
    </>
  ),
  wallet: (
    <>
      <path d='M4 7a2 2 0 0 1 2-2h12v4' />
      <path d='M4 7v10a2 2 0 0 0 2 2h14V9H6a2 2 0 0 1-2-2Z' />
      <circle cx='16.5' cy='14' r='1' />
    </>
  ),
  chart: (
    <>
      <path d='M4 20V4M4 20h16' />
      <path d='M8 16v-4M12 16V8M16 16v-6' />
    </>
  ),
  tag: (
    <>
      <path d='M3 12V4h8l10 10-8 8L3 12Z' />
      <circle cx='7.5' cy='8.5' r='1.2' />
    </>
  ),
  swap: <path d='M7 4 3 8l4 4M3 8h14M17 20l4-4-4-4M21 16H7' />,
  shield: <path d='M12 3 4 6v6c0 4.5 3.2 7.8 8 9 4.8-1.2 8-4.5 8-9V6l-8-3Z' />,
  clock: (
    <>
      <circle cx='12' cy='12' r='9' />
      <path d='M12 7v5l3 2' />
    </>
  ),
  refresh: (
    <>
      <path d='M20 11a8 8 0 0 0-14.5-4M4 4v4h4' />
      <path d='M4 13a8 8 0 0 0 14.5 4M20 20v-4h-4' />
    </>
  ),
  external: (
    <path d='M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5' />
  ),
  home: <path d='m3 11 9-8 9 8M5 10v10h5v-6h4v6h5V10' />,
  arrowRight: <path d='M5 12h14M13 6l6 6-6 6' />,
  user: (
    <>
      <circle cx='12' cy='8' r='4' />
      <path d='M4 21a8 8 0 0 1 16 0' />
    </>
  ),
  check: <path d='m5 12.5 4.5 4.5L19 7.5' />,
  info: (
    <>
      <circle cx='12' cy='12' r='9' />
      <path d='M12 11v5M12 8h.01' />
    </>
  ),
  close: <path d='M6 6l12 12M18 6 6 18' />,
  chevronDown: <path d='m6 9 6 6 6-6' />,
  arrowLeft: <path d='M19 12H5M11 6l-6 6 6 6' />,
  truck: (
    <>
      <path d='M2 6h11v10H2zM13 9h4l3 3v4h-7' />
      <circle cx='6.5' cy='17.5' r='1.5' />
      <circle cx='16.5' cy='17.5' r='1.5' />
    </>
  ),
  card: (
    <>
      <rect x='3' y='5' width='18' height='14' rx='2' />
      <path d='M3 10h18M7 15h3' />
    </>
  ),
} as const;

type DemoIconName = keyof typeof PATHS;

interface DemoIconProps {
  name: DemoIconName;
  size?: number;
  className?: string;
}

const DemoIcon = ({ name, size = 20, className }: DemoIconProps) => (
  <svg
    width={size}
    height={size}
    viewBox='0 0 24 24'
    fill='none'
    stroke='currentColor'
    strokeWidth='1.8'
    strokeLinecap='round'
    strokeLinejoin='round'
    className={className}
    aria-hidden='true'
    focusable='false'
  >
    {PATHS[name]}
  </svg>
);

export { DemoIcon };
export type { DemoIconName };
