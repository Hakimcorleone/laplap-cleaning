import { useEffect, useState } from 'react'
import { Briefcase, RotateCcw, Sparkles, User } from 'lucide-react'
import { Toaster } from '@/components/ui/toast'
import { cn } from '@/lib/utils'
import { db } from '@/store'
import Customer from '@/views/Customer'
import Owner from '@/views/Owner'
import Maid from '@/views/Maid'

const ROLES = [['customer', User, 'Customer'], ['owner', Briefcase, 'Owner'], ['team', Sparkles, 'Team cleaner', 'Team']]

export default function App() {
  const [role, setRole] = useState(() => {
    const h = location.hash
    if (h.startsWith('#team')) return 'team'
    if (h === '#owner') return 'owner'
    return localStorage.getItem('laplap-role') || 'customer'
  })
  useEffect(() => { localStorage.setItem('laplap-role', role); if (role !== 'customer') scrollTo(0, 0) }, [role])
  return (
    <>
      <div className="sticky top-0 z-40 flex h-11 items-center gap-2 bg-[#0b1220] px-3 text-xs text-white/80 sm:px-5">
        <span className="rounded bg-sun px-1.5 py-0.5 font-bold text-navy">DEMO</span>
        <span className="hidden md:inline">Tengok sebagai</span>
        <div className="flex gap-1">
          {ROLES.map(([v, I, l, short]) => (
            <button key={v} onClick={() => setRole(v)} className={cn('flex items-center gap-1.5 rounded-md px-2.5 py-1.5 font-semibold transition', role === v ? 'bg-white text-navy' : 'hover:bg-white/10')}><I className="size-3.5" />{short ? <><span className="sm:hidden">{short}</span><span className="hidden sm:inline">{l}</span></> : l}</button>
          ))}
        </div>
        <button onClick={() => confirm('Reset semua data demo?') && db.reset()} className="ml-auto flex items-center gap-1.5 rounded-md px-2 py-1.5 hover:bg-white/10"><RotateCcw className="size-3.5" /><span className="hidden sm:inline">Reset data</span></button>
      </div>
      {role === 'customer' && <Customer />}
      {role === 'owner' && <Owner />}
      {role === 'team' && <Maid />}
      <Toaster />
    </>
  )
}
