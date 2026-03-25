import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
  CartesianGrid,
} from 'recharts'
import useStore from '../../store/useStore'

const PERSON_A = 'Numa'
const PERSON_B = 'Friend'

const styles = `
  .daily-chart-section {
    background: var(--color-surface);
    border-radius: var(--radius-lg);
    padding: var(--space-lg);
    box-shadow: var(--shadow-sm);
  }
  .daily-chart-title {
    font-family: var(--font-sans);
    font-size: 0.85rem;
    font-weight: 600;
    color: var(--color-text-muted);
    text-transform: uppercase;
    letter-spacing: 0.05em;
    margin: 0 0 var(--space-md) 0;
  }
`

const tooltipStyle = {
  backgroundColor: '#1a1d27',
  border: 'none',
  borderRadius: 'var(--radius-sm)',
  color: '#e4e6eb',
}

const tooltipItemStyle = {
  fontFamily: 'var(--font-mono)',
  color: '#e4e6eb',
}

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload || !payload.length) return null
  return (
    <div style={{ ...tooltipStyle, padding: '8px 12px' }}>
      <p style={{ margin: '0 0 4px', fontFamily: 'var(--font-sans)', fontSize: 12 }}>{label}</p>
      {payload.map((entry) => (
        <p key={entry.dataKey} style={{ ...tooltipItemStyle, margin: '2px 0', fontSize: 12, color: entry.fill }}>
          {entry.name}: {entry.value}
        </p>
      ))}
    </div>
  )
}

export default function DailyChart() {
  const rows = useStore((s) => s.rows)

  const getPersonData = (name) => {
    const row = rows.find((r) => r.person === name)
    return {
      name,
      x: row?.x ?? 0,
      y: row?.y ?? 0,
      z: row?.z ?? 0,
    }
  }

  const data = [getPersonData(PERSON_A), getPersonData(PERSON_B)]

  return (
    <>
      <style>{styles}</style>
      <div className="daily-chart-section">
        <p className="daily-chart-title">Today</p>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={data} margin={{ top: 4, right: 8, left: -16, bottom: 0 }}>
            <CartesianGrid
              strokeDasharray="4 4"
              stroke="var(--color-border)"
              opacity={0.5}
            />
            <XAxis
              dataKey="name"
              tick={{ fill: 'var(--color-text-muted)', fontFamily: 'var(--font-sans)', fontSize: 12 }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fill: 'var(--color-text-muted)', fontFamily: 'var(--font-mono)', fontSize: 12 }}
              axisLine={false}
              tickLine={false}
              allowDecimals={false}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255,255,255,0.04)' }} />
            <Legend
              verticalAlign="bottom"
              wrapperStyle={{ fontFamily: 'var(--font-sans)', fontSize: 12, paddingTop: 8 }}
            />
            <Bar dataKey="x" name="X" stackId="a" fill="var(--color-accent)" radius={[0, 0, 0, 0]} />
            <Bar dataKey="y" name="Y" stackId="a" fill="#f59e0b" radius={[0, 0, 0, 0]} />
            <Bar dataKey="z" name="Z" stackId="a" fill="#10b981" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </>
  )
}
