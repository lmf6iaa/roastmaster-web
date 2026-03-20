import { useState, useEffect, useCallback } from 'react'
import { supabase } from '../lib/supabase'
import type { GreenLot } from '../lib/database.types'

export function useGreenLots() {
  const [lots, setLots] = useState<GreenLot[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchLots = useCallback(async () => {
    setLoading(true)
    const { data, error } = await supabase
      .from('green_lots')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) {
      setError(error.message)
    } else {
      setLots(data ?? [])
      setError(null)
    }
    setLoading(false)
  }, [])

  useEffect(() => {
    fetchLots()

    const channel = supabase
      .channel('green-lots-changes')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'green_lots' }, () => {
        fetchLots()
      })
      .subscribe()

    return () => { supabase.removeChannel(channel) }
  }, [fetchLots])

  return { lots, loading, error, refetch: fetchLots }
}
