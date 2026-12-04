# Lap Lap Cleaning

Booking website and admin panel demo for a home cleaning business in Puncak Alam.

Stack: Vite, React, Tailwind CSS v4, shadcn/ui components, lucide icons.

## Views (switch from the top bar)

- **Customer**: services and prices, date picker with live slot availability, add-ons, deposit receipt upload, booking confirmation with WhatsApp link.
- **Owner**: KPI cards, bookings table with filters, booking detail (receipt check, confirm, assign team, Google Calendar link, WhatsApp confirmation and reminder), monthly calendar, today's jobs, team list, .ics export.
- **Team cleaner**: own job list only, Maps, "on the way" WhatsApp, mark done.

Demo data lives in the browser (localStorage). Prices, deposit, slots and team names are sample values.

## Run

```
npm install
npm run dev
npm run build
```

Deploys as a static site on Vercel or Cloudflare Pages (build command `npm run build`, output `dist`).
