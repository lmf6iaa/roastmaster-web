export interface Database {
  public: {
    Tables: {
      roasts: {
        Row: {
          id: string
          local_id: string | null
          batch_id: string
          date: string
          coffee: string
          origin: string | null
          process_method: string | null
          profile: string | null
          machine: string | null
          roaster: string | null
          weight_in: number | null
          weight_out: number | null
          yield_pct: number | null
          charge_temp: number | null
          fc_temp: number | null
          end_temp: number | null
          total_time: number | null
          total_time_formatted: string | null
          fc_time: number | null
          fc_time_formatted: string | null
          development_time: number | null
          development_ratio: number | null
          readings: ProbeReading[] | null
          events: RoastEvent[] | null
          notes: string | null
          score: number | null
          sync_status: string
          lot_id: string | null
          reservation_id: string | null
          created_at: string
          updated_at: string
        }
        Insert: Omit<Database['public']['Tables']['roasts']['Row'], 'id' | 'created_at' | 'updated_at'> & {
          id?: string
          created_at?: string
          updated_at?: string
        }
        Update: Partial<Database['public']['Tables']['roasts']['Insert']>
      }
      profiles: {
        Row: {
          id: string
          name: string
          origin: string | null
          machine: string | null
          charge_temp: number | null
          dev_pct: number | null
          target_time: number | null
          color: string | null
          batches: number
          active: boolean
          created_at: string
          updated_at: string
        }
        Insert: Omit<Database['public']['Tables']['profiles']['Row'], 'id' | 'created_at' | 'updated_at'> & {
          id?: string
          created_at?: string
          updated_at?: string
        }
        Update: Partial<Database['public']['Tables']['profiles']['Insert']>
      }
      coffees: {
        Row: {
          id: string
          name: string
          origin: string
          sca_score: number | null
          tags: string[]
          notes: string | null
          category: string
          favorite: boolean
          created_at: string
          updated_at: string
        }
        Insert: Omit<Database['public']['Tables']['coffees']['Row'], 'id' | 'created_at' | 'updated_at'> & {
          id?: string
          created_at?: string
          updated_at?: string
        }
        Update: Partial<Database['public']['Tables']['coffees']['Insert']>
      }
      green_lots: {
        Row: {
          id: string
          lot: string
          origin: string
          region: string | null
          process: string | null
          moisture: number | null
          water_activity: number | null
          density: number | null
          on_hand_kg: number
          reserved_kg: number
          status: string
          created_at: string
          updated_at: string
        }
        Insert: Omit<Database['public']['Tables']['green_lots']['Row'], 'id' | 'created_at' | 'updated_at'> & {
          id?: string
          created_at?: string
          updated_at?: string
        }
        Update: Partial<Database['public']['Tables']['green_lots']['Insert']>
      }
      user_profiles: {
        Row: {
          id: string
          name: string | null
          email: string | null
          role: string
          machines: string[] | null
          status: string
          created_at: string
          updated_at: string
        }
        Insert: Omit<Database['public']['Tables']['user_profiles']['Row'], 'created_at' | 'updated_at'> & {
          created_at?: string
          updated_at?: string
        }
        Update: Partial<Database['public']['Tables']['user_profiles']['Insert']>
      }
    }
    Views: Record<string, never>
    Functions: Record<string, never>
    Enums: Record<string, never>
  }
}

// Convenience type aliases
export type Roast = Database['public']['Tables']['roasts']['Row']
export type RoastInsert = Database['public']['Tables']['roasts']['Insert']
export type Profile = Database['public']['Tables']['profiles']['Row']
export type CoffeeEntry = Database['public']['Tables']['coffees']['Row']
export type GreenLot = Database['public']['Tables']['green_lots']['Row']
export type UserProfile = Database['public']['Tables']['user_profiles']['Row']

// Embedded JSON types
export interface ProbeReading {
  timestamp: number
  beanTemp: number
  environmentTemp: number
  exhaustTemp?: number
}

export interface RoastEvent {
  id: string
  timestamp: number
  type: string
  category: string
  title: string
  description?: string
}
