import useStore from '../../store/useStore'
import { upsertCount, fetchCounts, getToday } from '../../lib/supabase'
import CounterButton from './CounterButton'

const LABELS = { x: 'X', y: 'Y', z: 'Z' }

export default function CounterPanel() {
  const person = useStore((s) => s.person)
  const rows = useStore((s) => s.rows)
  const busy = useStore((s) => s.busy)
  const setBusy = useStore((s) => s.setBusy)
  const setRows = useStore((s) => s.setRows)

  function makeTapHandler(field) {
    return async function onTap() {
      setBusy(true)
      try {
        await upsertCount(person, field, rows)
        const updated = await fetchCounts(getToday())
        setRows(updated)
        window.dispatchEvent(new CustomEvent('count-pulse', { detail: { field } }))
      } finally {
        setBusy(false)
      }
    }
  }

  return (
    <div className="counter-btn-row">
      {['x', 'y', 'z'].map((field) => (
        <CounterButton
          key={field}
          field={field}
          label={LABELS[field]}
          onTap={makeTapHandler(field)}
          disabled={busy}
        />
      ))}
    </div>
  )
}
