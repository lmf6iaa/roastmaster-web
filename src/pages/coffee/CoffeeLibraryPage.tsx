import { useState } from 'react'
import { Search, SlidersHorizontal, ArrowUpDown, MoreHorizontal, Plus } from 'lucide-react'

const categories = ['All Varieties', 'Single Origin', 'Decaf', 'Specialty', 'Blends']

const coffees = [
  { name: 'Ethiopia Yirgacheffe', origin: 'Yirgacheffe, Ethiopia', sca: 88, tags: ['Washed', 'Light Roast'], notes: 'Jasmine, Lemon Zest, Bergamot, Honeysuckle', img: '🇪🇹' },
  { name: 'Colombia Huila', origin: 'Huila, Colombia', sca: 86, tags: ['Washed', 'Medium Roast'], notes: 'Caramel, Red Apple, Milk Chocolate, Nutty', img: '🇨🇴' },
  { name: 'Guatemala Antigua', origin: 'Sacatepequez, Guatemala', sca: 87, tags: ['Natural', 'Medium Roast'], notes: 'Dark Chocolate, Cinnamon, Smoke, Red Cherry', img: '🇬🇹' },
  { name: 'Sumatra Mandheling', origin: 'Lintong, Indonesia', sca: 84, tags: ['Giling Basah', 'Dark Roast'], notes: 'Earthy, Cedar, Molasses, Tobacco, Black Peppercorn', img: '🇮🇩' },
  { name: 'Kenya Nyeri AA', origin: 'Nyeri, Kenya', sca: 91, tags: ['Washed', 'Light Roast'], notes: 'Blackcurrant, Grapefruit, Brown Sugar, Tomato', img: '🇰🇪' },
  { name: 'Costa Rica Tarrazu', origin: 'Tarrazu, Costa Rica', sca: 89, tags: ['Honey', 'Medium Roast'], notes: 'Honey, Orange, Almond, Vanilla', img: '🇨🇷' },
  { name: 'Ethiopia Sidamo', origin: 'Sidamo, Ethiopia', sca: 85, tags: ['Decaf (Swiss Water)', 'Light Roast'], notes: 'Blueberry, Cocoa, Floral, Citrus', img: '🇪🇹' },
  { name: 'Brazil Santos', origin: 'Mogiana, Brazil', sca: 84, tags: ['Natural', 'Medium Roast'], notes: 'Nuts, Chocolate, Caramel, Low Acidity', img: '🇧🇷' },
]

export default function CoffeeLibraryPage() {
  const [activeCategory, setActiveCategory] = useState('All Varieties')

  return (
    <div className="space-y-6" style={{ animation: 'fadeIn 0.3s ease-out' }}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-navy-900">Coffee Catalog</h1>
          <p className="text-sm text-slate-500 mt-1">Manage and curate your professional bean library.</p>
        </div>
        <div className="flex gap-2">
          <button className="inline-flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors">
            <SlidersHorizontal className="w-4 h-4" /> Filter
          </button>
          <button className="inline-flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors">
            <ArrowUpDown className="w-4 h-4" /> Sort
          </button>
        </div>
      </div>

      {/* Category tabs */}
      <div className="flex gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              activeCategory === cat
                ? 'bg-navy-800 text-white'
                : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Coffee cards grid */}
      <div className="grid grid-cols-4 gap-5">
        {coffees.map((coffee) => (
          <div key={coffee.name} className="bg-white rounded-xl border border-slate-200 overflow-hidden hover:shadow-md transition-shadow group">
            {/* Image placeholder */}
            <div className="h-44 bg-gradient-to-br from-amber-900 to-amber-800 relative flex items-center justify-center">
              <span className="text-6xl">{coffee.img}</span>
              <div className="absolute top-3 right-3 px-2.5 py-1 bg-white/90 backdrop-blur-sm rounded-md text-xs font-bold text-navy-900">
                SCA {coffee.sca}
              </div>
            </div>
            {/* Content */}
            <div className="p-4">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-base font-semibold text-navy-900">{coffee.name}</h3>
                  <p className="text-xs text-slate-500 mt-0.5">{coffee.origin}</p>
                </div>
                <button className="p-1 text-slate-400 hover:text-slate-600 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                  <MoreHorizontal className="w-4 h-4" />
                </button>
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
        <div className="bg-white rounded-xl border-2 border-dashed border-slate-200 flex flex-col items-center justify-center min-h-[320px] cursor-pointer hover:border-blue-300 hover:bg-blue-50/30 transition-all group">
          <div className="w-12 h-12 rounded-full border-2 border-slate-300 flex items-center justify-center group-hover:border-blue-400 transition-colors">
            <Plus className="w-6 h-6 text-slate-400 group-hover:text-blue-500" />
          </div>
          <p className="text-sm font-medium text-slate-500 mt-3 group-hover:text-blue-600">Add New Coffee</p>
        </div>
      </div>
    </div>
  )
}
