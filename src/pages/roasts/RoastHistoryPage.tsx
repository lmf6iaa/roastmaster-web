import { useState, useMemo, useRef, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Search, RefreshCw, Check, MoreVertical, ChevronLeft, ChevronRight,
  ArrowUpDown, ArrowUp, ArrowDown, Trash2, FileDown, Eye, Copy,
  Loader2, Filter, X, CheckSquare, Square
} from 'lucide-react'
import { useToast } from '../../components/ui/Toast'
import ConfirmDeleteModal from '../../components/modals/ConfirmDeleteModal'

// ── Mock data ──────────────────────────────────────────────────────
type Batch = {
  id: string
  date: string
  sortDate: number
  coffee: string
  profile: string
  chargeTemp: number
  dev: number
  yieldPct: number
  score: number | null
  status: 'Synced' | 'Draft' | 'Error'
}

const allBatches: Batch[] = [
  { id: 'BT-8821', date: 'Oct 24, 09:15 AM', sortDate: 20231024.0915, coffee: 'Ethiopia Yirgacheffe Gedeb', profile: 'Light Filter v2', chargeTemp: 205.5, dev: 14.2, yieldPct: 84.1, score: 87.5, status: 'Synced' },
  { id: 'BT-8820', date: 'Oct 24, 08:30 AM', sortDate: 20231024.0830, coffee: 'Colombia Huila - Pink Bourbon', profile: 'Medium Espresso', chargeTemp: 212.0, dev: 18.5, yieldPct: 83.8, score: 86.2, status: 'Synced' },
  { id: 'BT-8819', date: 'Oct 23, 04:45 PM', sortDate: 20231023.1645, coffee: 'Guatemala Antigua', profile: 'Dark Roast B', chargeTemp: 218.0, dev: 20.1, yieldPct: 82.9, score: null, status: 'Draft' },
  { id: 'BT-8818', date: 'Oct 23, 02:20 PM', sortDate: 20231023.1420, coffee: 'Kenya AA Nyeri', profile: 'Light Filter v2', chargeTemp: 204.8, dev: 13.8, yieldPct: 84.5, score: 89.0, status: 'Synced' },
  { id: 'BT-8817', date: 'Oct 23, 11:00 AM', sortDate: 20231023.1100, coffee: 'Brazil Cerrado Mineiro', profile: 'Medium Espresso', chargeTemp: 211.5, dev: 17.2, yieldPct: 83.5, score: 84.5, status: 'Synced' },
  { id: 'BT-8816', date: 'Oct 22, 03:30 PM', sortDate: 20231022.1530, coffee: 'Panama Geisha - Boquete', profile: 'Light Filter v2', chargeTemp: 203.0, dev: 13.5, yieldPct: 85.0, score: 91.2, status: 'Synced' },
  { id: 'BT-8815', date: 'Oct 22, 10:15 AM', sortDate: 20231022.1015, coffee: 'Costa Rica Tarrazu', profile: 'Medium Espresso', chargeTemp: 210.0, dev: 16.8, yieldPct: 83.2, score: 85.8, status: 'Synced' },
  { id: 'BT-8814', date: 'Oct 22, 08:00 AM', sortDate: 20231022.0800, coffee: 'Ethiopia Sidamo Natural', profile: 'Light Filter v2', chargeTemp: 206.0, dev: 14.5, yieldPct: 84.3, score: 88.3, status: 'Synced' },
  { id: 'BT-8813', date: 'Oct 21, 04:00 PM', sortDate: 20231021.1600, coffee: 'Rwanda Nyamasheke', profile: 'Light Filter v2', chargeTemp: 204.0, dev: 14.0, yieldPct: 84.8, score: 90.1, status: 'Synced' },
  { id: 'BT-8812', date: 'Oct 21, 01:30 PM', sortDate: 20231021.1330, coffee: 'Sumatra Mandheling', profile: 'Dark Roast B', chargeTemp: 220.0, dev: 21.3, yieldPct: 82.1, score: 82.0, status: 'Synced' },
  { id: 'BT-8811', date: 'Oct 21, 09:45 AM', sortDate: 20231021.0945, coffee: 'Colombia Nariño - Caturra', profile: 'Medium Espresso', chargeTemp: 210.5, dev: 17.0, yieldPct: 83.6, score: 86.8, status: 'Draft' },
  { id: 'BT-8810', date: 'Oct 20, 03:15 PM', sortDate: 20231020.1515, coffee: 'Ethiopia Yirgacheffe Gedeb', profile: 'Light Filter v2', chargeTemp: 205.0, dev: 14.1, yieldPct: 84.2, score: 88.0, status: 'Synced' },
  { id: 'BT-8809', date: 'Oct 20, 11:30 AM', sortDate: 20231020.1130, coffee: 'Honduras Marcala', profile: 'Medium Espresso', chargeTemp: 211.0, dev: 17.5, yieldPct: 83.4, score: 85.2, status: 'Synced' },
  { id: 'BT-8808', date: 'Oct 20, 08:00 AM', sortDate: 20231020.0800, coffee: 'Yemen Mokha', profile: 'Light Filter v2', chargeTemp: 202.5, dev: 13.2, yieldPct: 85.2, score: 92.5, status: 'Synced' },
  { id: 'BT-8807', date: 'Oct 19, 02:45 PM', sortDate: 20231019.1445, coffee: 'Peru Cajamarca', profile: 'Medium Espresso', chargeTemp: 209.5, dev: 16.5, yieldPct: 83.8, score: 84.0, status: 'Synced' },
  { id: 'BT-8806', date: 'Oct 19, 10:00 AM', sortDate: 20231019.1000, coffee: 'Burundi Kayanza', profile: 'Light Filter v2', chargeTemp: 205.5, dev: 14.3, yieldPct: 84.0, score: 87.0, status: 'Error' },
]

type SortKey = 'id' | 'sortDate' | 'coffee' | 'profile' | 'chargeTemp' | 'dev' | 'yieldPct' | 'score' | 'status'
type SortDir = 'asc' | 'desc'

const ITEMS_PER_PAGE = 8

const coffeeOptions = ['All Coffees', ...new Set(allBatches.map(b => b.coffee))]
const profileOptions = ['All Profiles', ...new Set(allBatches.map(b => b.profile))]
const scoreOptions = ['Any Score', '90+', '85-89', '80-84', 'Below 80', 'Unscored']
const statusOptions = ['All Statuses', 'Synced', 'Draft', 'Error']

// ── Component ──────────────────────────────────────────────────────
export default function RoastHistoryPage() {
  const navigate = useNavigate()
  const { toast } = useToast()

  // Search & Filters
  const [search, setSearch] = useState('')
  const [filterCoffee, setFilterCoffee] = useState('All Coffees')
  const [filterProfile, setFilterProfile] = useState('All Profiles')
  const [filterScore, setFilterScore] = useState('Any Score')
  const [filterStatus, setFilterStatus] = useState('All Statuses')
  const hasActiveFilters = filterCoffee !== 'All Coffees' || filterProfile !== 'All Profiles' || filterScore !== 'Any Score' || filterStatus !== 'All Statuses'

  // Sort
  const [sortKey, setSortKey] = useState<SortKey>('sortDate')
  const [sortDir, setSortDir] = useState<SortDir>('desc')

  // Pagination
  const [currentPage, setCurrentPage] = useState(1)

  // Selection
  const [selected, setSelected] = useState<Set<string>>(new Set())

  // Dropdown
  const [openDropdown, setOpenDropdown] = useState<string | null>(null)
  const dropdownRef = useRef<HTMLDivElement>(null)

  // Sync animation
  const [syncing, setSyncing] = useState(false)

  // Delete modal
  const [deleteTarget, setDeleteTarget] = useState<{ id: string; coffee: string } | null>(null)

  // ── Close dropdown on outside click ──
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setOpenDropdown(null)
      }
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  // ── Data pipeline ──
  const [batches, setBatches] = useState(allBatches)

  const filtered = useMemo(() => {
    let data = [...batches]

    // Search
    if (search.trim()) {
      const q = search.toLowerCase()
      data = data.filter(b =>
        b.id.toLowerCase().includes(q) ||
        b.coffee.toLowerCase().includes(q) ||
        b.profile.toLowerCase().includes(q)
      )
    }

    // Filter: coffee
    if (filterCoffee !== 'All Coffees') {
      data = data.filter(b => b.coffee === filterCoffee)
    }

    // Filter: profile
    if (filterProfile !== 'All Profiles') {
      data = data.filter(b => b.profile === filterProfile)
    }

    // Filter: score
    if (filterScore !== 'Any Score') {
      data = data.filter(b => {
        if (filterScore === 'Unscored') return b.score === null
        if (b.score === null) return false
        if (filterScore === '90+') return b.score >= 90
        if (filterScore === '85-89') return b.score >= 85 && b.score < 90
        if (filterScore === '80-84') return b.score >= 80 && b.score < 85
        if (filterScore === 'Below 80') return b.score < 80
        return true
      })
    }

    // Filter: status
    if (filterStatus !== 'All Statuses') {
      data = data.filter(b => b.status === filterStatus)
    }

    return data
  }, [batches, search, filterCoffee, filterProfile, filterScore, filterStatus])

  const sorted = useMemo(() => {
    const data = [...filtered]
    data.sort((a, b) => {
      let av: string | number = a[sortKey] ?? -Infinity
      let bv: string | number = b[sortKey] ?? -Infinity
      if (typeof av === 'string') av = av.toLowerCase()
      if (typeof bv === 'string') bv = bv.toLowerCase()
      if (av < bv) return sortDir === 'asc' ? -1 : 1
      if (av > bv) return sortDir === 'asc' ? 1 : -1
      return 0
    })
    return data
  }, [filtered, sortKey, sortDir])

  const totalPages = Math.max(1, Math.ceil(sorted.length / ITEMS_PER_PAGE))
  const safePage = Math.min(currentPage, totalPages)
  const paged = sorted.slice((safePage - 1) * ITEMS_PER_PAGE, safePage * ITEMS_PER_PAGE)

  const allOnPageSelected = paged.length > 0 && paged.every(b => selected.has(b.id))

  // ── Handlers ──
  function handleSort(key: SortKey) {
    if (sortKey === key) {
      setSortDir(d => d === 'asc' ? 'desc' : 'asc')
    } else {
      setSortKey(key)
      setSortDir('asc')
    }
    setCurrentPage(1)
  }

  function toggleSelect(id: string) {
    setSelected(prev => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  function toggleSelectAll() {
    if (allOnPageSelected) {
      setSelected(prev => {
        const next = new Set(prev)
        paged.forEach(b => next.delete(b.id))
        return next
      })
    } else {
      setSelected(prev => {
        const next = new Set(prev)
        paged.forEach(b => next.add(b.id))
        return next
      })
    }
  }

  function resetFilters() {
    setFilterCoffee('All Coffees')
    setFilterProfile('All Profiles')
    setFilterScore('Any Score')
    setFilterStatus('All Statuses')
    setSearch('')
    setCurrentPage(1)
  }

  function handleSync() {
    setSyncing(true)
    setTimeout(() => {
      setSyncing(false)
      toast('All batches synced successfully', 'success')
    }, 1500)
  }

  function handleDelete(id: string) {
    setBatches(prev => prev.filter(b => b.id !== id))
    setSelected(prev => {
      const next = new Set(prev)
      next.delete(id)
      return next
    })
    setDeleteTarget(null)
    toast(`Batch #${id} deleted`, 'success')
  }

  function handleBulkDelete() {
    if (selected.size === 0) return
    setBatches(prev => prev.filter(b => !selected.has(b.id)))
    toast(`${selected.size} batch${selected.size > 1 ? 'es' : ''} deleted`, 'success')
    setSelected(new Set())
  }

  function handleExport(id: string) {
    setOpenDropdown(null)
    toast(`Exporting batch #${id}...`, 'info')
  }

  function handleDuplicate(id: string) {
    setOpenDropdown(null)
    toast(`Batch #${id} duplicated`, 'success')
  }

  // ── Sort icon helper ──
  function SortIcon({ col }: { col: SortKey }) {
    if (sortKey !== col) return <ArrowUpDown className="w-3 h-3 text-slate-300" />
    return sortDir === 'asc'
      ? <ArrowUp className="w-3 h-3 text-blue-500" />
      : <ArrowDown className="w-3 h-3 text-blue-500" />
  }

  // ── Pagination range ──
  function getPageRange() {
    const pages: (number | '...')[] = []
    if (totalPages <= 5) {
      for (let i = 1; i <= totalPages; i++) pages.push(i)
    } else {
      pages.push(1)
      if (safePage > 3) pages.push('...')
      for (let i = Math.max(2, safePage - 1); i <= Math.min(totalPages - 1, safePage + 1); i++) {
        pages.push(i)
      }
      if (safePage < totalPages - 2) pages.push('...')
      pages.push(totalPages)
    }
    return pages
  }

  // ── Render ──
  return (
    <div className="space-y-6" style={{ animation: 'fadeIn 0.3s ease-out' }}>
      {/* ─── Header ─── */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-navy-900">Roast History</h1>
          <p className="text-sm text-slate-500 mt-0.5">{sorted.length} total batches</p>
        </div>
        <div className="flex items-center gap-3">
          {/* Bulk actions (visible when items selected) */}
          {selected.size > 0 && (
            <div className="flex items-center gap-2 mr-2" style={{ animation: 'fadeIn 0.15s ease-out' }}>
              <span className="text-sm font-medium text-blue-600">{selected.size} selected</span>
              <button
                onClick={handleBulkDelete}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-red-50 text-red-600 text-sm font-medium rounded-lg hover:bg-red-100 transition-colors"
              >
                <Trash2 className="w-3.5 h-3.5" /> Delete
              </button>
              <button
                onClick={() => { toast(`Exporting ${selected.size} batches...`, 'info'); setSelected(new Set()) }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 text-slate-600 text-sm font-medium rounded-lg hover:bg-slate-200 transition-colors"
              >
                <FileDown className="w-3.5 h-3.5" /> Export
              </button>
              <button
                onClick={() => setSelected(new Set())}
                className="p-1.5 text-slate-400 hover:text-slate-600 rounded transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          )}
          <button
            onClick={handleSync}
            disabled={syncing}
            className="inline-flex items-center gap-2 px-4 py-2 bg-navy-800 text-white text-sm font-medium rounded-lg hover:bg-navy-700 transition-colors disabled:opacity-60"
          >
            {syncing ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <RefreshCw className="w-4 h-4" />
            )}
            {syncing ? 'Syncing...' : 'Sync Now'}
          </button>
        </div>
      </div>

      {/* ─── Filters ─── */}
      <div className="bg-white rounded-xl border border-slate-200 p-5">
        <div className="flex items-end gap-4">
          <FilterSelect label="Coffee Name" value={filterCoffee} options={coffeeOptions} onChange={v => { setFilterCoffee(v); setCurrentPage(1) }} />
          <FilterSelect label="Profile" value={filterProfile} options={profileOptions} onChange={v => { setFilterProfile(v); setCurrentPage(1) }} />
          <FilterSelect label="Cupping Score" value={filterScore} options={scoreOptions} onChange={v => { setFilterScore(v); setCurrentPage(1) }} />
          <FilterSelect label="Status" value={filterStatus} options={statusOptions} onChange={v => { setFilterStatus(v); setCurrentPage(1) }} />
          {hasActiveFilters && (
            <button
              onClick={resetFilters}
              className="flex items-center gap-1.5 text-sm text-slate-500 hover:text-red-500 whitespace-nowrap transition-colors pb-0.5"
            >
              <X className="w-3.5 h-3.5" /> Reset Filters
            </button>
          )}
        </div>
      </div>

      {/* ─── Table Card ─── */}
      <div className="bg-white rounded-xl border border-slate-200">
        {/* Search bar */}
        <div className="p-4 border-b border-slate-100 flex items-center justify-between">
          <div className="relative w-[360px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => { setSearch(e.target.value); setCurrentPage(1) }}
              placeholder="Search by Batch ID, Coffee, or Profile..."
              className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 transition-colors"
            />
            {search && (
              <button
                onClick={() => { setSearch(''); setCurrentPage(1) }}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
          {(search || hasActiveFilters) && (
            <p className="text-sm text-slate-500">
              <Filter className="w-3.5 h-3.5 inline mr-1" />
              {sorted.length} result{sorted.length !== 1 ? 's' : ''}
            </p>
          )}
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-100">
                {/* Checkbox column */}
                <th className="pl-5 pr-2 py-3 w-10">
                  <button onClick={toggleSelectAll} className="text-slate-400 hover:text-slate-600 transition-colors">
                    {allOnPageSelected ? (
                      <CheckSquare className="w-4 h-4 text-blue-500" />
                    ) : (
                      <Square className="w-4 h-4" />
                    )}
                  </button>
                </th>
                {([
                  ['Batch ID', 'id'],
                  ['Date / Time', 'sortDate'],
                  ['Coffee Name', 'coffee'],
                  ['Profile', 'profile'],
                  ['Charge Temp', 'chargeTemp'],
                  ['Dev %', 'dev'],
                  ['Yield %', 'yieldPct'],
                  ['Score', 'score'],
                  ['Status', 'status'],
                ] as [string, SortKey][]).map(([label, key]) => (
                  <th
                    key={key}
                    onClick={() => handleSort(key)}
                    className="text-left text-[10px] font-semibold text-slate-500 uppercase tracking-wider px-5 py-3 cursor-pointer hover:text-slate-700 transition-colors select-none"
                  >
                    <span className="inline-flex items-center gap-1.5">
                      {label}
                      <SortIcon col={key} />
                    </span>
                  </th>
                ))}
                {/* Actions column */}
                <th className="px-5 py-3 w-12" />
              </tr>
            </thead>
            <tbody>
              {paged.length === 0 ? (
                <tr>
                  <td colSpan={11} className="text-center py-16">
                    <div className="text-slate-400">
                      <Search className="w-10 h-10 mx-auto mb-3 opacity-40" />
                      <p className="font-medium">No batches found</p>
                      <p className="text-sm mt-1">Try adjusting your search or filter criteria</p>
                      {(search || hasActiveFilters) && (
                        <button onClick={resetFilters} className="mt-3 text-sm text-blue-600 hover:text-blue-700 font-medium">
                          Clear all filters
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ) : (
                paged.map((b) => {
                  const isSelected = selected.has(b.id)
                  return (
                    <tr
                      key={b.id}
                      className={`border-b border-slate-50 cursor-pointer transition-colors ${
                        isSelected ? 'bg-blue-50/60' : 'hover:bg-slate-50/50'
                      }`}
                      onClick={() => navigate(`/roasts/${b.id}`)}
                    >
                      {/* Checkbox */}
                      <td className="pl-5 pr-2 py-4" onClick={e => e.stopPropagation()}>
                        <button onClick={() => toggleSelect(b.id)} className="text-slate-400 hover:text-slate-600 transition-colors">
                          {isSelected ? (
                            <CheckSquare className="w-4 h-4 text-blue-500" />
                          ) : (
                            <Square className="w-4 h-4" />
                          )}
                        </button>
                      </td>

                      <td className="px-5 py-4 text-sm font-medium text-blue-600">#{b.id}</td>
                      <td className="px-5 py-4 text-sm text-slate-600 whitespace-nowrap">{b.date}</td>
                      <td className="px-5 py-4 text-sm font-medium text-navy-800 max-w-[200px] truncate">{b.coffee}</td>
                      <td className="px-5 py-4 text-sm text-blue-600">{b.profile}</td>
                      <td className="px-5 py-4 text-sm text-slate-600 tabular-nums">{b.chargeTemp.toFixed(1)}°C</td>
                      <td className="px-5 py-4 text-sm text-slate-600 tabular-nums">{b.dev.toFixed(1)}%</td>
                      <td className="px-5 py-4 text-sm text-slate-600 tabular-nums">{b.yieldPct.toFixed(1)}%</td>
                      <td className="px-5 py-4">
                        {b.score !== null ? (
                          <span className={`text-sm font-bold ${
                            b.score >= 90 ? 'text-emerald-600' :
                            b.score >= 85 ? 'text-blue-600' :
                            'text-red-500'
                          }`}>
                            {b.score.toFixed(1)}
                          </span>
                        ) : (
                          <span className="text-sm text-slate-400">&mdash;</span>
                        )}
                      </td>
                      <td className="px-5 py-4">
                        <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium ${
                          b.status === 'Synced' ? 'bg-emerald-50 text-emerald-700' :
                          b.status === 'Draft' ? 'bg-amber-50 text-amber-700' :
                          'bg-red-50 text-red-700'
                        }`}>
                          {b.status === 'Synced' && <Check className="w-3 h-3" />}
                          {b.status}
                        </span>
                      </td>

                      {/* Actions dropdown */}
                      <td className="px-5 py-4" onClick={e => e.stopPropagation()}>
                        <div className="relative" ref={openDropdown === b.id ? dropdownRef : undefined}>
                          <button
                            onClick={() => setOpenDropdown(prev => prev === b.id ? null : b.id)}
                            className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
                          >
                            <MoreVertical className="w-4 h-4" />
                          </button>
                          {openDropdown === b.id && (
                            <div
                              className="absolute right-0 top-full mt-1 w-48 bg-white rounded-xl border border-slate-200 shadow-lg py-1.5 z-20"
                              style={{ animation: 'fadeIn 0.1s ease-out' }}
                            >
                              <DropdownItem icon={<Eye className="w-4 h-4" />} label="View Details" onClick={() => { setOpenDropdown(null); navigate(`/roasts/${b.id}`) }} />
                              <DropdownItem icon={<FileDown className="w-4 h-4" />} label="Export PDF" onClick={() => handleExport(b.id)} />
                              <DropdownItem icon={<Copy className="w-4 h-4" />} label="Duplicate" onClick={() => handleDuplicate(b.id)} />
                              <div className="border-t border-slate-100 my-1" />
                              <DropdownItem
                                icon={<Trash2 className="w-4 h-4" />}
                                label="Delete Batch"
                                danger
                                onClick={() => { setOpenDropdown(null); setDeleteTarget({ id: b.id, coffee: b.coffee }) }}
                              />
                            </div>
                          )}
                        </div>
                      </td>
                    </tr>
                  )
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {sorted.length > 0 && (
          <div className="flex items-center justify-between px-5 py-4 border-t border-slate-100">
            <p className="text-sm text-slate-500">
              Showing {((safePage - 1) * ITEMS_PER_PAGE) + 1} to {Math.min(safePage * ITEMS_PER_PAGE, sorted.length)} of {sorted.length} results
            </p>
            <div className="flex items-center gap-1">
              <button
                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                disabled={safePage === 1}
                className="p-2 text-slate-400 hover:text-slate-600 rounded transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              {getPageRange().map((p, i) =>
                p === '...' ? (
                  <span key={`dots-${i}`} className="w-9 h-9 flex items-center justify-center text-sm text-slate-400">...</span>
                ) : (
                  <button
                    key={p}
                    onClick={() => setCurrentPage(p)}
                    className={`w-9 h-9 text-sm font-medium rounded-lg transition-colors ${
                      p === safePage ? 'bg-navy-800 text-white' : 'text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    {p}
                  </button>
                )
              )}
              <button
                onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                disabled={safePage === totalPages}
                className="p-2 text-slate-400 hover:text-slate-600 rounded transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* ─── Delete Confirmation Modal ─── */}
      <ConfirmDeleteModal
        open={!!deleteTarget}
        title="Delete Batch"
        message={`Are you sure you want to delete batch #${deleteTarget?.id}${deleteTarget?.coffee ? ` (${deleteTarget.coffee})` : ''}? This action cannot be undone.`}
        onConfirm={() => deleteTarget && handleDelete(deleteTarget.id)}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  )
}

// ── Sub-components ─────────────────────────────────────────────────

function FilterSelect({ label, value, options, onChange }: {
  label: string
  value: string
  options: string[]
  onChange: (v: string) => void
}) {
  return (
    <div className="flex-1 min-w-0">
      <p className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider mb-1.5">{label}</p>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`w-full px-3 py-2 border rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 transition-colors ${
          value !== options[0] ? 'border-blue-300 text-blue-700' : 'border-slate-200 text-slate-700'
        }`}
      >
        {options.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
    </div>
  )
}

function DropdownItem({ icon, label, danger, onClick }: {
  icon: React.ReactNode
  label: string
  danger?: boolean
  onClick: () => void
}) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-2.5 px-3.5 py-2 text-sm transition-colors ${
        danger
          ? 'text-red-600 hover:bg-red-50'
          : 'text-slate-700 hover:bg-slate-50'
      }`}
    >
      {icon}
      {label}
    </button>
  )
}
