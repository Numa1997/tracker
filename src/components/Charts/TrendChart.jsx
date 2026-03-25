import { useState, useEffect } from 'react'
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
  CartesianGrid,
} from 'recharts'
import { subDays, format, parseISO } from 'date-fns'
import { supabase } from '../../lib/supabase'

const PERSON_A = 'Numa'
const PERSON_B = 'Friend'

const styles = `
  .trend-chart-section {
    background: var(--color-surface);
    border-radius: var(--radius-lg);
    padding: var(--space-lg);
    box-shadow: var(--shadow-sm);
  }
  .trend-chart-title {
    font-family: var(--font-sans);
    font-size: 0.85rem;
    font-weight: 600;
    color: var(--color-text-muted);
    text-transform: uppercase;
    letter-spacing: 0.05em;
    margin: 0 0 var(--space-md) 0;
  }
  .trend-chart-loading {
    color: var(--color-text-muted);
    font-family: var(--font-sans);
    font-size: 0.85rem;
    text-align: center;
    padding: var(--space-lg) 0;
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
  fontSize: 12,
}

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload || !payload.length) return null
  return (
    <div style={{ ...tooltipStyle, padding: '8px 12px' }}>
      <p style={{ margin: '0 0 4px', fontFamily: 'var(--font-sans)', fontSize: 12 }}>{label}</p>
      {payload.map((entry) => (
        <p key={entry.dataKey} style={{ ...tooltipItemStyle, margin: '2px 0', color: entry.stroke }}>
          {entry.name}: {entry.value}
        </p>
      ))}
    </div>
  )
}

export default function TrendChart() {
  const [chartData, setChartData] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchTrend() {
      const fourteenDaysAgo = format(subDays(new Date(), 13), 'yyyy-MM-dd')

      const { data } = await supabase
        .from('daily_counts')
        .select('*')
        .gte('date', fourteenDaysAgo)
        .order('date', { ascending: true })

      // Build a map of all 14 dates
      const dateMap = {}
      for (let i = 13; i >= 0; i--) {
        const d = format(subDays(new Date(), i), 'yyyy-MM-dd')
        dateMap[d] = { date: format(parseISO(d), 'MMM d'), [PERSON_A]: 0, [PERSON_B]: 0 }
      }

      // Sum x+y+z per person per date
      for (const row of data || []) {
        if (dateMap[row.date] && (row.person === PERSON_A || row.person === PERSON_B)) {
          dateMap[row.date][row.person] += (row.x ?? 0) + (row.y ?? 0) + (row.z ?? 0)
        }
      }

      setChartData(Object.values(dateMap))
      setLoading(false)
    }

    fetchTrend()
  }, [])

  return (
    <>
      <style>{styles}</style>
      <div className="trend-chart-section">
        <p className="trend-chart-title">14-Day Trend</p>
        {loading ? (
          <div className="trend-chart-loading">Loading...</div>
        ) : (
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={chartData} margin={{ top: 4, right: 8, left: -16, bottom: 8 }}>
              <CartesianGrid
                strokeDasharray="4 4"
                stroke="var(--color-border)"
                opacity={0.5}
              />
              <XAxis
                dataKey="date"
                tick={{ fill: 'var(--color-text-muted)', fontFamily: 'var(--font-sans)', fontSize: 12 }}
                axisLine={false}
                tickLine={false}
                angle={-45}
                textAnchor="end"
                height={50}
              />
              <YAxis
                tick={{ fill: 'var(--color-text-muted)', fontFamily: 'var(--font-mono)', fontSize: 12 }}
                axisLine={false}
                tickLine={false}
                allowDecimals={false}
              />
              <Tooltip content={<CustomTooltip />} cursor={{ stroke: 'var(--color-border)', strokeWidth: 1 }} />
              <Legend
                verticalAlign="bottom"
                wrapperStyle={{ fontFamily: 'var(--font-sans)', fontSize: 12, paddingTop: 8 }}
              />
              <Line
                type="monotone"
                dataKey={PERSON_A}
                name={PERSON_A}
                stroke="var(--color-accent)"
                strokeWidth={2}
                dot={{ r: 4 }}
                activeDot={{ r: 6 }}
              />
              <Line
                type="monotone"
                dataKey={PERSON_B}
                name={PERSON_B}
                stroke="#f59e0b"
                strokeWidth={2}
                dot={{ r: 4 }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        )}
      </div>
    </>
  )
}
