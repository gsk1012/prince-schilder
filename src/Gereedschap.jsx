// Kleine pentekeningen voor op de verfstalen.
const drawings = {
  binnenschilderwerk: (
    <g transform="rotate(-16 32 32)">
      <path d="M47 13h6q3 0 3 3v9q0 3-4 3l-18 2q-3 .4-3 3v5m-2 0v-6q0-4 4-4l19-2q2 0 2-2v-8h-7" />
      <path d="M10 7l37 1v13l-37-1Q6 13 10 7ZM46 8q-5 5 0 13M12 9l-1 5m5-5-1 4m4-4v3m5-3v2M12 18l31 1M9 12H7v3h2" />
      <path d="M26 37h9v4l-1 2 1 11q-4 6-9 0l1-11-1-2ZM27 40h7m-5 4v7" />
      <circle cx="30.6" cy="53.5" r="1.1" />
    </g>
  ),
  buitenschilderwerk: (
    <g transform="rotate(32 32 32)">
      <path d="M18 7l5 1 1 2 2-3 16-1 3 2-1 20-26 1ZM18 21l26-1M19 24l24-1M21 9l1 10m3-6v8m5-12-1 8m5-3-1 6m6-11-1 11m4-6v5" />
      <path d="M19 29q0 4 6 6t2 16q-1 8 5 8t4-9q-4-13 3-16 5-2 5-6M29 48q3-13-5-15m-2-7h1m17-1h1" />
      <circle cx="32" cy="54" r="1.6" />
    </g>
  ),
  behangen: (
    <g transform="rotate(-20 32 32)">
      <path d="M14 49V14c0-9 18-9 18 0v29Q49 40 51 49v7q-8-6-27 0-10 2-10-7ZM32 43l-9-1c-10-1-11 13-1 13 8 0 7-10 1-10-5 0-5 7 0 5M17 16v26m3-30-1 20m11 1v7" />
      <path d="M22 22q4-1 4-6 4 7-4 6Zm5 10q-6-1-4-7 6 2 4 7Zm2-9q-6 9-5 16m6 11q7-6 15-2m-5 0-3 3m-3-5 2 2" />
    </g>
  ),
  stucwerk: (
    <g transform="rotate(-24 32 32)">
      <path d="M6 22h13m25 0h14l-2 19H5ZM5 41l2 3h49l1-3M8 38l44 .5M10 26l-1 9m4-7-1 8m41-10-1 10" />
      <path d="M18 30l2-11h5l-1 11Zm21 0 1-10h4l1 10ZM17 32h30M24 24h15M19 20l-1-5q1-3 5-2l18-1q6 0 4 8l-24 1ZM21 15h18m2 0v3" />
    </g>
  ),
  'kleine-klussen': (
    <g transform="rotate(37 32 32)">
      <path d="M10 12h8l2 3h3l2-5h11Q49 10 54 22q-9-6-16-3l-1 5H25l-2-5h-3l-2 4h-8ZM13 14v7m4-7v6m10-7 9-.5m-9 3h4" />
      <path d="M27 24q.5 11-2 28-1 7 5 7t5-7l-.5-28Zm2 3-.8 27m4-14 1 14m-7-19h8" />
    </g>
  ),
}

export default function Gereedschap({ id }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" fill="none" stroke="currentColor"
      strokeWidth="1.85" strokeLinejoin="round" strokeLinecap="round">
      {drawings[id]}
    </svg>
  )
}
