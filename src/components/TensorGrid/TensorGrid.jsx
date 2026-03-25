import { useRef, useEffect, useCallback } from 'react'
import useStore from '../../store/useStore'

const PERSON_A = 'Numa'
const PERSON_B = 'Friend'
const FIELD_LABELS = { x: 'X', y: 'Y', z: 'Z' }
const FIELDS = ['x', 'y', 'z']

const STYLES = `
  @keyframes cell-pulse {
    0%   { transform: scale(1); }
    50%  { transform: scale(1.15); }
    100% { transform: scale(1); }
  }

  .tg-container {
    width: 100%;
    background: var(--color-surface);
    border-radius: var(--radius-lg);
    box-shadow: var(--shadow-md);
    padding: var(--space-lg);
    box-sizing: border-box;
  }

  .tg-grid {
    display: grid;
    grid-template-columns: auto repeat(4, 1fr);
    border: 1px solid var(--color-border);
    border-radius: var(--radius-md);
    overflow: hidden;
  }

  .tg-cell {
    min-height: 48px;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: var(--space-sm);
    border-right: 1px solid var(--color-border);
    border-bottom: 1px solid var(--color-border);
    transition: background var(--transition-base), color var(--transition-base);
    box-sizing: border-box;
  }

  .tg-cell:nth-child(5n) {
    border-right: none;
  }

  .tg-cell:nth-last-child(-n+5) {
    border-bottom: none;
  }

  .tg-corner,
  .tg-header {
    background: var(--color-bg, #f8f9fa);
  }

  .tg-header {
    font-family: var(--font-sans);
    font-size: 0.75rem;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    color: var(--color-text-muted);
    font-weight: 500;
  }

  .tg-row-label {
    font-family: var(--font-sans);
    font-size: 0.75rem;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    color: var(--color-text-muted);
    font-weight: 500;
    justify-content: flex-start;
    padding-left: var(--space-md);
    white-space: nowrap;
    min-width: 84px;
  }

  .tg-value {
    font-family: var(--font-mono);
    font-size: 1.5rem;
    font-weight: 700;
    color: var(--color-text);
  }

  .tg-current {
    background: var(--color-accent-soft);
  }

  .tg-row-label.tg-current {
    border-left: 3px solid var(--color-accent);
    padding-left: calc(var(--space-md) - 3px);
  }

  .tg-row-total {
    font-weight: 600;
    font-size: 1.25rem;
    color: var(--color-text-muted);
  }

  .tg-total-label {
    font-weight: 600;
  }

  .tg-col-total {
    font-weight: 600;
    font-size: 1.25rem;
    color: var(--color-text-muted);
  }

  .tg-grand {
    color: var(--color-accent);
    font-weight: 800;
  }

  .tg-zero-val {
    color: var(--color-text-muted);
    opacity: 0.4;
  }

  .tg-pulse {
    animation: cell-pulse var(--transition-fast);
  }

  @media (max-width: 360px) {
    .tg-value {
      font-size: 1.2rem;
    }
    .tg-row-total,
    .tg-col-total {
      font-size: 1rem;
    }
    .tg-cell {
      padding: var(--space-xs);
    }
    .tg-row-label {
      min-width: 60px;
      font-size: 0.65rem;
    }
  }
`

function triggerPulse(el) {
  if (!el) return
  el.classList.remove('tg-pulse')
  void el.offsetWidth // force reflow to restart animation
  el.classList.add('tg-pulse')
}

function Val({ value }) {
  if (value === 0) return <span className="tg-zero-val">0</span>
  return value
}

export default function TensorGrid() {
  const rows = useStore(s => s.rows)
  const person = useStore(s => s.person)

  const rowA = rows.find(r => r.person === PERSON_A) ?? { x: 0, y: 0, z: 0 }
  const rowB = rows.find(r => r.person === PERSON_B) ?? { x: 0, y: 0, z: 0 }

  const totalA = rowA.x + rowA.y + rowA.z
  const totalB = rowB.x + rowB.y + rowB.z
  const colTotals = {
    x: rowA.x + rowB.x,
    y: rowA.y + rowB.y,
    z: rowA.z + rowB.z,
  }
  const grand = totalA + totalB

  const refsMap = useRef({})
  const prevRef = useRef({})

  const setRef = (key) => (el) => {
    if (el) refsMap.current[key] = el
  }

  const doPulse = useCallback((key) => {
    triggerPulse(refsMap.current[key])
  }, [])

  const pulseForField = useCallback((personName, field) => {
    doPulse(`${personName}-${field}`)
    doPulse(`${personName}-total`)
    doPulse(`col-${field}`)
    doPulse('grand')
  }, [doPulse])

  // Pulse cells whose values changed since last render
  useEffect(() => {
    const current = {
      [`${PERSON_A}-x`]: rowA.x,
      [`${PERSON_A}-y`]: rowA.y,
      [`${PERSON_A}-z`]: rowA.z,
      [`${PERSON_A}-total`]: totalA,
      [`${PERSON_B}-x`]: rowB.x,
      [`${PERSON_B}-y`]: rowB.y,
      [`${PERSON_B}-z`]: rowB.z,
      [`${PERSON_B}-total`]: totalB,
      'col-x': colTotals.x,
      'col-y': colTotals.y,
      'col-z': colTotals.z,
      'grand': grand,
    }
    const prev = prevRef.current
    if (Object.keys(prev).length > 0) {
      for (const [key, val] of Object.entries(current)) {
        if (prev[key] !== val) doPulse(key)
      }
    }
    prevRef.current = current
  })

  // Listen for count-pulse custom event
  useEffect(() => {
    const handler = (e) => {
      const field = e.detail?.field
      if (field && person) pulseForField(person, field)
    }
    window.addEventListener('count-pulse', handler)
    return () => window.removeEventListener('count-pulse', handler)
  }, [person, pulseForField])

  const cur = (name) => name === person

  return (
    <>
      <style>{STYLES}</style>
      <div className="tg-container">
        <div className="tg-grid">

          {/* ── Header row ─────────────────────────────── */}
          <div className="tg-cell tg-corner" />
          {FIELDS.map(f => (
            <div key={f} className="tg-cell tg-header">{FIELD_LABELS[f]}</div>
          ))}
          <div className="tg-cell tg-header">Total</div>

          {/* ── Person A row ────────────────────────────── */}
          <div className={`tg-cell tg-row-label${cur(PERSON_A) ? ' tg-current' : ''}`}>
            {PERSON_A}
          </div>
          {FIELDS.map(f => (
            <div
              key={f}
              ref={setRef(`${PERSON_A}-${f}`)}
              className={`tg-cell tg-value${cur(PERSON_A) ? ' tg-current' : ''}`}
            >
              <Val value={rowA[f]} />
            </div>
          ))}
          <div
            ref={setRef(`${PERSON_A}-total`)}
            className={`tg-cell tg-value tg-row-total${cur(PERSON_A) ? ' tg-current' : ''}`}
          >
            <Val value={totalA} />
          </div>

          {/* ── Person B row ────────────────────────────── */}
          <div className={`tg-cell tg-row-label${cur(PERSON_B) ? ' tg-current' : ''}`}>
            {PERSON_B}
          </div>
          {FIELDS.map(f => (
            <div
              key={f}
              ref={setRef(`${PERSON_B}-${f}`)}
              className={`tg-cell tg-value${cur(PERSON_B) ? ' tg-current' : ''}`}
            >
              <Val value={rowB[f]} />
            </div>
          ))}
          <div
            ref={setRef(`${PERSON_B}-total`)}
            className={`tg-cell tg-value tg-row-total${cur(PERSON_B) ? ' tg-current' : ''}`}
          >
            <Val value={totalB} />
          </div>

          {/* ── Totals row ──────────────────────────────── */}
          <div className="tg-cell tg-row-label tg-total-label">Total</div>
          {FIELDS.map(f => (
            <div
              key={f}
              ref={setRef(`col-${f}`)}
              className="tg-cell tg-value tg-col-total"
            >
              <Val value={colTotals[f]} />
            </div>
          ))}
          <div
            ref={setRef('grand')}
            className="tg-cell tg-value tg-grand"
          >
            Σ {grand}
          </div>

        </div>
      </div>
    </>
  )
}
