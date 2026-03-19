import { useState, useMemo } from 'react'
import { Search, ArrowUpDown, MoreHorizontal, Plus, X, Trash2, Edit3, Eye, Star, Coffee } from 'lucide-react'
import { useToast } from '../../components/ui/Toast'
import ConfirmDeleteModal from '../../components/modals/ConfirmDeleteModal'

// ── Data ───────────────────────────────────────────────────────────
type CoffeeEntry = {
  id: number
  name: string
  origin: string
  sca: number
  tags: string[]
  notes: string
  img: string
  category: string
  favorite: boolean
}

const initialCoffees: CoffeeEntry[] = [
  { id: 1, name: 'Ethiopia Yirgacheffe', origin: 'Yirgacheffe, Ethiopia', sca: 88, tags: ['Washed', 'Light Roast'], notes: 'Jasmine, Lemon Zest, Bergamot, Honeysuckle', img: '\u{1F1EA}\u{1F1F9}', category: 'Single Origin', favorite: true },
  { id: 2, name: 'Colombia Huila', origin: 'Huila, Colombia', sca: 86, tags: ['Washed', 'Medium Roast'], notes: 'Caramel, Red Apple, Milk Chocolate, Nutty', img: '\u{1F1E8}\u{1F1F4}', category: 'Single Origin', favorite: false },
  { id: 3, name: 'Guatemala Antigua', origin: 'Sacatepequez, Guatemala', sca: 87, tags: ['Natural', 'Medium Roast'], notes: 'Dark Chocolate, Cinnamon, Smoke, Red Cherry', img: '\u{1F1EC}\u{1F1F9}', category: 'Single Origin', favorite: false },
  { id: 4, name: 'Sumatra Mandheling', origin: 'Lintong, Indonesia', sca: 84, tags: ['Giling Basah', 'Dark Roast'], notes: 'Earthy, Cedar, Molasses, Tobacco, Black Peppercorn', img: '\u{1F1EE}\u{1F1E9}', category: 'Single Origin', favorite: false },
  { id: 5, name: 'Kenya Nyeri AA', origin: 'Nyeri, Kenya', sca: 91, tags: ['Washed', 'Light Roast'], notes: 'Blackcurrant, Grapefruit, Brown Sugar, Tomato', img: '\u{1F1F0}\u{1F1EA}', category: 'Specialty', favorite: true },
  { id: 6, name: 'Costa Rica Tarrazu', origin: 'Tarrazu, Costa Rica', sca: 89, tags: ['Honey', 'Medium Roast'], notes: 'Honey, Orange, Almond, Vanilla', img: '\u{1F1E8}\u{1F1F7}', category: 'Specialty', favorite: false },
  { id: 7, name: 'Ethiopia Sidamo', origin: 'Sidamo, Ethiopia', sca: 85, tags: ['Decaf (Swiss Water)', 'Light Roast'], notes: 'Blueberry, Cocoa, Floral, Citrus', img: '\u{1F1EA}\u{1F1F9}', category: 'Decaf', favorite: false },
  { id: 8, name: 'Brazil Santos', origin: 'Mogiana, Brazil', sca: 84, tags: ['Natural', 'Medium Roast'], notes: 'Nuts, Chocolate, Caramel, Low Acidity', img: '\u{1F1E7}\u{1F1F7}', category: 'Single Origin', favorite: false },
  { id: 9, name: 'Rwanda Nyamasheke', origin: 'Nyamasheke, Rwanda', sca: 90, tags: ['Washed', 'Light Roast'], notes: 'Peach, Hibiscus, Lime, Silky Body', img: '\u{1F1F7}\u{1F1FC}', category: 'Specialty', favorite: true },
  { id: 10, name: 'Panama Geisha', origin: 'Boquete, Panama', sca: 93, tags: ['Washed', 'Light Roast'], notes: 'Jasmine, Tropical Fruit, Rose, Honey', img: '\u{1F1F5}\u{1F1E6}', category: 'Specialty', favorite: true },
  { id: 11, name: 'House Blend', origin: 'Brazil/Colombia/Ethiopia', sca: 86, tags: ['Blend', 'Medium Roast'], notes: 'Balanced, Chocolate, Citrus, Smooth', img: '\u2615', category: 'Blends', favorite: false },
]

const categories = ['All Varieties', 'Single Origin', 'Specialty', 'Decaf', 'Blends']
type SortOpt = 'name' | 'sca-desc' | 'sca-asc' | 'origin'

// ── Component ──────────────────────────────────────────────────────
export default function CoffeeLibraryPage() {
  const { toast } = useToast()

  const [coffees, setCoffees] = useState(initialCoffees)
  const [activeCategory, setActiveCategory] = useState('All Varieties')
  const [search, setSearch] = useState('')
  const [sortBy, setSortBy] = useState<SortOpt>('name')
  const [showSortMenu, setShowSortMenu] = useState(false)
  const [addModalOpen, setAddModalOpen] = useState(false)
  const [viewCoffee, setViewCoffee] = useState<CoffeeEntry | null>(null)
  const [deleteTarget, setDeleteTarget] = useState<CoffeeEntry | null>(null)
  const [openDropdown, setOpenDropdown] = useState<number | null>(null)

  const filtered = useMemo(() => {
    let data = [...coffees]

    if (activeCategory !== 'All Varieties') {
      data = data.filter(c => c.category === activeCategory)
    }

    if (search.trim()) {
      const q = search.toLowerCase()
      data = data.filter(c =>
        c.name.toLowerCase().includes(q) ||
        c.origin.toLowerCase().includes(q) ||
        c.notes.toLowerCase().includes(q)
      )
    }

    data.sort((a, b) => {
      if (sortBy === 'name') return a.name.localeCompare(b.name)
      if (sortBy === 'sca-desc') return b.sca - a.sca
      if (sortBy === 'sca-asc') return a.sca - b.sca
      if (sortBy === 'origin') return a.origin.localeCompare(b.origin)
      return 0
    })

    return data
  }, [coffees, activeCategory, search, sortBy])

  function toggleFavorite(id: number) {
    setCoffees(prev => prev.map(c => c.id === id ? { ...c, favorite: !c.favorite } : c))
    const coffee = coffees.find(c => c.id === id)
    toast(coffee?.favorite ? `Removed ${coffee.name} from favorites` : `Added ${coffee?.name} to favorites`, 'success')
  }

  function handleDelete() {
    if (!deleteTarget) return
    setCoffees(prev => prev.filter(c => c.id !== deleteTarget.id))
    toast(`${deleteTarget.name} removed from library`, 'success')
    setDeleteTarget(null)
  }

  function handleAddCoffee(data: { name: string; origin: string; sca: number; category: string; notes: string }) {
    const newCoffee: CoffeeEntry = {
      id: Date.now(),
      name: data.name,
      origin: data.origin,
      sca: data.sca,
      tags: [data.category],
      notes: data.notes,
      img: '\u2615',
      category: data.category === 'Blend' ? 'Blends' : 'Single Origin',
      favorite: false,
    }
    setCoffees(prev => [...prev, newCoffee])
    setAddModalOpen(false)
    toast(`${data.name} added to library`, 'success')
  }

  return (
    <div className="space-y-6" style={{ animation: 'fadeIn 0.3s ease-out' }}>
      {/* ─── Header ─── */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-navy-900">Coffee Catalog</h1>
          <p className="text-sm text-slate-500 mt-1">{filtered.length} varieties in your library</p>
        </div>
        <div className="flex gap-2">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search coffees..."
              className="w-[240px] pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-lg text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400"
            />
            {search && (
              <button onClick={() => setSearch('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Sort */}
          <div className="relative">
            <button
              onClick={() => setShowSortMenu(!showSortMenu)}
              className="inline-flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors"
            >
              <ArrowUpDown className="w-4 h-4" /> Sort
            </button>
            {showSortMenu && (
              <div className="absolute right-0 top-full mt-1 w-48 bg-white border border-slate-200 rounded-xl shadow-lg py-1.5 z-20" style={{ animation: 'fadeIn 0.1s ease-out' }}>
                {([['name', 'Name (A-Z)'], ['sca-desc', 'Score (Highest)'], ['sca-asc', 'Score (Lowest)'], ['origin', 'Origin (A-Z)']] as [SortOpt, string][]).map(([key, label]) => (
                  <button
                    key={key}
                    onClick={() => { setSortBy(key); setShowSortMenu(false) }}
                    className={`w-full text-left px-3.5 py-2 text-sm transition-colors ${
                      sortBy === key ? 'text-blue-600 bg-blue-50 font-medium' : 'text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            onClick={() => setAddModalOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2 bg-navy-800 text-white rounded-lg text-sm font-medium hover:bg-navy-700 transition-colors"
          >
            <Plus className="w-4 h-4" /> Add Coffee
          </button>
        </div>
      </div>

      {/* ─── Category Tabs ─── */}
      <div className="flex gap-2">
        {categories.map((cat) => {
          const count = cat === 'All Varieties' ? coffees.length : coffees.filter(c => c.category === cat).length
          return (
            <button
              key={cat}
              onClick={() => { setActiveCategory(cat); setSearch('') }}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                activeCategory === cat
                  ? 'bg-navy-800 text-white'
                  : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              {cat} <span className={`ml-1 ${activeCategory === cat ? 'text-white/70' : 'text-slate-400'}`}>({count})</span>
            </button>
          )
        })}
      </div>

      {/* ─── Coffee Cards Grid ─── */}
      <div className="grid grid-cols-4 gap-5">
        {filtered.map((coffee) => (
          <div key={coffee.id} className="bg-white rounded-xl border border-slate-200 overflow-hidden hover:shadow-md transition-shadow group relative">
            {/* Image */}
            <div className="h-44 bg-gradient-to-br from-amber-900 to-amber-800 relative flex items-center justify-center">
              <span className="text-6xl">{coffee.img}</span>
              <div className="absolute top-3 right-3 px-2.5 py-1 bg-white/90 backdrop-blur-sm rounded-md text-xs font-bold text-navy-900">
                SCA {coffee.sca}
              </div>
              {/* Favorite star */}
              <button
                onClick={(e) => { e.stopPropagation(); toggleFavorite(coffee.id) }}
                className="absolute top-3 left-3 p-1.5 rounded-lg bg-black/20 backdrop-blur-sm hover:bg-black/30 transition-colors"
              >
                <Star className={`w-4 h-4 ${coffee.favorite ? 'text-yellow-400 fill-yellow-400' : 'text-white/70'}`} />
              </button>
            </div>
            {/* Content */}
            <div className="p-4">
              <div className="flex items-start justify-between">
                <div className="cursor-pointer" onClick={() => setViewCoffee(coffee)}>
                  <h3 className="text-base font-semibold text-navy-900 hover:text-blue-600 transition-colors">{coffee.name}</h3>
                  <p className="text-xs text-slate-500 mt-0.5">{coffee.origin}</p>
                </div>
                <div className="relative">
                  <button
                    onClick={() => setOpenDropdown(openDropdown === coffee.id ? null : coffee.id)}
                    className="p-1 text-slate-400 hover:text-slate-600 rounded opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <MoreHorizontal className="w-4 h-4" />
                  </button>
                  {openDropdown === coffee.id && (
                    <div className="absolute right-0 top-full mt-1 w-40 bg-white border border-slate-200 rounded-xl shadow-lg py-1.5 z-20" style={{ animation: 'fadeIn 0.1s ease-out' }}>
                      <button onClick={() => { setOpenDropdown(null); setViewCoffee(coffee) }} className="w-full flex items-center gap-2 px-3.5 py-2 text-sm text-slate-700 hover:bg-slate-50">
                        <Eye className="w-4 h-4" /> View Details
                      </button>
                      <button onClick={() => { setOpenDropdown(null); toast('Opening editor...', 'info') }} className="w-full flex items-center gap-2 px-3.5 py-2 text-sm text-slate-700 hover:bg-slate-50">
                        <Edit3 className="w-4 h-4" /> Edit
                      </button>
                      <div className="border-t border-slate-100 my-1" />
                      <button onClick={() => { setOpenDropdown(null); setDeleteTarget(coffee) }} className="w-full flex items-center gap-2 px-3.5 py-2 text-sm text-red-600 hover:bg-red-50">
                        <Trash2 className="w-4 h-4" /> Delete
                      </button>
                    </div>
                  )}
                </div>
              </div>
              <div className="flex flex-wrap gap-1.5 mt-3">
                {coffee.tags.map((tag) => (
                  <span
                    key={tag}
                    className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                      tag.includes('Light') ? 'bg-blue-50 text-blue-700 border border-blue-200' :
                      tag.includes('Medium') ? 'bg-amber-50 text-amber-700 border border-amber-200' :
                      tag.includes('Dark') ? 'bg-stone-100 text-stone-700 border border-stone-200' :
                      tag.includes('Washed') ? 'bg-sky-50 text-sky-700 border border-sky-200' :
                      tag.includes('Natural') ? 'bg-green-50 text-green-700 border border-green-200' :
                      tag.includes('Honey') ? 'bg-yellow-50 text-yellow-700 border border-yellow-200' :
                      tag.includes('Decaf') ? 'bg-rose-50 text-rose-700 border border-rose-200' :
                      'bg-purple-50 text-purple-700 border border-purple-200'
                    }`}
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <div className="mt-3">
                <p className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider">Flavor Notes</p>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">{coffee.notes}</p>
              </div>
            </div>
          </div>
        ))}

        {/* Add new card */}
        <div
          onClick={() => setAddModalOpen(true)}
          className="bg-white rounded-xl border-2 border-dashed border-slate-200 flex flex-col items-center justify-center min-h-[320px] cursor-pointer hover:border-blue-300 hover:bg-blue-50/30 transition-all group"
        >
          <div className="w-12 h-12 rounded-full border-2 border-slate-300 flex items-center justify-center group-hover:border-blue-400 transition-colors">
            <Plus className="w-6 h-6 text-slate-400 group-hover:text-blue-500" />
          </div>
          <p className="text-sm font-medium text-slate-500 mt-3 group-hover:text-blue-600">Add New Coffee</p>
        </div>

        {/* Empty state */}
        {filtered.length === 0 && (
          <div className="col-span-4 py-16 text-center">
            <Coffee className="w-10 h-10 text-slate-300 mx-auto mb-3" />
            <p className="font-medium text-slate-500">No coffees found</p>
            <p className="text-sm text-slate-400 mt-1">Try changing your search or category filter</p>
          </div>
        )}
      </div>

      {/* ─── View Detail Modal ─── */}
      {viewCoffee && (
        <div className="fixed inset-0 z-50 flex items-center justify-center" style={{ animation: 'fadeIn 0.15s ease-out' }}>
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setViewCoffee(null)} />
          <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-[520px] overflow-hidden" style={{ animation: 'slideUp 0.2s ease-out' }}>
            <div className="h-48 bg-gradient-to-br from-amber-900 to-amber-800 flex items-center justify-center relative">
              <span className="text-7xl">{viewCoffee.img}</span>
              <button onClick={() => setViewCoffee(null)} className="absolute top-4 right-4 p-2 bg-black/20 backdrop-blur-sm text-white rounded-lg hover:bg-black/30 transition-colors">
                <X className="w-5 h-5" />
              </button>
              <div className="absolute top-4 left-4 px-3 py-1.5 bg-white/90 backdrop-blur-sm rounded-lg text-sm font-bold text-navy-900">
                SCA {viewCoffee.sca}
              </div>
            </div>
            <div className="p-6">
              <h2 className="text-xl font-bold text-navy-900">{viewCoffee.name}</h2>
              <p className="text-sm text-slate-500 mt-1">{viewCoffee.origin}</p>
              <div className="flex flex-wrap gap-1.5 mt-3">
                {viewCoffee.tags.map(tag => (
                  <span key={tag} className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-slate-100 text-slate-700">
                    {tag}
                  </span>
                ))}
                <span className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-blue-50 text-blue-700">{viewCoffee.category}</span>
              </div>
              <div className="mt-4 pt-4 border-t border-slate-100">
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Flavor Notes</p>
                <p className="text-sm text-slate-700 leading-relaxed">{viewCoffee.notes}</p>
              </div>
              <div className="flex gap-3 mt-5">
                <button onClick={() => { setViewCoffee(null); toast('Opening editor...', 'info') }} className="flex-1 py-2.5 border border-slate-200 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors inline-flex items-center justify-center gap-2">
                  <Edit3 className="w-4 h-4" /> Edit
                </button>
                <button onClick={() => setViewCoffee(null)} className="flex-1 py-2.5 bg-navy-800 text-white rounded-lg text-sm font-medium hover:bg-navy-700 transition-colors">
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ─── Add Coffee Modal ─── */}
      {addModalOpen && <AddCoffeeModal onClose={() => setAddModalOpen(false)} onAdd={handleAddCoffee} />}

      {/* ─── Delete Confirmation ─── */}
      <ConfirmDeleteModal
        open={!!deleteTarget}
        title="Remove Coffee"
        message={`Are you sure you want to remove "${deleteTarget?.name}" from your coffee library? This won't affect existing roast records.`}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  )
}

// ── Add Coffee Modal ───────────────────────────────────────────────
function AddCoffeeModal({ onClose, onAdd }: {
  onClose: () => void
  onAdd: (data: { name: string; origin: string; sca: number; category: string; notes: string }) => void
}) {
  const [name, setName] = useState('')
  const [origin, setOrigin] = useState('')
  const [sca, setSca] = useState('')
  const [category, setCategory] = useState('')
  const [notes, setNotes] = useState('')

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    onAdd({ name, origin, sca: Number(sca) || 80, category, notes })
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center" style={{ animation: 'fadeIn 0.15s ease-out' }}>
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-[480px] overflow-hidden" style={{ animation: 'slideUp 0.2s ease-out' }}>
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-navy-800 rounded-lg flex items-center justify-center">
              <Coffee className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-base font-bold text-navy-900">Add New Coffee</h2>
              <p className="text-xs text-slate-500">Add a variety to your library</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">Coffee Name</label>
            <input required value={name} onChange={e => setName(e.target.value)} placeholder="e.g. Ethiopia Yirgacheffe" className="w-full px-3 py-2.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Origin</label>
              <input required value={origin} onChange={e => setOrigin(e.target.value)} placeholder="e.g. Sidamo, Ethiopia" className="w-full px-3 py-2.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">SCA Score</label>
              <input required type="number" min="60" max="100" step="0.5" value={sca} onChange={e => setSca(e.target.value)} placeholder="e.g. 88" className="w-full px-3 py-2.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">Category</label>
            <select required value={category} onChange={e => setCategory(e.target.value)} className="w-full px-3 py-2.5 border border-slate-200 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400">
              <option value="">Select category...</option>
              <option>Single Origin</option>
              <option>Specialty</option>
              <option>Decaf</option>
              <option>Blend</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">Flavor Notes</label>
            <textarea value={notes} onChange={e => setNotes(e.target.value)} rows={2} placeholder="e.g. Jasmine, Lemon, Bergamot" className="w-full px-3 py-2.5 border border-slate-200 rounded-lg text-sm resize-none focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400" />
          </div>
          <div className="flex items-center gap-3 pt-2">
            <button type="button" onClick={onClose} className="flex-1 py-2.5 border border-slate-200 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors">
              Cancel
            </button>
            <button type="submit" className="flex-1 py-2.5 bg-navy-800 text-white rounded-lg text-sm font-medium hover:bg-navy-700 transition-colors inline-flex items-center justify-center gap-2">
              <Plus className="w-4 h-4" /> Add Coffee
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
