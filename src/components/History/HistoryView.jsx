import { useState, useEffect } from 'react'
import { subDays, format } from 'date-fns'
import { supabase, getToday } from '../../lib/supabase'
import HistoryRow from './HistoryRow'

function buildDateList() {
  const today = getToday()
  const dates = []
  for (let i = 0; i < 14; i++) {
    dates.push(format(subDays(new Date(today), i), 'yyyy-MM-dd'))
  }
  return dates // descending: today first
}

export default function HistoryView() {
  const [rows, setRows] = useState([])
  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(false)

  const today = getToday()
  const dates = buildDateList()
  const fourteenDaysAgo = dates[dates.length - 1]

  useEffect(() => {
    let cancelled = false
    async function load() {
      setLoading(true)
      try {
        const { data } = await supabase
          .from('daily_counts')
          .select('*')
          .gte('date', fourteenDaysAgo)
          .order('date', { ascending: false })
        if (!cancelled) setRows(data || [])
      } finally {
        if (!cancelled) setLoading(false)
      }
    }
    load()
    return () => { cancelled = true }
  }, [fourteenDaysAgo])

  const grouped = {}
  for (const row of rows) {
    if (!grouped[row.date]) grouped[row.date] = []
    grouped[row.date].push(row)
  }

  return (
    <>
      <style>{`
        .history-section {
          display: flex;
          flex-direction: column;
          gap: var(--space-sm);
        }
        .history-section__header {
          display: flex;
          align-items: center;
          gap: var(--space-md);
        }
        .history-section__title {
          font-family: var(--font-sans);
          font-size: 1rem;
          font-weight: 600;
          color: var(--color-text-muted);
          text-transform: uppercase;
          letter-spacing: 0.05em;
          margin: 0;
        }
        .history-section__toggle {
          background: none;
          border: none;
          color: var(--color-accent);
          font-size: 0.85rem;
          font-family: var(--font-sans);
          cursor: pointer;
          padding: 0;
          text-decoration: none;
          transition: var(--transition-base);
          min-height: 48px;
          display: flex;
          align-items: center;
        }
        .history-section__toggle:hover {
          text-decoration: underline;
        }
        .history-section__list {
          max-height: 400px;
          overflow-y: auto;
          display: flex;
          flex-direction: column;
          gap: var(--space-sm);
          scrollbar-width: thin;
          scrollbar-color: var(--color-accent) transparent;
        }
        .history-section__list::-webkit-scrollbar {
          width: 4px;
        }
        .history-section__list::-webkit-scrollbar-track {
          background: transparent;
        }
        .history-section__list::-webkit-scrollbar-thumb {
          background: var(--color-accent);
          border-radius: 999px;
        }
        .history-section__loading {
          font-family: var(--font-mono);
          font-size: 0.8rem;
          color: var(--color-text-muted);
          padding: var(--space-sm) 0;
        }
      `}</style>

      <div className="history-section">
        <div className="history-section__header">
          <h2 className="history-section__title">History</h2>
          <button
            className="history-section__toggle"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
          >
            {open ? 'Hide History' : 'Show History'}
          </button>
        </div>

        {open && (
          <div className="history-section__list">
            {loading ? (
              <span className="history-section__loading">Loading…</span>
            ) : (
              dates.map((date) => (
                <HistoryRow
                  key={date}
                  date={date}
                  rows={grouped[date] || []}
                  isToday={date === today}
                />
              ))
            )}
          </div>
        )}
      </div>
    </>
  )
}
