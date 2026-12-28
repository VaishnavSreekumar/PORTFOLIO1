import { useEffect, useRef, useState } from 'react';

const CW = 200, CH = 124, BW = 168, BH = 68, PAD = 28;
const reduce = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

const center = (n) => ({ x: PAD + n.x * CW + BW / 2, y: PAD + n.y * CH + BH / 2 });

function clipped(a, b) {
  const A = center(a), B = center(b);
  const dx = B.x - A.x, dy = B.y - A.y;
  const t = (sx) => Math.min(dx ? (BW / 2 + 6) / Math.abs(dx) : Infinity, dy ? (BH / 2 + 6) / Math.abs(dy) : Infinity) * sx;
  return { s: { x: A.x + dx * t(1), y: A.y + dy * t(1) }, e: { x: B.x - dx * t(1), y: B.y - dy * t(1) } };
}

const LABEL = { broke: 'BROKE', fix: 'FIXED', check: 'OK' };

export default function Diagram({ p, hover }) {
  const d = p.diagram, steps = p.steps;
  const byId = Object.fromEntries(d.nodes.map((n) => [n.id, n]));
  const w = PAD * 2 + (d.cols - 1) * CW + BW;
  const h = PAD * 2 + (d.rows - 1) * CH + BH;

  const [i, setI] = useState(-1);
  const [playing, setPlaying] = useState(false);
  const ref = useRef(null);
  const started = useRef(false);

  // Start the run the first time the diagram scrolls into view.
  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !started.current) { started.current = true; setI(-1); setPlaying(true); }
    }, { threshold: 0.45 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!playing) return;
    if (i >= steps.length - 1) { setPlaying(false); return; }
    const next = steps[i + 1];
    const wait = i < 0 ? 300 : (steps[i].kind === 'broke' ? 1700 : 1150);
    const t = setTimeout(() => setI(i + 1), reduce ? 400 : wait);
    return () => clearTimeout(t);
  }, [i, playing, steps]);

  const cur = steps[i];
  const prev = steps[i - 1];
  const seen = new Set(steps.slice(0, i + 1).map((s) => s.node));
  const travelled = new Set();
  for (let k = 1; k <= i; k++) travelled.add(steps[k - 1].node + '>' + steps[k].node);

  const packet = cur && prev && prev.node !== cur.node ? clipped(byId[prev.node], byId[cur.node]) : null;
  const replay = () => { started.current = true; setI(-1); setPlaying(true); };
  const done = i === steps.length - 1 && !playing;

  return (
    <figure className="diagram" ref={ref}>
      <div className="d-bar">
        <span className={`d-state ${playing ? 'live' : ''}`}>{playing ? 'Running' : done ? 'Finished' : 'Ready'}</span>
        <button type="button" onClick={replay} className="d-btn">{done || playing ? 'Run again' : 'Run it'}</button>
      </div>
      <svg viewBox={`0 0 ${w} ${h}`} role="img" aria-label={`How ${p.name} works, step by step`}>
        <defs>
          <marker id={`ah-${p.id}`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0,0 L10,5 L0,10 z" className="arrowhead" />
          </marker>
        </defs>
        {d.edges.map(([a, b]) => {
          const { s, e } = clipped(byId[a], byId[b]);
          const lit = travelled.has(a + '>' + b);
          return <path key={a + b} d={`M${s.x},${s.y} L${e.x},${e.y}`} className={`edge ${lit ? 'lit' : ''}`} markerEnd={`url(#ah-${p.id})`} />;
        })}
        {packet && !reduce && (
          <circle key={i} r="6" className={`packet ${cur.kind || ''}`}>
            <animateMotion dur="0.55s" fill="freeze" path={`M${packet.s.x},${packet.s.y} L${packet.e.x},${packet.e.y}`} />
          </circle>
        )}
        {d.nodes.map((n) => {
          const x = PAD + n.x * CW, y = PAD + n.y * CH;
          const now = cur && cur.node === n.id;
          const cls = ['node', seen.has(n.id) ? 'seen' : '', now ? 'now ' + (cur.kind || 'step') : '', hover === n.id ? 'hover' : ''].join(' ');
          return (
            <g key={n.id + (now ? i : '')} className={cls}>
              {now && !reduce && <rect className="ping" x={x} y={y} width={BW} height={BH} rx="4" />}
              <rect className="box" x={x} y={y} width={BW} height={BH} rx="4" />
              <text x={x + 13} y={y + (n.sub ? 30 : 41)} className="label">{n.label}</text>
              {n.sub && <text x={x + 13} y={y + 52} className="sub">{n.sub}</text>}
            </g>
          );
        })}
      </svg>
      <ol className="d-log" aria-live="polite">
        {steps.slice(Math.max(0, i - 3), i + 1).map((s, k, arr) => (
          <li key={s.say} className={`${s.kind || ''} ${k === arr.length - 1 ? 'last' : ''}`}>
            {s.kind && <b>{LABEL[s.kind]}</b>}
            {s.say}
          </li>
        ))}
        {i < 0 && <li className="idle">Press Run it to watch it work.</li>}
      </ol>
      <div className="d-progress" aria-hidden="true">
        {steps.map((s, k) => <span key={k} className={`${k <= i ? 'done' : ''} ${s.kind || ''}`} />)}
      </div>
    </figure>
  );
}
