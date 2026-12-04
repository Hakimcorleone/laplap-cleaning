import { useState } from 'react'
import { Badge } from '@/components/ui/badge'
import { NativeSelect } from '@/components/ui/input'
import { db, today, useDB } from '@/store'
import { Logo } from './Customer'
import { JobCard } from './Owner'

export default function Maid() {
  const { maids, bookings } = useDB()
  const [id, setId] = useState(() => (location.hash.match(/#team-(m\d+)/) || [])[1] || 'm1')
  const t = today()
  const L = bookings.filter((b) => b.maid === id && b.status !== 'cancelled' && b.date >= t).sort((a, b) => (a.date + a.slot).localeCompare(b.date + b.slot))
  const done = bookings.filter((b) => b.maid === id && b.status === 'done').length
  return (
    <div className="min-h-[calc(100vh-44px)] bg-muted/40">
      <header className="sticky top-[44px] z-30 border-b bg-white">
        <div className="mx-auto flex h-16 max-w-xl items-center gap-3 px-5"><Logo /><Badge variant="secondary" className="ml-auto">Jadual team</Badge></div>
      </header>
      <main className="mx-auto max-w-xl space-y-4 px-5 py-6">
        <div className="flex items-end gap-3">
          <div className="mr-auto"><h1 className="text-2xl font-extrabold text-navy">{db.maidName(id)}</h1><p className="text-sm text-muted-foreground">{L.length} job akan datang · {done} selesai</p></div>
          <NativeSelect value={id} onChange={(e) => setId(e.target.value)} className="w-auto">{maids.map((m) => <option key={m.id} value={m.id}>{m.name.split(' · ')[0]}</option>)}</NativeSelect>
        </div>
        {L.length ? L.map((b) => <JobCard key={b.id} b={b} />) : <p className="py-10 text-center text-muted-foreground">Tiada job akan datang.</p>}
        <p className="pt-2 text-center text-xs text-muted-foreground">Team cuma nampak job yang di-assign kepada mereka.</p>
      </main>
    </div>
  )
}
