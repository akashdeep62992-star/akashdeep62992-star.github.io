// Architecture drawings. Drawn 360 units wide so labels stay readable on a phone.
function Box({ x, y, w, h = 40, text, sub, kind = '' }) {
  const cx = x + w / 2
  const cy = y + h / 2
  return (
    <g className={`box ${kind}`}>
      <rect x={x} y={y} width={w} height={h} rx="3" />
      <text x={cx} y={sub ? cy - 4 : cy + 4.5}>{text}</text>
      {sub && <text className="sub" x={cx} y={cy + 13}>{sub}</text>}
    </g>
  )
}

const Line = ({ d }) => <path className="line" d={d} />
const Arrow = ({ d }) => <path className="line" d={d} markerEnd="url(#tip)" />
const Note = ({ x, y, children, anchor = 'start' }) => (
  <text className="note" x={x} y={y} style={{ textAnchor: anchor }}>{children}</text>
)

const drawings = {
  devpulse: {
    height: 302,
    label: 'React calls the Express API, which uses MongoDB. A scheduler ticking every 5 seconds claims due monitors, a checker fetches them behind an SSRF guard, and a state machine opens incidents and alerts.',
    art: (
      <>
        <Arrow d="M92 21H136" />
        <Note x={113} y={14} anchor="middle">/api</Note>
        <Arrow d="M236 21H272" />
        <Arrow d="M188 41V82" />
        <Arrow d="M258 103H318V45" />
        <Arrow d="M188 123V168" />
        <Note x={198} y={149}>claims due monitors</Note>
        <Arrow d="M143 209V256" />
        <Arrow d="M198 280H240" />
        <Box x={1} y={1} w={91} text="React (Vite)" />
        <Box x={140} y={1} w={96} text="Express API" />
        <Box x={276} y={1} w={83} text="MongoDB" kind="store" />
        <Box x={118} y={84} w={140} text="Scheduler (5s tick)" kind="main" />
        <Box x={78} y={170} w={220} text="Checker (fetch + SSRF guard)" />
        <Box x={78} y={260} w={120} text="State machine" />
        <Box x={244} y={260} w={115} text="Incident + Alert" kind="out" />
      </>
    ),
  },
  'contrib-tracker': {
    height: 292,
    label: 'A Dockerfile with two stages: npm builds the React app, then gunicorn runs Flask, serving the API and the static React build. render.yaml creates the web service and PostgreSQL.',
    art: (
      <>
        <rect className="frame" x="1" y="1" width="358" height="222" rx="3" />
        <Note x={16} y={25}>Dockerfile</Note>
        <Box x={16} y={38} w={328} text="Stage 1: npm run build (React + Vite)" />
        <Arrow d="M180 78V98" />
        <rect className="stage" x="16" y="102" width="328" height="106" rx="3" />
        <text className="stage-title" x="180" y="126">Stage 2: gunicorn Flask</text>
        <Box x={28} y={140} w={146} h={54} text="/api/*" sub="GitHub sync, goals" />
        <Box x={186} y={140} w={146} h={54} text="/*" sub="static React build" />
        <Box x={1} y={250} w={100} text="render.yaml" />
        <Arrow d="M101 270H136" />
        <Box x={140} y={250} w={219} text="web service + PostgreSQL" kind="store" />
      </>
    ),
  },
  forex: {
    height: 302,
    label: 'CSV prices go through feature engineering with EMA, RSI and MACD, then to LSTM, GRU and XGBoost models. K-means zones lead to a trade plan and a backtest report.',
    art: (
      <>
        <Arrow d="M100 27H140" />
        <Line d="M252 53V76M52 76H308" />
        <Arrow d="M52 76V96" />
        <Arrow d="M180 76V96" />
        <Arrow d="M308 76V96" />
        <Line d="M52 140V162M180 140V162M308 140V162M52 162H308" />
        <Arrow d="M72 162V182" />
        <Arrow d="M144 206H216" />
        <Arrow d="M290 226V256" />
        <Box x={1} y={7} w={99} text="CSV prices" />
        <Box x={144} y={1} w={215} h={52} text="Feature engineering" sub="EMA, RSI, MACD" />
        <Box x={1} y={100} w={104} text="LSTM" kind="main" />
        <Box x={128} y={100} w={104} text="GRU" kind="main" />
        <Box x={255} y={100} w={104} text="XGBoost" kind="main" />
        <Box x={1} y={186} w={143} text="K-means zones" />
        <Box x={220} y={186} w={139} text="Trade plan" />
        <Box x={220} y={260} w={139} text="Backtest report" kind="out" />
      </>
    ),
  },
}

export default function Diagram({ id }) {
  const d = drawings[id]
  if (!d) return null
  return (
    <svg className="diagram" viewBox={`0 0 360 ${d.height}`} role="img" aria-label={d.label}>
      <defs>
        <marker id="tip" viewBox="0 0 8 8" refX="5" refY="4" markerWidth="7" markerHeight="7" orient="auto">
          <path className="tip" d="M0 0 8 4 0 8Z" />
        </marker>
      </defs>
      {d.art}
    </svg>
  )
}
