import { useEffect } from 'react'
import useStore from '../store/useStore'
import { fetchCounts, getToday } from '../lib/supabase'

/**
 * Polls fetchCounts every 4000ms while screen === 'main'.
 * Updates rows and lastSync in the store on each successful poll.
 * Cleans up the interval on unmount or when screen changes away from 'main'.
 */
export default function useSync() {
  const screen = useStore((s) => s.screen)
  const setRows = useStore((s) => s.setRows)
  const setLastSync = useStore((s) => s.setLastSync)

  useEffect(() => {
    if (screen !== 'main') return

    let active = true

    const poll = async () => {
      try {
        const rows = await fetchCounts(getToday())
        if (active) {
          setRows(rows)
          setLastSync(new Date())
        }
      } catch (err) {
        console.error('Sync error:', err)
      }
    }

    // Fetch immediately on entering main screen
    poll()

    const id = setInterval(poll, 4000)

    return () => {
      active = false
      clearInterval(id)
    }
  }, [screen, setRows, setLastSync])
}
