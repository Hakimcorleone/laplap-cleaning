import { useMemo, useState } from 'react'
import { CalendarDays, CalendarPlus, Check, ChevronLeft, ChevronRight, ClipboardList, Download, MapPin, MessageCircle, Navigation, Sun, Users, Wallet, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { NativeSelect, Separator } from '@/components/ui/input'
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog'
import { toast } from '@/components/ui/toast'
import { cn } from '@/lib/utils'
import { BIZ, STATUS, addon, db, fmtD, gcalLink, iso, mapsLink, rm, slotLabel, svc, today, useDB, waLink } from '@/store'
import { Logo } from './Customer'


function Kpi({ icon: I, label, value, tone }) {
  return (
    <Card><CardContent className="flex items-center gap-4 p-5">
      <span className={cn('grid size-11 place-items-center rounded-lg', tone)}><I className="size-5" /></span>
      <div><p className="text-2xl font-extrabold text-navy">{value}</p><p className="text-xs font-medium text-muted-foreground">{label}</p></div>
    </CardContent></Card>
  )
}

function BookingDialog({ id, onClose }) {
  const { bookings, maids } = useDB()
  const b = bookings.find((x) => x.id === id)
  if (!b) return null
  const s = svc(b.service)
  const act = (patch, msg) => { db.update(b.id, patch); toast(msg) }
  const confirmMsg = `Salam ${b.name}, tempahan ${b.id} untuk ${fmtD(b.date)} ${slotLabel(b.slot)} dah disahkan. Terima kasih pilih ${BIZ.name}.`
  const remindMsg = `Salam ${b.name}, peringatan: team ${BIZ.name} akan sampai ${fmtD(b.date)} pukul ${slotLabel(b.slot)}. Baki ${rm(b.total - b.deposit)} dibayar selepas siap.`
  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent onClose={onClose} className="sm:max-w-xl">
        <div className="flex items-center gap-3 pr-8"><DialogTitle>{b.id}</DialogTitle><Badge variant={b.status}>{STATUS[b.status]}</Badge></div>
        <DialogDescription className="mt-1">Ditempah {fmtD(b.created)}</DialogDescription>
        <div className="mt-5 grid grid-cols-[110px_1fr] gap-x-4 gap-y-2.5 text-sm">
          <span className="text-muted-foreground">Customer</span><span className="font-semibold">{b.name} · <a className="text-primary hover:underline" href={waLink(b.phone, `Salam ${b.name}, ni ${BIZ.name}.`)} target="_blank" rel="noopener">+{b.phone}</a></span>
          <span className="text-muted-foreground">Tarikh</span><span className="font-semibold">{fmtD(b.date, { weekday: 'long', day: 'numeric', month: 'long' })}, {slotLabel(b.slot)}</span>
          <span className="text-muted-foreground">Servis</span><span>{s.name} ({s.hours} jam){b.addons.map((a) => <span key={a} className="block text-muted-foreground">+ {addon(a).name}</span>)}</span>
          <span className="text-muted-foreground">Alamat</span><span>{b.address}<span className="block text-muted-foreground">{b.housetype}</span></span>
          <span className="text-muted-foreground">Nota</span><span>{b.notes || '—'}</span>
          <span className="text-muted-foreground">Bayaran</span><span>{rm(b.total)} · deposit <b>{rm(b.deposit)}</b> · baki {rm(b.total - b.deposit)}</span>
          <span className="self-center text-muted-foreground">Team</span>
          <NativeSelect value={b.maid || ''} onChange={(e) => act({ maid: e.target.value || null }, 'Team dikemas kini')} className="h-9">
            <option value="">Belum assign</option>{maids.map((m) => <option key={m.id} value={m.id}>{m.name}</option>)}
          </NativeSelect>
        </div>
        {b.receipt && <div className="mt-5"><p className="mb-2 text-sm font-semibold">Resit deposit</p>
          {b.receipt.startsWith('data:application/pdf')
            ? <Button variant="outline" size="sm" href={b.receipt} download={`resit-${b.id}.pdf`}><Download />Muat turun resit PDF</Button>
            : <img src={b.receipt} alt={`Resit deposit ${b.id}`} className="max-h-64 rounded-lg border" />}</div>}
        <Separator className="my-5" />
        <div className="flex flex-wrap gap-2">
          {b.status === 'pending' && <Button onClick={() => act({ status: 'confirmed' }, 'Tempahan disahkan')}><Check />Resit OK, sahkan</Button>}
          {b.status === 'confirmed' && <Button onClick={() => act({ status: 'done' }, 'Ditanda selesai')}><Check />Tanda selesai</Button>}
          {['pending', 'confirmed'].includes(b.status) && <Button variant="ghost" className="text-destructive" onClick={() => confirm('Batal tempahan ni?') && act({ status: 'cancelled' }, 'Tempahan dibatalkan')}><X />Batal</Button>}
          <Button variant="outline" href={gcalLink(b, db.maidName(b.maid))} target="_blank" rel="noopener"><CalendarPlus />Google Calendar</Button>
          <Button variant="whatsapp" href={waLink(b.phone, b.status === 'pending' ? confirmMsg : remindMsg)} target="_blank" rel="noopener"><MessageCircle />{b.status === 'pending' ? 'WhatsApp pengesahan' : 'WhatsApp peringatan'}</Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}

function Bookings({ open }) {
  const { bookings } = useDB()
  const [f, setF] = useState('active')
  const list = bookings.filter((b) => f === 'all' || (f === 'active' ? ['pending', 'confirmed'].includes(b.status) : b.status === f)).sort((a, b) => (a.date + a.slot).localeCompare(b.date + b.slot))
  const filters = [['active', 'Aktif'], ['pending', 'Tunggu semakan'], ['confirmed', 'Confirmed'], ['done', 'Selesai'], ['all', 'Semua']]
  return (
    <Card>
      <div className="flex flex-wrap items-center gap-2 border-b p-4">
        <h2 className="mr-auto text-lg font-bold text-navy">Tempahan</h2>
        {filters.map(([v, l]) => <Button key={v} size="sm" variant={f === v ? 'default' : 'ghost'} onClick={() => setF(v)}>{l}</Button>)}
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead><tr className="border-b bg-muted/50 text-left text-xs uppercase tracking-wide text-muted-foreground">
            <th className="px-4 py-3 font-semibold">Tarikh</th><th className="px-4 py-3 font-semibold">Customer</th><th className="px-4 py-3 font-semibold">Servis</th><th className="px-4 py-3 font-semibold">Team</th><th className="px-4 py-3 font-semibold">Status</th><th />
          </tr></thead>
          <tbody>
            {list.map((b) => (
              <tr key={b.id} className="cursor-pointer border-b last:border-0 hover:bg-muted/40" onClick={() => open(b.id)}>
                <td className="px-4 py-3"><p className="font-semibold">{fmtD(b.date)}</p><p className="text-xs text-muted-foreground">{slotLabel(b.slot)}</p></td>
                <td className="px-4 py-3"><p className="font-semibold">{b.name}</p><p className="max-w-[220px] truncate text-xs text-muted-foreground">{b.address}</p></td>
                <td className="px-4 py-3"><p>{svc(b.service).name}</p><p className="text-xs text-muted-foreground">{rm(b.total)}</p></td>
                <td className="px-4 py-3 text-muted-foreground">{b.maid ? db.maidName(b.maid).split(' · ')[0] : <span className="text-amber-700">Belum assign</span>}</td>
                <td className="px-4 py-3"><Badge variant={b.status}>{STATUS[b.status]}</Badge></td>
                <td className="px-4 py-3 text-right"><Button size="sm" variant="outline">Buka</Button></td>
              </tr>
            ))}
            {!list.length && <tr><td colSpan={6} className="px-4 py-10 text-center text-muted-foreground">Tiada tempahan</td></tr>}
          </tbody>
        </table>
      </div>
    </Card>
  )
}

function Calendar({ open }) {
  const { bookings } = useDB()
  const [m, setM] = useState(() => { const d = new Date(); d.setDate(1); return d })
  const cells = useMemo(() => {
    const first = new Date(m), start = new Date(first); start.setDate(1 - ((first.getDay() + 6) % 7))
    return Array.from({ length: 42 }, (_, i) => { const d = new Date(start); d.setDate(start.getDate() + i); return d })
  }, [m])
  const shift = (n) => setM((x) => { const d = new Date(x); d.setMonth(d.getMonth() + n); return d })
  const t = today()
  return (
    <Card>
      <div className="flex items-center gap-2 border-b p-4">
        <h2 className="mr-auto text-lg font-bold capitalize text-navy">{m.toLocaleDateString('ms-MY', { month: 'long', year: 'numeric' })}</h2>
        <Button size="icon" variant="outline" onClick={() => shift(-1)}><ChevronLeft /></Button>
        <Button size="sm" variant="outline" onClick={() => { const d = new Date(); d.setDate(1); setM(d) }}>Bulan ni</Button>
        <Button size="icon" variant="outline" onClick={() => shift(1)}><ChevronRight /></Button>
      </div>
      <div className="grid grid-cols-7 gap-px bg-border text-xs">
        {['Isn', 'Sel', 'Rab', 'Kha', 'Jum', 'Sab', 'Ahd'].map((d) => <div key={d} className="bg-muted/60 py-2 text-center font-semibold text-muted-foreground">{d}</div>)}
        {cells.map((d) => {
          const ds = iso(d); const ev = bookings.filter((b) => b.date === ds && b.status !== 'cancelled').sort((a, b) => a.slot.localeCompare(b.slot))
          return (
            <div key={ds} className={cn('min-h-24 bg-white p-1.5', d.getMonth() !== m.getMonth() && 'bg-muted/30 text-muted-foreground/60')}>
              <span className={cn('inline-grid size-6 place-items-center rounded-full font-semibold', ds === t && 'bg-primary text-white')}>{d.getDate()}</span>
              {ev.map((b) => (
                <button key={b.id} onClick={() => open(b.id)} className={cn('mt-1 block w-full truncate rounded px-1.5 py-1 text-left text-[11px] font-semibold', b.status === 'pending' ? 'bg-amber-100 text-amber-900' : b.status === 'done' ? 'bg-emerald-50 text-emerald-800' : 'bg-sky-100 text-sky-900')}>
                  {b.slot.slice(0, 2)} {b.name.split(' ').slice(-1)}
                </button>
              ))}
            </div>
          )
        })}
      </div>
      <div className="flex flex-wrap gap-4 p-4 text-xs text-muted-foreground">
        <span className="flex items-center gap-1.5"><span className="size-2.5 rounded-sm bg-amber-200" />Tunggu semakan</span>
        <span className="flex items-center gap-1.5"><span className="size-2.5 rounded-sm bg-sky-200" />Confirmed</span>
        <span className="flex items-center gap-1.5"><span className="size-2.5 rounded-sm bg-emerald-200" />Selesai</span>
        <span className="ml-auto">Versi sebenar boleh sync terus dengan Google Calendar.</span>
      </div>
    </Card>
  )
}

export function JobCard({ b, showTeam }) {
  const s = svc(b.service)
  return (
    <Card><CardContent className="p-5">
      <div className="flex items-start justify-between gap-3">
        <div><p className="text-xs font-semibold uppercase tracking-wide text-primary">{fmtD(b.date)} · {slotLabel(b.slot)}</p><h3 className="mt-1 text-lg font-bold text-navy">{s.name}</h3></div>
        <Badge variant={b.status}>{STATUS[b.status]}</Badge>
      </div>
      <div className="mt-3 space-y-1.5 text-sm">
        <p className="font-semibold">{b.name}</p>
        <p className="flex gap-2 text-muted-foreground"><MapPin className="mt-0.5 size-4 shrink-0" />{b.address} · {b.housetype}</p>
        {b.addons.length > 0 && <p className="text-muted-foreground">Tambahan: {b.addons.map((a) => addon(a).name).join(', ')}</p>}
        {b.notes && <p className="rounded-md bg-amber-50 px-3 py-2 text-amber-900">Nota: {b.notes}</p>}
        {showTeam && <p className="text-muted-foreground">Team: {db.maidName(b.maid)}</p>}
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        <Button size="sm" variant="outline" href={mapsLink(b.address)} target="_blank" rel="noopener"><Navigation />Maps</Button>
        <Button size="sm" variant="whatsapp" href={waLink(b.phone, `Salam ${b.name}, team ${BIZ.name} dalam perjalanan, sampai dalam 15 minit.`)} target="_blank" rel="noopener"><MessageCircle />On the way</Button>
        {b.status === 'confirmed' && <Button size="sm" onClick={() => { db.update(b.id, { status: 'done' }); toast('Job ditanda siap') }}><Check />Siap</Button>}
      </div>
    </CardContent></Card>
  )
}

function Today() {
  const { bookings } = useDB()
  const L = bookings.filter((b) => b.date === today() && b.status !== 'cancelled').sort((a, b) => a.slot.localeCompare(b.slot))
  return <div className="grid gap-4 md:grid-cols-2">{L.length ? L.map((b) => <JobCard key={b.id} b={b} showTeam />) : <p className="text-muted-foreground">Tiada job hari ini.</p>}</div>
}

function Team() {
  const { maids, bookings } = useDB()
  const t = today()
  return (
    <Card><div className="border-b p-4"><h2 className="text-lg font-bold text-navy">Team cleaner</h2><p className="text-sm text-muted-foreground">Setiap team dapat link jadual sendiri dan nampak job dia sahaja.</p></div>
      <div className="divide-y">{maids.map((m) => (
        <div key={m.id} className="flex flex-wrap items-center gap-4 p-4">
          <span className="grid size-10 place-items-center rounded-full bg-accent font-bold text-accent-foreground">{m.name.split(' ').pop()[0]}</span>
          <div className="mr-auto"><p className="font-semibold">{m.name}</p><p className="text-xs text-muted-foreground">{bookings.filter((b) => b.maid === m.id && b.status === 'confirmed' && b.date >= t).length} job akan datang · {bookings.filter((b) => b.maid === m.id && b.status === 'done').length} selesai</p></div>
          <Button size="sm" variant="whatsapp" href={waLink(m.phone, `Salam, ni link jadual kerja awak: ${location.href.split('#')[0]}#team-${m.id}`)} target="_blank" rel="noopener"><MessageCircle />Hantar link jadual</Button>
        </div>))}
      </div>
    </Card>
  )
}

function exportIcs(bookings) {
  const p = (n) => String(n).padStart(2, '0'); const L = bookings.filter((b) => b.status === 'confirmed')
  const esc = (t) => t.replace(/[\\;,]/g, (c) => '\\' + c).replace(/\n/g, '\\n')
  const stamp = new Date().toISOString().replace(/[-:]/g, '').slice(0, 15) + 'Z'
  const ev = L.map((b) => { const s = svc(b.service); const h = +b.slot.slice(0, 2); const d = b.date.replace(/-/g, '')
    return ['BEGIN:VEVENT', `UID:${b.id}@laplap`, `DTSTAMP:${stamp}`, `DTSTART;TZID=Asia/Kuala_Lumpur:${d}T${p(h)}0000`, `DTEND;TZID=Asia/Kuala_Lumpur:${d}T${p(h + s.hours)}0000`,
      `SUMMARY:${esc(`${s.name} - ${b.name}`)}`, `LOCATION:${esc(b.address)}`, `DESCRIPTION:${esc(`${b.id} · +${b.phone} · ${db.maidName(b.maid)}`)}`, 'END:VEVENT'].join('\r\n') })
  const tz = ['BEGIN:VTIMEZONE', 'TZID:Asia/Kuala_Lumpur', 'BEGIN:STANDARD', 'DTSTART:19700101T000000', 'TZOFFSETFROM:+0800', 'TZOFFSETTO:+0800', 'TZNAME:MYT', 'END:STANDARD', 'END:VTIMEZONE']
  const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//LapLap//MS', 'CALSCALE:GREGORIAN', ...tz, ...ev, 'END:VCALENDAR'].join('\r\n') + '\r\n'
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' })); a.download = 'laplap-jobs.ics'; a.click(); toast(`${L.length} job dieksport`)
}

export default function Owner() {
  const DB = useDB()
  const [tab, setTab] = useState('bookings')
  const [openId, setOpenId] = useState(null)
  const t = today(); const act = DB.bookings.filter((b) => b.status !== 'cancelled')
  const month = DB.bookings.filter((b) => ['confirmed', 'done'].includes(b.status) && b.date.slice(0, 7) === t.slice(0, 7)).reduce((a, b) => a + b.total, 0)
  const pending = DB.bookings.filter((b) => b.status === 'pending').length
  const nav = [['bookings', ClipboardList, 'Tempahan', pending], ['calendar', CalendarDays, 'Kalendar'], ['today', Sun, 'Hari ini'], ['team', Users, 'Team']]
  return (
    <div className="min-h-[calc(100vh-44px)] bg-muted/40">
      <header className="sticky top-[44px] z-30 border-b bg-white">
        <div className="mx-auto flex h-16 max-w-6xl items-center gap-4 px-5">
          <Logo /><Badge variant="secondary" className="hidden sm:inline-flex">Panel owner</Badge>
          <Button size="sm" variant="outline" className="ml-auto" onClick={() => exportIcs(DB.bookings)}><Download />Export .ics</Button>
        </div>
        <div className="mx-auto flex max-w-6xl gap-1 overflow-x-auto px-5">
          {nav.map(([v, I, l, n]) => (
            <button key={v} onClick={() => setTab(v)} className={cn('flex items-center gap-2 border-b-2 px-3 py-3 text-sm font-semibold whitespace-nowrap', tab === v ? 'border-primary text-primary' : 'border-transparent text-muted-foreground hover:text-foreground')}>
              <I className="size-4" />{l}{n > 0 && <span className="rounded-full bg-amber-500 px-1.5 text-[11px] text-white">{n}</span>}
            </button>
          ))}
        </div>
      </header>
      <main className="mx-auto max-w-6xl space-y-6 px-5 py-6">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <Kpi icon={ClipboardList} label="Tunggu semakan resit" value={pending} tone="bg-amber-100 text-amber-700" />
          <Kpi icon={Sun} label="Job hari ini" value={act.filter((b) => b.date === t).length} tone="bg-sky-100 text-sky-700" />
          <Kpi icon={CalendarDays} label="Job akan datang" value={act.filter((b) => b.date > t).length} tone="bg-violet-100 text-violet-700" />
          <Kpi icon={Wallet} label="Nilai confirmed bulan ni" value={rm(month)} tone="bg-emerald-100 text-emerald-700" />
        </div>
        {tab === 'bookings' && <Bookings open={setOpenId} />}
        {tab === 'calendar' && <Calendar open={setOpenId} />}
        {tab === 'today' && <Today />}
        {tab === 'team' && <Team />}
      </main>
      {openId && <BookingDialog id={openId} onClose={() => setOpenId(null)} />}
    </div>
  )
}
