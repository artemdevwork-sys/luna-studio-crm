# BookFlow CRM Template

A booking page and lead dashboard template for small service businesses.

This template can be customized for salons, barbers, tutors, repair shops, fitness trainers, wellness studios and other local service providers that need a simple way to collect booking requests and manage leads.

## Live Demo

[BookFlow CRM Template](https://artemdevwork-sys.github.io/luna-studio-crm/)

## What It Includes

- Client-facing booking page
- Lead capture form
- CRM dashboard for incoming requests
- Lead status tracking
- Appointment date tracking
- Service and budget tracking
- Traffic source tracking
- Pipeline and completed revenue stats
- Search and filters
- Portfolio case study section
- Responsive design
- Browser storage with `localStorage`

## Tech Stack

- React
- TypeScript
- Vite
- CSS
- GitHub Pages

## Customize The Template

Most business-specific content lives in:

```text
src/config.ts
```

Change this file to adapt the template for a new client or niche.

### Business Content

Edit `templateConfig`:

```ts
export const templateConfig = {
  productName: 'BookFlow CRM Template',
  businessName: 'Luna Studio',
  navigationLabel: 'booking funnel + CRM',
  locationLabel: 'Berlin beauty studio',
  heroTitle: 'Book a glow-up without back-and-forth messages',
  heroText: 'Choose a service, leave your details...',
}
```

### Services And Prices

Edit `services`:

```ts
export const services = [
  { name: 'Hair color refresh', price: 120 },
  { name: 'Brow styling', price: 45 },
]
```

### Traffic Sources

Edit `leadSources`:

```ts
export const leadSources = [
  'Website',
  'Instagram',
  'Google Ads',
  'TikTok',
  'Referral',
]
```

### Demo Data

Edit `demoLeads` to make the dashboard match a client niche.

## Run Locally

```bash
npm.cmd install
npm.cmd run dev
```

## Build

```bash
npm.cmd run build
```

## Freelance Use

This template can be used as a starting point for client projects:

- Change brand name, colors and text
- Replace services and prices
- Add the client's real booking fields
- Connect Telegram or email notifications
- Replace `localStorage` with Supabase or another database
- Add authentication for the business owner

## Product Positioning

Possible product title:

```text
BookFlow CRM Template - Booking Page + Lead Dashboard
```

Possible short description:

```text
A customizable React template for small service businesses that need a booking page and simple CRM dashboard.
```

## Next Improvements

- Client edit mode
- Export to CSV
- Telegram notification for new leads
- UTM tracking from ad campaigns
- Supabase database
- Admin login and protected dashboard
- More niche presets: repair shop, tutor, fitness coach, clinic
