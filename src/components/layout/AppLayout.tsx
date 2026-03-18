import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'
import TopBar from './TopBar'
import NewRoastModal from '../modals/NewRoastModal'

export default function AppLayout() {
  const [roastModalOpen, setRoastModalOpen] = useState(false)

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <TopBar onNewRoast={() => setRoastModalOpen(true)} />
        <main className="flex-1 overflow-y-auto p-6">
          <Outlet />
        </main>
      </div>
      <NewRoastModal open={roastModalOpen} onClose={() => setRoastModalOpen(false)} />
    </div>
  )
}
