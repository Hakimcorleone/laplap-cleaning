import { useMemo, useState } from 'react'
import { ArrowRight, BadgeCheck, CalendarCheck, Check, CheckCircle2, Clock, CreditCard, MapPin, MessageCircle, Phone, ShieldCheck, Sparkles, Upload, Users } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input, Label, NativeSelect, Textarea, Separator } from '@/components/ui/input'
import { toast } from '@/components/ui/toast'
import { cn } from '@/lib/utils'
import { ADDONS, BIZ, SERVICES, SLOTS, addDays, addon, db, firstOpen, fmtD, receiptSvg, rm, slotLabel, svc, totalOf, useDB, waLink } from '@/store'

const IMG = (id, w = 1200) => `https://images.unsplash.com/${id}?w=${w}&q=75&auto=format&fit=crop`
const PH = {
  hero: 'photo-1581578731548-c64695cc6952',
  basic: 'photo-1527515637462-cff94eecc1ac',
  deep: 'photo-1584622650111-993a426fbf0a',
  move: 'photo-1556911220-bff31c812dba',
  spray: 'photo-1628177142898-93e36e4e3a50',
}

export function Logo({ className }) {
  return (
    <a href="#top" className={cn('flex items-center gap-2.5', className)}>
      <span className="grid size-9 place-items-center rounded-lg bg-primary text-white"><Sparkles className="size-5" /></span>
      <span className="leading-tight"><span className="block text-[17px] font-extrabold tracking-tight text-navy">Lap Lap</span><span className="block text-[11px] font-semibold uppercase tracking-[.14em] text-primary">Cleaning</span></span>
    </a>
  )
}

function Header() {
  return (
    <header className="sticky top-[44px] z-30 border-b bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <Logo />
        <nav className="hidden items-center gap-7 text-sm font-semibold text-muted-foreground md:flex">
          <a href="#servis" className="hover:text-foreground">Servis & harga</a>
          <a href="#cara" className="hover:text-foreground">Cara tempah</a>
          <a href="#kawasan" className="hover:text-foreground">Kawasan</a>
          <a href="#faq" className="hover:text-foreground">Soalan lazim</a>
        </nav>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" className="hidden sm:inline-flex" href={waLink(BIZ.wa, 'Salam, nak tanya pasal servis cleaning')} target="_blank" rel="noopener"><MessageCircle />WhatsApp</Button>
          <Button size="sm" href="#tempah">Tempah slot</Button>
        </div>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-navy text-white">
      <img src={IMG(PH.hero, 1800)} alt="" className="absolute inset-0 h-full w-full object-cover opacity-35" />
      <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/85 to-navy/30" />
      <div className="relative mx-auto grid max-w-6xl gap-10 px-5 py-20 md:grid-cols-[1.25fr_.75fr] md:py-28">
        <div>
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold"><MapPin className="size-3.5" />{BIZ.area}</div>
          <h1 className="max-w-xl text-4xl font-extrabold leading-[1.08] tracking-tight md:text-[54px]">Rumah bersih, tanpa perlu angkat penyapu.</h1>
          <p className="mt-5 max-w-lg text-lg text-white/80">Team cleaning kami datang ikut slot yang anda pilih. Tempah online dalam 2 minit, bayar deposit, siap.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button size="lg" href="#tempah" className="bg-sun text-navy hover:bg-sun/90">Tempah sekarang<ArrowRight /></Button>
            <Button size="lg" variant="outline" href="#servis" className="border-white/30 bg-transparent text-white hover:bg-white/10 hover:text-white">Tengok harga</Button>
          </div>
          <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm text-white/80">
            <span className="flex items-center gap-2"><ShieldCheck className="size-4 text-sun" />Team tetap, bukan orang luar</span>
            <span className="flex items-center gap-2"><Sparkles className="size-4 text-sun" />Bawa peralatan sendiri</span>
            <span className="flex items-center gap-2"><CalendarCheck className="size-4 text-sun" />Isnin hingga Sabtu</span>
          </div>
        </div>
        <Card className="self-center border-white/10 bg-white text-foreground shadow-2xl">
          <CardContent className="p-6">
            <p className="text-xs font-bold uppercase tracking-[.14em] text-primary">Harga bermula</p>
            <p className="mt-1 text-4xl font-extrabold text-navy">{rm(SERVICES[0].price)}</p>
            <p className="text-sm text-muted-foreground">Basic Cleaning · {SERVICES[0].hours} jam · {SERVICES[0].team} cleaner</p>
            <Separator className="my-5" />
            <ul className="space-y-2.5 text-sm">
              {SERVICES[0].includes.slice(0, 4).map((i) => <li key={i} className="flex gap-2"><Check className="mt-0.5 size-4 shrink-0 text-primary" />{i}</li>)}
            </ul>
            <Button className="mt-6 w-full" href="#tempah">Pilih tarikh</Button>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}

function Services({ onPick }) {
  return (
    <section id="servis" className="mx-auto max-w-6xl px-5 py-20">
      <div className="mb-10 max-w-2xl">
        <p className="text-sm font-bold uppercase tracking-[.14em] text-primary">Servis & harga</p>
        <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-navy md:text-4xl">Pilih ikut keadaan rumah anda</h2>
        <p className="mt-3 text-muted-foreground">Harga untuk rumah saiz biasa. Rumah besar atau perlu kerja tambahan, kami beri sebut harga dulu sebelum mula.</p>
      </div>
      <div className="grid gap-6 md:grid-cols-3">
        {SERVICES.map((s) => (
          <Card key={s.id} className={cn('overflow-hidden', s.popular && 'ring-2 ring-primary')}>
            <div className="relative h-44">
              <img src={IMG(PH[s.id], 700)} alt={s.name} className="h-full w-full object-cover" loading="lazy" />
              {s.popular && <Badge className="absolute left-3 top-3 bg-sun text-navy">Paling popular</Badge>}
            </div>
            <CardContent>
              <h3 className="text-xl font-bold text-navy">{s.name}</h3>
              <p className="mt-1.5 min-h-[60px] text-sm text-muted-foreground">{s.desc}</p>
              <div className="mt-4 flex items-end justify-between">
                <p className="text-3xl font-extrabold text-navy">{rm(s.price)}</p>
                <p className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground"><Clock className="size-3.5" />{s.hours} jam · <Users className="size-3.5" />{s.team}</p>
              </div>
              <Separator className="my-5" />
              <ul className="space-y-2 text-sm">{s.includes.map((i) => <li key={i} className="flex gap-2"><Check className="mt-0.5 size-4 shrink-0 text-primary" />{i}</li>)}</ul>
              <Button variant={s.popular ? 'default' : 'outline'} className="mt-6 w-full" onClick={() => onPick(s.id)}>Tempah {s.name}</Button>
            </CardContent>
          </Card>
        ))}
      </div>
      <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 rounded-xl border bg-muted/60 px-5 py-4 text-sm">
        <span className="font-bold text-navy">Tambahan:</span>
        {ADDONS.map((a) => <span key={a.id} className="text-muted-foreground">{a.name} <b className="text-foreground">+{rm(a.price)}</b></span>)}
      </div>
    </section>
  )
}

function HowItWorks() {
  const steps = [
    [CalendarCheck, 'Pilih servis & slot', 'Kalendar tunjuk slot yang masih kosong. Tak perlu tunggu reply untuk tanya tarikh.'],
    [CreditCard, `Bayar deposit ${BIZ.depositPct}%`, 'Scan QR DuitNow dan upload resit terus dalam borang.'],
    [BadgeCheck, 'Kami sahkan', 'Anda dapat mesej WhatsApp pengesahan dan peringatan sehari sebelum.'],
    [Sparkles, 'Team datang, rumah bersih', 'Baki dibayar selepas kerja siap dan anda puas hati.'],
  ]
  return (
    <section id="cara" className="border-y bg-secondary/50">
      <div className="mx-auto max-w-6xl px-5 py-20">
        <p className="text-sm font-bold uppercase tracking-[.14em] text-primary">Cara tempah</p>
        <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-navy md:text-4xl">Empat langkah, selesai</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-4">
          {steps.map(([I, t, d], i) => (
            <div key={t}>
              <div className="flex items-center gap-3"><span className="grid size-11 place-items-center rounded-lg bg-white text-primary shadow-sm ring-1 ring-border"><I className="size-5" /></span><span className="text-sm font-bold text-muted-foreground">0{i + 1}</span></div>
              <h3 className="mt-4 font-bold text-navy">{t}</h3>
              <p className="mt-1.5 text-sm text-muted-foreground">{d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Shrink a photo to max 1200px JPEG so it fits in browser storage (a phone photo is often 3-5MB).
const shrink = (f) => new Promise((ok, no) => {
  const img = new Image()
  img.onload = () => {
    const k = Math.min(1, 1200 / Math.max(img.width, img.height)); const c = document.createElement('canvas')
    c.width = Math.round(img.width * k); c.height = Math.round(img.height * k); c.getContext('2d').drawImage(img, 0, 0, c.width, c.height)
    URL.revokeObjectURL(img.src); ok(c.toDataURL('image/jpeg', 0.7))
  }
  img.onerror = no; img.src = URL.createObjectURL(f)
})

function Booking({ form, setForm }) {
  useDB()
  const [done, setDone] = useState(null)
  const s = svc(form.service)
  const total = totalOf(form.service, form.addons)
  const deposit = Math.round(total * BIZ.depositPct / 100)
  const up = (p) => setForm((f) => ({ ...f, ...p }))
  const dates = useMemo(() => Array.from({ length: 14 }, (_, i) => addDays(i + 1)).filter((d) => new Date(d + 'T00:00').getDay() !== 0), [])

  const submit = (e) => {
    e.preventDefault()
    const ph = form.phone.replace(/\D/g, '')
    if (!form.slot) return toast('Pilih masa dulu')
    if (!form.name.trim() || !form.address.trim()) return toast('Isi nama dan alamat')
    if (!/^(60|0)1\d{7,9}$/.test(ph)) return toast('No. telefon tak sah')
    if (!form.receipt) return toast('Upload resit deposit dulu')
    if (db.left(form.date, form.slot, form.service) <= 0) return toast('Slot ni dah penuh untuk servis ni, pilih masa lain')
    const id = db.add({ date: form.date, slot: form.slot, service: form.service, addons: form.addons, total, deposit, name: form.name.trim(),
      phone: ph.startsWith('0') ? '6' + ph : ph, address: form.address.trim(), housetype: form.housetype, notes: form.notes.trim(), receipt: form.receipt })
    if (!id) return toast('Storan browser penuh. Tekan "Reset data" kat bar atas dan cuba lagi.')
    setDone({ id, date: form.date, slot: form.slot, total, deposit, name: form.name.trim(), service: s.name })
    setForm({ service: 'basic', addons: [], date: firstOpen(), slot: '', name: '', phone: '', address: '', housetype: 'Apartment', notes: '', receipt: null })
  }
  const file = async (e) => {
    const f = e.target.files?.[0]; e.target.value = ''; if (!f) return
    if (f.type.startsWith('image/')) {
      try { up({ receipt: await shrink(f), receiptName: f.name }) } catch { toast('Gambar tak dapat dibaca, cuba gambar lain') }
      return
    }
    if (f.size > 1e6) return toast('PDF besar sangat, max 1MB. Atau upload screenshot resit.')
    const r = new FileReader(); r.onload = () => up({ receipt: r.result, receiptName: f.name }); r.readAsDataURL(f)
  }

  if (done) return (
    <section id="tempah" className="mx-auto max-w-2xl px-5 py-20">
      <Card><CardContent className="p-8 text-center">
        <CheckCircle2 className="mx-auto size-14 text-emerald-600" />
        <h2 className="mt-4 text-2xl font-extrabold text-navy">Tempahan diterima</h2>
        <p className="mt-2 text-muted-foreground">Terima kasih {done.name}. Kami semak resit dan sahkan melalui WhatsApp.</p>
        <div className="mx-auto mt-6 grid max-w-sm grid-cols-2 gap-y-2 rounded-lg bg-muted p-4 text-left text-sm">
          <span className="text-muted-foreground">No. tempahan</span><b>{done.id}</b>
          <span className="text-muted-foreground">Servis</span><b>{done.service}</b>
          <span className="text-muted-foreground">Tarikh</span><b>{fmtD(done.date)}, {slotLabel(done.slot)}</b>
          <span className="text-muted-foreground">Deposit</span><b>{rm(done.deposit)}</b>
          <span className="text-muted-foreground">Baki</span><b>{rm(done.total - done.deposit)}</b>
        </div>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Button variant="whatsapp" href={waLink(BIZ.wa, `Salam, saya dah buat tempahan ${done.id} untuk ${fmtD(done.date)} ${slotLabel(done.slot)}. Resit dah upload.`)} target="_blank" rel="noopener"><MessageCircle />WhatsApp kami</Button>
          <Button variant="outline" onClick={() => setDone(null)}>Tempahan lain</Button>
        </div>
        <p className="mt-6 text-xs text-muted-foreground">Demo: tukar ke paparan Owner kat bar atas untuk tengok tempahan ni masuk.</p>
      </CardContent></Card>
    </section>
  )

  return (
    <section id="tempah" className="mx-auto max-w-6xl px-5 py-20">
      <div className="grid gap-10 lg:grid-cols-[1fr_380px]">
        <form onSubmit={submit} className="min-w-0">
          <p className="text-sm font-bold uppercase tracking-[.14em] text-primary">Tempah slot</p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-navy md:text-4xl">Pilih tarikh yang anda nak</h2>

          <Card className="mt-8"><CardContent className="space-y-6">
            <div className="space-y-2.5">
              <Label>1. Servis</Label>
              <div className="grid gap-2 sm:grid-cols-3">
                {SERVICES.map((x) => (
                  <button type="button" key={x.id} aria-pressed={form.service === x.id} onClick={() => up({ service: x.id })} className={cn('rounded-lg border p-3 text-left transition', form.service === x.id ? 'border-primary bg-accent ring-1 ring-primary' : 'hover:bg-muted')}>
                    <span className="block text-sm font-bold">{x.name}</span><span className="text-xs text-muted-foreground">{rm(x.price)} · {x.hours} jam</span>
                  </button>
                ))}
              </div>
              <div className="flex flex-wrap gap-2 pt-1">
                {ADDONS.map((a) => { const on = form.addons.includes(a.id); return (
                  <button type="button" key={a.id} onClick={() => up({ addons: on ? form.addons.filter((x) => x !== a.id) : [...form.addons, a.id] })} className={cn('inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition', on ? 'border-primary bg-primary text-white' : 'bg-white hover:bg-muted')}>
                    {on && <Check className="size-3" />}{a.name} +{rm(a.price)}
                  </button>) })}
              </div>
            </div>

            <Separator />
            <div className="space-y-2.5">
              <Label>2. Tarikh</Label>
              <div className="flex gap-2 overflow-x-auto pb-1">
                {dates.map((d) => {
                  const full = SLOTS.every((sl) => db.left(d, sl, form.service) <= 0)
                  return (
                    <button type="button" key={d} disabled={full} aria-pressed={form.date === d} onClick={() => up({ date: d, slot: '' })} className={cn('flex w-16 shrink-0 flex-col items-center rounded-lg border py-2 transition disabled:opacity-40', form.date === d ? 'border-primary bg-primary text-white' : 'bg-white hover:bg-muted')}>
                      <span className="text-[11px] font-semibold uppercase opacity-80">{fmtD(d, { weekday: 'short' })}</span>
                      <span className="text-lg font-extrabold">{new Date(d + 'T00:00').getDate()}</span>
                      <span className="text-[10px] opacity-80">{full ? 'Penuh' : fmtD(d, { month: 'short' })}</span>
                    </button>
                  )
                })}
              </div>
              <Label className="pt-2">Masa</Label>
              <div className="grid grid-cols-2 gap-2 sm:max-w-sm">
                {SLOTS.map((sl) => {
                  const left = db.left(form.date, sl, form.service)
                  return (
                    <button type="button" key={sl} disabled={left <= 0} aria-pressed={form.slot === sl} onClick={() => up({ slot: sl })} className={cn('rounded-lg border px-3 py-2.5 text-left transition disabled:opacity-40', form.slot === sl ? 'border-primary bg-accent ring-1 ring-primary' : 'bg-white hover:bg-muted')}>
                      <span className="block font-bold">{slotLabel(sl)}</span>
                      <span className="text-xs text-muted-foreground">{left <= 0 ? 'Penuh' : `${left} slot tinggal`}</span>
                    </button>
                  )
                })}
              </div>
            </div>

            <Separator />
            <div className="space-y-4">
              <Label>3. Maklumat anda</Label>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5"><Label htmlFor="f-nama" className="text-xs text-muted-foreground">Nama</Label><Input id="f-nama" value={form.name} onChange={(e) => up({ name: e.target.value })} placeholder="Puan Aina" /></div>
                <div className="space-y-1.5"><Label htmlFor="f-no" className="text-xs text-muted-foreground">No. WhatsApp</Label><Input id="f-no" value={form.phone} onChange={(e) => up({ phone: e.target.value })} inputMode="tel" placeholder="012-345 6789" /></div>
              </div>
              <div className="space-y-1.5"><Label htmlFor="f-alamat" className="text-xs text-muted-foreground">Alamat penuh</Label><Textarea id="f-alamat" rows={2} value={form.address} onChange={(e) => up({ address: e.target.value })} placeholder="No. unit, blok, nama jalan, taman" /></div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5"><Label htmlFor="f-jenis" className="text-xs text-muted-foreground">Jenis rumah</Label>
                  <NativeSelect id="f-jenis" value={form.housetype} onChange={(e) => up({ housetype: e.target.value })}>{['Apartment', 'Teres 1 tingkat', 'Teres 2 tingkat', 'Semi-D / Banglo'].map((h) => <option key={h}>{h}</option>)}</NativeSelect></div>
                <div className="space-y-1.5"><Label htmlFor="f-nota" className="text-xs text-muted-foreground">Nota (pilihan)</Label><Input id="f-nota" value={form.notes} onChange={(e) => up({ notes: e.target.value })} placeholder="Ada kucing, parking visitor..." /></div>
              </div>
            </div>

            <Separator />
            <div className="space-y-3">
              <Label>4. Deposit {BIZ.depositPct}%: {rm(deposit)}</Label>
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                <div className="grid size-32 shrink-0 place-items-center rounded-lg border-2 border-dashed bg-muted/50 p-3 text-center text-[11px] text-muted-foreground">QR DuitNow<br />diletak di sini</div>
                <div className="flex-1 space-y-2">
                  <label className={cn('flex cursor-pointer items-center gap-3 rounded-lg border border-dashed p-4 transition hover:bg-muted', form.receipt && 'border-emerald-300 bg-emerald-50')}>
                    {form.receipt ? <CheckCircle2 className="size-5 text-emerald-600" /> : <Upload className="size-5 text-muted-foreground" />}
                    <span className="text-sm"><b>{form.receipt ? 'Resit dilampirkan' : 'Upload resit deposit'}</b><br /><span className="text-xs text-muted-foreground">{form.receiptName || 'Gambar atau PDF, max 3MB'}</span></span>
                    <input type="file" accept="image/*,.pdf" className="hidden" onChange={file} />
                  </label>
                  <button type="button" className="text-xs font-semibold text-primary hover:underline" onClick={() => up({ receipt: receiptSvg('DEMO', rm(deposit)), receiptName: 'resit-contoh.png' })}>Demo: guna resit contoh</button>
                </div>
              </div>
            </div>
          </CardContent></Card>
        </form>

        <aside className="lg:sticky lg:top-32 lg:self-start">
          <Card>
            <CardContent className="space-y-4">
              <p className="text-sm font-bold text-navy">Ringkasan tempahan</p>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between"><span>{s.name}</span><span className="font-semibold">{rm(s.price)}</span></div>
                {form.addons.map((a) => <div key={a} className="flex justify-between text-muted-foreground"><span>{addon(a).name}</span><span>{rm(addon(a).price)}</span></div>)}
              </div>
              <Separator />
              <div className="space-y-1 text-sm text-muted-foreground">
                <p className="flex items-center gap-2"><CalendarCheck className="size-4" />{fmtD(form.date, { weekday: 'long', day: 'numeric', month: 'long' })}</p>
                <p className="flex items-center gap-2"><Clock className="size-4" />{form.slot ? slotLabel(form.slot) : 'Pilih masa'}</p>
              </div>
              <Separator />
              <div className="flex justify-between text-lg font-extrabold text-navy"><span>Jumlah</span><span>{rm(total)}</span></div>
              <div className="flex justify-between rounded-lg bg-accent px-3 py-2 text-sm font-semibold text-accent-foreground"><span>Deposit sekarang</span><span>{rm(deposit)}</span></div>
              <Button size="lg" className="w-full" onClick={submit}>Hantar tempahan</Button>
              <p className="text-center text-xs text-muted-foreground">Baki {rm(total - deposit)} dibayar selepas kerja siap.</p>
            </CardContent>
          </Card>
        </aside>
      </div>
      <div className="sticky bottom-0 z-20 -mx-5 mt-6 flex items-center gap-3 border-t bg-white/95 px-5 py-3 backdrop-blur lg:hidden">
        <div className="mr-auto leading-tight"><p className="text-lg font-extrabold text-navy">{rm(total)}</p><p className="text-xs text-muted-foreground">Deposit {rm(deposit)}{form.slot ? ` · ${fmtD(form.date)} ${slotLabel(form.slot)}` : ''}</p></div>
        <Button onClick={submit}>Hantar tempahan</Button>
      </div>
    </section>
  )
}

function Area() {
  return (
    <section id="kawasan" className="bg-navy text-white">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 md:grid-cols-2">
        <div>
          <p className="text-sm font-bold uppercase tracking-[.14em] text-sun">Kawasan servis</p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight">Kami cover Puncak Alam dan sekitar</h2>
          <p className="mt-3 text-white/75">Luar kawasan ni? WhatsApp kami dulu, mungkin boleh dengan caj perjalanan.</p>
        </div>
        <div className="flex flex-wrap gap-2">{BIZ.areas.map((a) => <span key={a} className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-2 text-sm"><MapPin className="size-3.5 text-sun" />{a}</span>)}</div>
      </div>
    </section>
  )
}

function Faq() {
  const q = [
    ['Perlu sediakan barang cleaning ke?', 'Tak perlu. Team kami bawa peralatan dan bahan cleaning sendiri.'],
    ['Kena ada orang kat rumah?', 'Elok ada orang masa team sampai dan masa kerja siap untuk semakan. Kalau tak dapat, bincang dengan kami dalam WhatsApp.'],
    ['Boleh tukar tarikh?', 'Boleh, maklumkan sekurang-kurangnya 24 jam sebelum slot. Deposit dipindahkan ke tarikh baru.'],
    ['Bayaran baki macam mana?', 'Baki dibayar selepas kerja siap, melalui DuitNow atau tunai.'],
  ]
  return (
    <section id="faq" className="mx-auto max-w-3xl px-5 py-20">
      <h2 className="text-center text-3xl font-extrabold tracking-tight text-navy">Soalan lazim</h2>
      <div className="mt-8 divide-y rounded-xl border bg-white">
        {q.map(([t, a]) => <details key={t} className="group p-5"><summary className="flex cursor-pointer list-none items-center justify-between font-semibold">{t}<span className="text-primary transition group-open:rotate-45 text-xl leading-none">+</span></summary><p className="mt-3 text-sm text-muted-foreground">{a}</p></details>)}
      </div>
      <p className="mt-6 text-center text-xs text-muted-foreground">Polisi di atas ialah contoh untuk demo. Akan diganti dengan polisi sebenar.</p>
    </section>
  )
}

function Footer() {
  return (
    <footer className="border-t bg-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 md:flex-row md:items-center md:justify-between">
        <div><Logo /><p className="mt-3 text-sm text-muted-foreground">{BIZ.tagline} · {BIZ.area}</p></div>
        <div className="space-y-1.5 text-sm text-muted-foreground">
          <p className="flex items-center gap-2"><Clock className="size-4" />{BIZ.hours}</p>
          <p className="flex items-center gap-2"><Phone className="size-4" /><a className="hover:text-foreground" href={waLink(BIZ.wa, 'Salam')} target="_blank" rel="noopener">WhatsApp kami</a></p>
        </div>
      </div>
      <div className="border-t py-4 text-center text-xs text-muted-foreground">© {new Date().getFullYear()} {BIZ.name}</div>
    </footer>
  )
}

export default function Customer() {
  const [form, setForm] = useState({ service: 'basic', addons: [], date: firstOpen(), slot: '', name: '', phone: '', address: '', housetype: 'Apartment', notes: '', receipt: null })
  const pick = (id) => { setForm((f) => ({ ...f, service: id })); document.getElementById('tempah')?.scrollIntoView({ behavior: 'smooth' }) }
  return (<><Header /><Hero /><Services onPick={pick} /><HowItWorks /><Booking form={form} setForm={setForm} /><Area /><Faq /><Footer />
    <a href={waLink(BIZ.wa, 'Salam, nak tanya pasal servis cleaning')} target="_blank" rel="noopener" aria-label="WhatsApp kami"
      className="fixed right-4 bottom-24 z-30 grid size-14 place-items-center rounded-full bg-[#25D366] text-white shadow-lg transition hover:scale-105 lg:bottom-6">
      <MessageCircle className="size-7" />
    </a></>)
}
