// Demo data store (localStorage). Production replaces this with Supabase.
import { useSyncExternalStore } from 'react'

export const BIZ = {
  name: 'Lap Lap Cleaning',
  tagline: 'Servis cleaning rumah',
  area: 'Puncak Alam & kawasan sekitar',
  areas: ['Bandar Puncak Alam', 'Alam Perdana', 'Sentrovue', 'Melodi Perdana', 'Hillpark', 'Eco Grandeur', 'Alam Jaya', 'Saujana Utama'],
  wa: '60123456789',
  hours: 'Isnin hingga Sabtu, 9 pagi hingga 6 petang',
  depositPct: 30,
  slotCapacity: 2,
}

export const SERVICES = [
  { id: 'basic', name: 'Basic Cleaning', desc: 'Sapu, mop, lap habuk, bilik air dan dapur. Sesuai untuk cleaning bulanan.', price: 12000, hours: 3, team: 2,
    includes: ['Sapu dan mop semua lantai', 'Lap habuk perabot dan suis', 'Cuci bilik air dan sinki', 'Lap kabinet dapur luar', 'Buang sampah'] },
  { id: 'deep', name: 'Deep Cleaning', desc: 'Cleaning menyeluruh sampai ke sudut. Untuk rumah yang dah lama tak dibersihkan betul.', price: 28000, hours: 5, team: 2, popular: true,
    includes: ['Semua dalam Basic', 'Gosok jubin dan grout bilik air', 'Cuci tingkap dan grill', 'Lap dalam kabinet dapur', 'Bawah katil dan sofa'] },
  { id: 'move', name: 'Move-in / Move-out', desc: 'Rumah kosong sebelum masuk atau lepas pindah. Senang dapat balik deposit.', price: 35000, hours: 6, team: 3,
    includes: ['Semua dalam Deep', 'Cuci dalam almari dan laci', 'Kipas dan lampu', 'Pintu dan bingkai', 'Balkoni dan porch'] },
]
export const ADDONS = [
  { id: 'iron', name: 'Gosok baju (1 jam)', price: 3000 },
  { id: 'fridge', name: 'Cuci peti sejuk', price: 4000 },
  { id: 'oven', name: 'Cuci oven', price: 3500 },
]
export const SLOTS = ['09:00', '14:00']
export const slotLabel = (s) => (s === '09:00' ? '9:00 pagi' : '2:00 petang')
export const STATUS = { pending: 'Tunggu semakan', confirmed: 'Confirmed', done: 'Selesai', cancelled: 'Batal' }

export const svc = (id) => SERVICES.find((s) => s.id === id)
export const addon = (id) => ADDONS.find((a) => a.id === id)
export const rm = (c) => 'RM' + (c / 100).toLocaleString('en-MY', { maximumFractionDigits: 2 })
const pad = (n) => String(n).padStart(2, '0')
export const iso = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
export const addDays = (n) => { const d = new Date(); d.setDate(d.getDate() + n); return iso(d) }
export const fmtD = (s, o = { weekday: 'short', day: 'numeric', month: 'short' }) => new Date(s + 'T00:00').toLocaleDateString('ms-MY', o)
export const today = () => iso(new Date())
export const firstOpen = (from = 2) => { for (let i = from; i < from + 7; i++) { const d = addDays(i); if (new Date(d + 'T00:00').getDay() !== 0) return d } }
export const totalOf = (service, addons) => svc(service).price + addons.reduce((a, x) => a + addon(x).price, 0)
export const waLink = (phone, text) => `https://wa.me/${phone}?text=${encodeURIComponent(text)}`
export const mapsLink = (addr) => `https://maps.google.com/?q=${encodeURIComponent(addr + ', Puncak Alam, Selangor')}`
export function gcalLink(b, maidName) {
  const sv = svc(b.service)
  const s = new Date(`${b.date}T${b.slot}:00`); const e = new Date(s.getTime() + sv.hours * 3600e3)
  const f = (d) => `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}T${pad(d.getHours())}${pad(d.getMinutes())}00`
  return 'https://calendar.google.com/calendar/render?action=TEMPLATE' +
    `&text=${encodeURIComponent(`${sv.name} · ${b.name}`)}&dates=${f(s)}/${f(e)}&ctz=Asia/Kuala_Lumpur` +
    `&location=${encodeURIComponent(b.address)}&details=${encodeURIComponent(`${b.id}\nTel: +${b.phone}\nTeam: ${maidName}\n${b.notes || ''}`)}`
}

export function receiptSvg(ref, amount) {
  return 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='300' height='420'><rect width='300' height='420' fill='#fff'/><rect width='300' height='64' fill='#ed1c24'/><text x='150' y='40' font-family='Arial' font-size='19' font-weight='bold' fill='#fff' text-anchor='middle'>DuitNow Transfer</text><circle cx='150' cy='120' r='24' fill='#e6f6ec'/><path d='M139 120l8 8 15-16' stroke='#16a34a' stroke-width='4' fill='none'/><text x='150' y='175' font-family='Arial' font-size='14' fill='#555' text-anchor='middle'>Transfer Successful</text><text x='150' y='225' font-family='Arial' font-size='34' font-weight='bold' text-anchor='middle'>${amount}</text><text x='150' y='275' font-family='Arial' font-size='13' fill='#555' text-anchor='middle'>Ref: ${ref}</text><text x='150' y='300' font-family='Arial' font-size='13' fill='#555' text-anchor='middle'>To: LAP LAP CLEANING</text><text x='150' y='395' font-family='Arial' font-size='11' fill='#aaa' text-anchor='middle'>Contoh resit (demo)</text></svg>`)
}

const KEY = 'laplap-v2'
function seed() {
  const maids = [
    { id: 'm1', name: 'Team A · Kak Ros', phone: '60111111111' },
    { id: 'm2', name: 'Team B · Kak Yati', phone: '60122222222' },
    { id: 'm3', name: 'Team C · Nurul', phone: '60133333333' },
  ]
  const bookings = []; let n = 1000
  const mk = (day, slot, s, name, address, status, maid, addons = [], notes = '') => {
    n++; const total = totalOf(s, addons); const deposit = Math.round(total * BIZ.depositPct / 100)
    bookings.push({ id: 'LL' + n, created: addDays(day - 3), date: addDays(day), slot, service: s, addons, total, deposit, name,
      phone: '6019' + String(1000000 + n).slice(-7), address, housetype: ['Apartment', 'Teres 1 tingkat', 'Teres 2 tingkat'][n % 3], notes,
      status, maid, receipt: status === 'cancelled' ? null : receiptSvg('LL' + n, rm(deposit)) })
  }
  mk(-6, '09:00', 'deep', 'Puan Aina', 'Sentrovue Blok B, 7-3', 'done', 'm1', ['fridge'])
  mk(-4, '14:00', 'basic', 'Encik Faiz', 'Melodi Perdana Blok C, 12-5', 'done', 'm2')
  mk(-2, '09:00', 'basic', 'Puan Sarah', 'No 14, Jalan Laman 2, Bandar Puncak Alam', 'done', 'm1', ['iron'])
  mk(0, '09:00', 'deep', 'Puan Liyana', 'No 3, Jalan Simfoni 4, Alam Perdana', 'confirmed', 'm1', [], 'Ada kucing, tolong tutup pintu bilik')
  mk(0, '14:00', 'basic', 'Encik Hafiz', 'Sentrovue Blok A, 9-1', 'confirmed', 'm2')
  mk(1, '09:00', 'move', 'Puan Mira', 'No 22, Jalan Cherry 3, Hillpark', 'confirmed', 'm3')
  mk(2, '14:00', 'basic', 'Puan Dina', 'Melodi Perdana Blok A, 4-8', 'pending', null)
  mk(3, '09:00', 'deep', 'Encik Amir', 'No 8, Jalan PA 2/5, Bandar Puncak Alam', 'pending', null, ['oven'])
  mk(5, '09:00', 'basic', 'Puan Farah', 'The Palm, Hillpark', 'confirmed', 'm2')
  mk(8, '14:00', 'deep', 'Puan Hana', 'No 11, Jalan Grandeur 7, Eco Grandeur', 'pending', null, [], 'Parking visitor depan pagar')
  mk(-1, '14:00', 'basic', 'Encik Zul', 'Kenari Court, 2-2', 'cancelled', null)
  return { maids, bookings, seq: n }
}

let state = load()
function load() { try { return JSON.parse(localStorage.getItem(KEY)) || seed() } catch { return seed() } }
const subs = new Set()
function set(next) {
  try { localStorage.setItem(KEY, JSON.stringify(next)) } catch { return false }
  state = next; subs.forEach((f) => f()); return true
}
const hr = (slot) => +slot.slice(0, 2)
// A booking occupies every slot that starts before its job ends (e.g. a 6-hour job at 9am also blocks 2pm).
const occupies = (b, slot) => hr(b.slot) <= hr(slot) && hr(slot) < hr(b.slot) + svc(b.service).hours
export const useDB = () => useSyncExternalStore((f) => { subs.add(f); return () => subs.delete(f) }, () => state)
export const db = {
  get: () => state,
  reset() { localStorage.removeItem(KEY); set(seed()) },
  taken: (date, slot) => state.bookings.filter((b) => b.date === date && b.status !== 'cancelled' && occupies(b, slot)).length,
  // Slots left for a new job of this service starting at this slot: it needs room in every slot it runs into.
  left(date, slot, service) {
    const need = SLOTS.filter((s) => hr(slot) <= hr(s) && hr(s) < hr(slot) + svc(service).hours)
    return Math.min(...need.map((s) => BIZ.slotCapacity - db.taken(date, s)))
  },
  add(b) { const id = 'LL' + (state.seq + 1); return set({ ...state, seq: state.seq + 1, bookings: [...state.bookings, { ...b, id, created: today(), status: 'pending', maid: null }] }) ? id : null },
  update(id, patch) { set({ ...state, bookings: state.bookings.map((b) => (b.id === id ? { ...b, ...patch } : b)) }) },
  maidName: (id) => state.maids.find((m) => m.id === id)?.name || 'Belum assign',
}
