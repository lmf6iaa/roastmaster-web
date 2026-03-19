export interface RoastBatch {
  id: string
  date: Date
  coffee: string
  origin: string
  profile: string
  machine: string
  chargeTemp: number
  dev: number
  yieldPct: number
  weightIn: number
  weightOut: number
  score: number | null
  status: 'Synced' | 'Draft' | 'Failed'
  roaster: string
  totalTime: string
  fcTime: string
  fcTemp: number
  endTemp: number
  notes: string[]
}

export interface RoastNote {
  id: number
  text: string
  author: string
  timestamp: Date
}

const coffees = [
  { name: 'Ethiopia Yirgacheffe Gedeb', origin: 'Ethiopia' },
  { name: 'Colombia Huila - Pink Bourbon', origin: 'Colombia' },
  { name: 'Guatemala Antigua', origin: 'Guatemala' },
  { name: 'Kenya AA Nyeri', origin: 'Kenya' },
  { name: 'Brazil Cerrado Mineiro', origin: 'Brazil' },
  { name: 'Panama Geisha - Boquete', origin: 'Panama' },
  { name: 'Costa Rica Tarrazu', origin: 'Costa Rica' },
  { name: 'Ethiopia Sidamo Natural', origin: 'Ethiopia' },
  { name: 'Rwanda Nyamasheke', origin: 'Rwanda' },
  { name: 'Yemen Haraz Mountains', origin: 'Yemen' },
  { name: 'Indonesia Sumatra Mandheling', origin: 'Indonesia' },
  { name: 'Honduras Marcala', origin: 'Honduras' },
  { name: 'Peru Cajamarca', origin: 'Peru' },
]

const profiles = ['Light Filter v2', 'Medium Espresso', 'Dark Roast B', 'Espresso Classic', 'Nordic Light']
const machines = ['Probat P25', 'Loring S15', 'Giesen W15A']
const roasters = ['Alex Rivera', 'Sarah Chen', 'Marcus Johnson', 'Elena Kuznetsova']

function rand(min: number, max: number) {
  return Math.round((min + Math.random() * (max - min)) * 10) / 10
}

function randInt(min: number, max: number) {
  return Math.floor(min + Math.random() * (max - min + 1))
}

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)]
}

function generateBatches(): RoastBatch[] {
  const batches: RoastBatch[] = []
  const baseDate = new Date(2025, 9, 24, 16, 0, 0) // Oct 24, 2025

  for (let i = 0; i < 36; i++) {
    const coffee = pick(coffees)
    const profile = pick(profiles)
    const machine = pick(machines)
    const roaster = pick(roasters)
    const chargeTemp = rand(200, 220)
    const dev = rand(12, 22)
    const weightIn = pick([12, 12.5, 15, 15.5, 20])
    const loss = rand(13, 17)
    const weightOut = Math.round(weightIn * (1 - loss / 100) * 100) / 100
    const yieldPct = Math.round((weightOut / weightIn) * 1000) / 10
    const hasScore = Math.random() > 0.15
    const score = hasScore ? rand(78, 94) : null
    const statusRoll = Math.random()
    const status: RoastBatch['status'] = statusRoll > 0.15 ? 'Synced' : statusRoll > 0.05 ? 'Draft' : 'Failed'

    const batchDate = new Date(baseDate)
    batchDate.setHours(batchDate.getHours() - i * randInt(3, 12))

    const totalMinutes = randInt(10, 14)
    const totalSeconds = randInt(0, 59)
    const fcMinutes = randInt(7, 10)
    const fcSeconds = randInt(0, 59)

    batches.push({
      id: `BT-${8821 - i}`,
      date: batchDate,
      coffee: coffee.name,
      origin: coffee.origin,
      profile,
      machine,
      chargeTemp,
      dev,
      yieldPct,
      weightIn,
      weightOut,
      score,
      status,
      roaster,
      totalTime: `${totalMinutes}:${String(totalSeconds).padStart(2, '0')}`,
      fcTime: `${fcMinutes}:${String(fcSeconds).padStart(2, '0')}`,
      fcTemp: rand(186, 196),
      endTemp: rand(200, 212),
      notes: i < 3 ? ['Roast followed profile curve with 98% accuracy.', 'Excellent RoR management through First Crack.'] : [],
    })
  }

  return batches
}

// Generate once and freeze — this acts as our "database"
export const allBatches: RoastBatch[] = generateBatches()

// Unique values for filter dropdowns
export const uniqueCoffees = [...new Set(allBatches.map(b => b.coffee))].sort()
export const uniqueMachines = [...new Set(allBatches.map(b => b.machine))].sort()
export const uniqueProfiles = [...new Set(allBatches.map(b => b.profile))].sort()

export function getBatchById(id: string): RoastBatch | undefined {
  return allBatches.find(b => b.id === id)
}

export function formatDate(date: Date): string {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
  const hours = date.getHours()
  const ampm = hours >= 12 ? 'PM' : 'AM'
  const h = hours % 12 || 12
  const min = String(date.getMinutes()).padStart(2, '0')
  return `${months[date.getMonth()]} ${date.getDate()}, ${String(h).padStart(2, '0')}:${min} ${ampm}`
}

export function getScoreColor(score: number | null): string {
  if (score === null) return ''
  if (score >= 88) return 'text-emerald-600'
  if (score >= 85) return 'text-blue-600'
  if (score >= 80) return 'text-amber-600'
  return 'text-red-500'
}

export function getScoreBg(score: number | null): string {
  if (score === null) return ''
  if (score >= 88) return 'bg-emerald-50'
  if (score >= 85) return 'bg-blue-50'
  if (score >= 80) return 'bg-amber-50'
  return 'bg-red-50'
}
