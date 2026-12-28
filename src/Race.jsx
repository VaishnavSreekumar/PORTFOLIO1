import { useState } from 'react';

// Ten workers try to claim the same job. A DynamoDB conditional write lets exactly one through.
const N = 10;
export default function Race() {
  const [phase, setPhase] = useState('idle');
  const [winner, setWinner] = useState(0);
  const [runs, setRuns] = useState(0);

  const fire = () => {
    setPhase('idle');
    requestAnimationFrame(() => {
      setWinner(Math.floor(Math.random() * N));
      setRuns((r) => r + 1);
      setPhase('race');
      setTimeout(() => setPhase('done'), 1100);
    });
  };

  return (
    <div className="race">
      <p className="race-title">Ten workers, one job</p>
      <svg viewBox="0 0 420 250" aria-label="Ten workers racing to claim one job">
        <rect x="318" y="70" width="92" height="110" rx="4" className="race-db" />
        <text x="364" y="118" textAnchor="middle" className="race-db-t">DynamoDB</text>
        <text x="364" y="138" textAnchor="middle" className="race-db-s">job #42</text>
        {Array.from({ length: N }).map((_, k) => {
          const y = 18 + k * 23.5;
          const win = k === winner;
          const st = phase === 'idle' ? '' : phase === 'race' ? (win ? 'go-win' : 'go-lose') : (win ? 'won' : 'lost');
          return (
            <g key={k + '-' + runs}>
              <line x1="34" y1={y} x2="312" y2={y} className="lane" />
              <text x="4" y={y + 4} className="lane-t">w{k + 1}</text>
              <circle cx="40" cy={y} r="7" className={`racer ${st}`} style={{ '--ty': `${125 - y}px`, animationDelay: `${(k % 5) * 25}ms` }} />
            </g>
          );
        })}
      </svg>
      <div className="race-foot">
        <button type="button" className="d-btn solid" onClick={fire}>Fire all 10 at once</button>
        <p className="race-out" aria-live="polite">
          {phase === 'done' ? <>Worker {winner + 1} claimed it. <span>9 got ConditionalCheckFailed and backed off.</span></> :
           phase === 'race' ? 'Racing…' : 'The race condition from SentinelFinOps, and the one-line fix.'}
        </p>
      </div>
    </div>
  );
}
