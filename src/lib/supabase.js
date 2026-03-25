import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPA_URL
const supabaseKey = import.meta.env.VITE_SUPA_KEY

export const supabase = createClient(supabaseUrl, supabaseKey)

/**
 * Returns today's date as an ISO string YYYY-MM-DD in local time.
 */
export function getToday() {
  const now = new Date()
  const yyyy = now.getFullYear()
  const mm = String(now.getMonth() + 1).padStart(2, '0')
  const dd = String(now.getDate()).padStart(2, '0')
  return `${yyyy}-${mm}-${dd}`
}

/**
 * Fetches all daily_counts rows for the given date.
 * @param {string} date - ISO date string YYYY-MM-DD
 * @returns {Promise<Array<{id:string, date:string, person:string, x:number, y:number, z:number}>>}
 */
export async function fetchCounts(date) {
  const { data, error } = await supabase
    .from('daily_counts')
    .select('*')
    .eq('date', date)

  if (error) throw error
  return data || []
}

/**
 * Upserts a count for the given person and field.
 * If the person has no row for today, inserts one with the field set to 1.
 * If a row exists, increments the specified field by 1.
 *
 * @param {string} person - Person name (e.g. "Numa" or "Friend")
 * @param {'x'|'y'|'z'} field - Which counter to increment
 * @param {Array} currentRows - Current rows from store (used to check existing values)
 * @returns {Promise<void>}
 */
export async function upsertCount(person, field, currentRows) {
  const date = getToday()
  const existing = currentRows.find(
    (r) => r.person === person && r.date === date
  )

  if (existing) {
    const { error } = await supabase
      .from('daily_counts')
      .update({ [field]: (existing[field] || 0) + 1 })
      .eq('id', existing.id)

    if (error) throw error
  } else {
    const newRow = { date, person, x: 0, y: 0, z: 0, [field]: 1 }
    const { error } = await supabase.from('daily_counts').insert(newRow)

    if (error) throw error
  }
}
