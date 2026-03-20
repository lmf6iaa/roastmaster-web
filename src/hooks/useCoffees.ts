import { useState, useEffect, useCallback } from 'react'
import { supabase } from '../lib/supabase'
import type { CoffeeEntry } from '../lib/database.types'

export function useCoffees() {
  const [coffees, setCoffees] = useState<CoffeeEntry[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchCoffees = useCallback(async () => {
    setLoading(true)
    const { data, error } = await supabase
      .from('coffees')
      .select('*')
      .order('name')

    if (error) {
      setError(error.message)
    } else {
      setCoffees(data ?? [])
      setError(null)
    }
    setLoading(false)
  }, [])

  useEffect(() => {
    fetchCoffees()
  }, [fetchCoffees])

  const addCoffee = async (coffee: Omit<CoffeeEntry, 'id' | 'created_at' | 'updated_at'>) => {
    const { data, error } = await supabase
      .from('coffees')
      .insert(coffee)
      .select()
      .single()
    if (!error && data) setCoffees(prev => [...prev, data])
    return { data, error }
  }

  const updateCoffee = async (id: string, updates: Partial<CoffeeEntry>) => {
    const { data, error } = await supabase
      .from('coffees')
      .update(updates)
      .eq('id', id)
      .select()
      .single()
    if (!error && data) setCoffees(prev => prev.map(c => c.id === id ? data : c))
    return { data, error }
  }

  const deleteCoffee = async (id: string) => {
    const { error } = await supabase
      .from('coffees')
      .delete()
      .eq('id', id)
    if (!error) setCoffees(prev => prev.filter(c => c.id !== id))
    return { error }
  }

  return { coffees, loading, error, addCoffee, updateCoffee, deleteCoffee, refetch: fetchCoffees }
}
