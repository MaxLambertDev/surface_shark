const paths = {
  pressure: <><path d="M4 19l8-8 2 2-8 8H4zM12 11l3-3 2 2-3 3M16 6l2-2M19 8h2M18 12l2 1"/><path d="M4 19c-2-2-2-4-1-6"/></>,
  window: <><rect x="3" y="4" width="14" height="16" rx="1"/><path d="M10 4v16M3 12h14M20 3v4M18 5h4M20 15v4M18 17h4"/></>,
  housewash: <><path d="M3 11l9-7 9 7M5 10v10h14V10M10 20v-6h4v6"/><path d="M20 3c0 1.5-1 2.5-2 2.5S16 4.5 16 3l2-3z" transform="translate(1 3) scale(.7)"/></>,
  driveway: <><path d="M4 21l4-11h8l4 11M8 14h8M6 18h12M10 10V6h4v4M12 6V3M16 4l2-1M8 4L6 3"/></>,
  concrete: <><path d="M3 5h18v14H3zM3 12h18M9 5v7M15 12v7"/></>,
  residential: <><path d="M3 11l9-7 9 7M5 10v10h14V10M10 20v-6h4v6"/></>,
  commercial: <><path d="M4 20V5h16v15M2 20h20M8 8h2M14 8h2M8 12h2M14 12h2M10 20v-4h4v4"/></>,
  pin: <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1116 0z"/><circle cx="12" cy="10" r="2.5"/></>,
  estimate: <><rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V3h6v1M9 9h6M9 13h6M9 17h4"/></>,
  calendar: <><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4M17 3v4M3 10h18M8 14h2M14 14h2"/></>,
  contact: <><path d="M4 5h16v11H9l-5 4zM8 9h8M8 12h6"/></>
};

export default function Icon({name, className = ''}) {
  return <svg className={'icon '+className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">{paths[name]}</svg>;
}
