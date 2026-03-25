import { format, parseISO } from 'date-fns'

const PERSONS = ['Numa', 'Friend']

export default function HistoryRow({ date, rows, isToday }) {
  const hasData = rows && rows.length > 0

  const getRow = (person) =>
    rows?.find((r) => r.person === person) || { x: 0, y: 0, z: 0 }

  const dayTotal = PERSONS.reduce((sum, p) => {
    const r = getRow(p)
    return sum + (r.x || 0) + (r.y || 0) + (r.z || 0)
  }, 0)

  const formattedDate = format(parseISO(date), 'EEE MMM d')

  return (
    <>
      <style>{`
        .history-row {
          background: var(--color-surface);
          border-radius: var(--radius-sm);
          border: 1px solid var(--color-border);
          padding: var(--space-sm) var(--space-md);
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: var(--space-md);
          transition: var(--transition-base);
          min-height: 48px;
        }
        .history-row--no-data {
          opacity: 0.5;
        }
        .history-row__left {
          display: flex;
          flex-direction: column;
          gap: 4px;
          min-width: 0;
        }
        .history-row__date-line {
          display: flex;
          align-items: center;
          gap: var(--space-sm);
        }
        .history-row__date {
          font-family: var(--font-sans);
          font-weight: 600;
          color: var(--color-text);
          font-size: 0.85rem;
        }
        .history-row__today-badge {
          background: var(--color-accent);
          color: #fff;
          font-size: 0.65rem;
          padding: 2px 8px;
          border-radius: 999px;
          font-family: var(--font-sans);
          font-weight: 600;
          line-height: 1.4;
          letter-spacing: 0.03em;
        }
        .history-row__persons {
          display: flex;
          flex-direction: column;
          gap: 2px;
        }
        .history-row__person-line {
          font-family: var(--font-mono);
          font-size: 0.75rem;
          color: var(--color-text-muted);
          display: flex;
          align-items: center;
          gap: 6px;
          white-space: nowrap;
        }
        .history-row__person-name {
          min-width: 52px;
          font-weight: 600;
        }
        .history-row__fields {
          display: flex;
          gap: 6px;
        }
        .history-row__field {
          display: flex;
          gap: 2px;
        }
        .history-row__field-label {
          color: var(--color-text-muted);
        }
        .history-row__subtotal {
          margin-left: 4px;
          color: var(--color-text);
        }
        .history-row__total {
          font-family: var(--font-mono);
          font-weight: 700;
          color: var(--color-text);
          font-size: 0.9rem;
          align-self: center;
          white-space: nowrap;
          flex-shrink: 0;
        }
      `}</style>

      <div className={`history-row${!hasData ? ' history-row--no-data' : ''}`}>
        <div className="history-row__left">
          <div className="history-row__date-line">
            <span className="history-row__date">{formattedDate}</span>
            {isToday && <span className="history-row__today-badge">today</span>}
          </div>
          <div className="history-row__persons">
            {PERSONS.map((person) => {
              const r = getRow(person)
              const sub = (r.x || 0) + (r.y || 0) + (r.z || 0)
              return (
                <div key={person} className="history-row__person-line">
                  <span className="history-row__person-name">{person}:</span>
                  <span className="history-row__fields">
                    <span className="history-row__field">
                      <span className="history-row__field-label">X:</span>
                      <span>{r.x || 0}</span>
                    </span>
                    <span className="history-row__field">
                      <span className="history-row__field-label">Y:</span>
                      <span>{r.y || 0}</span>
                    </span>
                    <span className="history-row__field">
                      <span className="history-row__field-label">Z:</span>
                      <span>{r.z || 0}</span>
                    </span>
                  </span>
                  <span className="history-row__subtotal">= {sub}</span>
                </div>
              )
            })}
          </div>
        </div>
        <span className="history-row__total">{dayTotal}</span>
      </div>
    </>
  )
}
