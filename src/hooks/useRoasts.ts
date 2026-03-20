import { useState, useEffect, useCallback } from 'react'
import { supabase } from '../lib/supabase'
import type { Roast } from '../lib/database.types'

export function useRoasts() {
  const [roasts, setRoasts] = useState<Roast[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchRoasts = useCallback(async () => {
    setLoading(true)
    const { data, error } = await supabase
      .from('roasts')
      .select('*')
      .order('date', { ascending: false })

    if (error) {
      setError(error.message)
    } else {
      setRoasts(data ?? [])
      setError(null)
    }
    setLoading(false)
  }, [])

  useEffect(() => {
    fetchRoasts()

    // Real-time subscription
    const channel = supabase
      .channel('roasts-changes')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'roasts' }, () => {
        fetchRoasts()
      })
      .subscribe()

    return () => { supabase.removeChannel(channel) }
  }, [fetchRoasts])

  return { roasts, loading, error, refetch: fetchRoasts }
}

export function useRoast(batchId: string | undefined) {
  const [roast, setRoast] = useState<Roast | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!batchId) return

    async function fetch() {
      setLoading(true)
      // Try batch_id first, then id
      let { data, error } = await supabase
        .from('roasts')
        .select('*')
        .eq('batch_id', batchId)
        .maybeSingle()

      if (!data && !error) {
        const result = await supabase
          .from('roasts')
          .select('*')
          .eq('id', batchId)
          .maybeSingle()
        data = result.data
        error = result.error
      }

      if (error) {
        setError(error.message)
      } else {
        setRoast(data)
        setError(null)
      }
      setLoading(false)
    }

    fetch()
  }, [batchId])

  return { roast, loading, error }
}
