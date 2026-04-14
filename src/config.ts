export type LeadStatus = 'new' | 'confirmed' | 'completed'
export type LeadSource = 'Website' | 'Instagram' | 'Google Ads' | 'TikTok' | 'Referral'

export type Service = {
  name: string
  price: number
}

export type DemoLead = {
  id: string
  clientName: string
  phone: string
  service: string
  appointmentDate: string
  budget: number
  status: LeadStatus
  source: LeadSource
  notes: string
}

export const templateConfig = {
  productName: 'BookFlow CRM Template',
  businessName: 'Luna Studio',
  navigationLabel: 'booking funnel + CRM',
  locationLabel: 'Berlin beauty studio',
  heroTitle: 'Book a glow-up without back-and-forth messages',
  heroText:
    'Choose a service, leave your details and the studio team will confirm your appointment.',
  trustBadges: ['4.9 rating', 'Same-day replies', 'GDPR-ready form'],
  formEyebrow: 'Request appointment',
  formTitle: 'Tell us what you need',
  dashboardTitle: 'Client booking CRM',
  dashboardText:
    'Manage leads, track revenue and see which traffic source brings the most requests.',
  caseStudyTitle: 'From social media messages to a clear booking pipeline',
  caseStudyText:
    'This template is built for small service businesses that receive requests from Instagram, Google Ads, referrals and their website but need one place to track every client.',
  customOfferTitle: 'Custom version for a real business',
  customOfferText:
    'Branding, services, pricing, booking fields, traffic sources, Telegram notifications and database storage can be adapted for a specific business.',
}

export const leadSources: LeadSource[] = [
  'Website',
  'Instagram',
  'Google Ads',
  'TikTok',
  'Referral',
]

export const services: Service[] = [
  { name: 'Hair color refresh', price: 120 },
  { name: 'Brow styling', price: 45 },
  { name: 'Bridal makeup trial', price: 180 },
  { name: 'Skin glow facial', price: 95 },
  { name: 'Signature manicure', price: 55 },
]

export const demoLeads: DemoLead[] = [
  {
    id: 'demo-1',
    clientName: 'Sofia Keller',
    phone: '+49 151 2345 6781',
    service: 'Hair color refresh',
    appointmentDate: '2026-04-16',
    budget: 120,
    status: 'confirmed',
    source: 'Instagram',
    notes: 'Prefers morning appointments.',
  },
  {
    id: 'demo-2',
    clientName: 'Emma Novak',
    phone: '+420 777 555 123',
    service: 'Brow styling',
    appointmentDate: '2026-04-18',
    budget: 45,
    status: 'new',
    source: 'Google Ads',
    notes: 'Asked for first available slot.',
  },
  {
    id: 'demo-3',
    clientName: 'Marta Rossi',
    phone: '+39 347 123 4567',
    service: 'Bridal makeup trial',
    appointmentDate: '2026-04-21',
    budget: 180,
    status: 'completed',
    source: 'Referral',
    notes: 'Send follow-up offer for wedding day.',
  },
]
