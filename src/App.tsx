import { useEffect, useMemo, useState } from 'react'
import type { FormEvent } from 'react'
import './App.css'

type LeadStatus = 'new' | 'confirmed' | 'completed'
type LeadSource = 'Website' | 'Instagram' | 'Google Ads' | 'TikTok' | 'Referral'
type View = 'booking' | 'dashboard'

type Lead = {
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

type StatusFilter = LeadStatus | 'all'

const STORAGE_KEY = 'studio-crm.leads'

const statusLabels: Record<LeadStatus, string> = {
  new: 'New lead',
  confirmed: 'Confirmed',
  completed: 'Completed',
}

const statusFilters: { value: StatusFilter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'new', label: 'New' },
  { value: 'confirmed', label: 'Confirmed' },
  { value: 'completed', label: 'Completed' },
]

const leadSources: LeadSource[] = [
  'Website',
  'Instagram',
  'Google Ads',
  'TikTok',
  'Referral',
]

const demoLeads: Lead[] = [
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

const servicePrices: Record<string, number> = {
  'Hair color refresh': 120,
  'Brow styling': 45,
  'Bridal makeup trial': 180,
  'Skin glow facial': 95,
  'Signature manicure': 55,
}

function normalizeLead(lead: Lead): Lead {
  return {
    ...lead,
    source: lead.source || 'Website',
  }
}

function createLead(formData: {
  clientName: string
  phone: string
  service: string
  appointmentDate: string
  budget: string
  source: LeadSource
  notes: string
}): Lead {
  return {
    id: crypto.randomUUID(),
    clientName: formData.clientName,
    phone: formData.phone,
    service: formData.service,
    appointmentDate: formData.appointmentDate,
    budget: Number(formData.budget) || servicePrices[formData.service] || 0,
    status: 'new',
    source: formData.source,
    notes: formData.notes,
  }
}

function loadLeads(): Lead[] {
  const savedLeads = localStorage.getItem(STORAGE_KEY)

  if (!savedLeads) {
    return demoLeads
  }

  try {
    return (JSON.parse(savedLeads) as Lead[]).map(normalizeLead)
  } catch {
    return demoLeads
  }
}

function formatDate(date: string) {
  return new Intl.DateTimeFormat('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(new Date(`${date}T00:00:00`))
}

function formatCurrency(value: number) {
  return new Intl.NumberFormat('en-DE', {
    currency: 'EUR',
    style: 'currency',
    maximumFractionDigits: 0,
  }).format(value)
}

function App() {
  const [activeView, setActiveView] = useState<View>('booking')
  const [leads, setLeads] = useState<Lead[]>(() => loadLeads())
  const [filter, setFilter] = useState<StatusFilter>('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [formData, setFormData] = useState({
    clientName: '',
    phone: '',
    service: 'Skin glow facial',
    appointmentDate: '',
    budget: '95',
    source: 'Website' as LeadSource,
    notes: '',
  })

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(leads))
  }, [leads])

  const visibleLeads = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()

    return leads
      .filter((lead) => filter === 'all' || lead.status === filter)
      .filter((lead) => {
        const searchableText = [
          lead.clientName,
          lead.phone,
          lead.service,
          lead.source,
          lead.notes,
        ]
          .join(' ')
          .toLowerCase()

        return searchableText.includes(query)
      })
      .sort((firstLead, secondLead) =>
        firstLead.appointmentDate.localeCompare(secondLead.appointmentDate),
      )
  }, [filter, leads, searchQuery])

  const pipelineValue = leads
    .filter((lead) => lead.status !== 'completed')
    .reduce((total, lead) => total + lead.budget, 0)

  const completedRevenue = leads
    .filter((lead) => lead.status === 'completed')
    .reduce((total, lead) => total + lead.budget, 0)

  const topSource = leadSources
    .map((source) => ({
      source,
      count: leads.filter((lead) => lead.source === source).length,
    }))
    .sort((firstSource, secondSource) => secondSource.count - firstSource.count)[0]

  function updateFormField(field: keyof typeof formData, value: string) {
    setFormData((currentFormData) => ({
      ...currentFormData,
      [field]: value,
      ...(field === 'service'
        ? { budget: String(servicePrices[value] || currentFormData.budget) }
        : {}),
    }))
  }

  function handleAddLead(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (
      !formData.clientName.trim() ||
      !formData.phone.trim() ||
      !formData.service.trim() ||
      !formData.appointmentDate
    ) {
      return
    }

    setLeads((currentLeads) => [
      createLead({
        ...formData,
        clientName: formData.clientName.trim(),
        phone: formData.phone.trim(),
        service: formData.service.trim(),
        notes: formData.notes.trim(),
      }),
      ...currentLeads,
    ])
    setFormData({
      clientName: '',
      phone: '',
      service: 'Skin glow facial',
      appointmentDate: '',
      budget: '95',
      source: 'Website',
      notes: '',
    })
    setActiveView('dashboard')
  }

  function updateLeadStatus(leadId: string, status: LeadStatus) {
    setLeads((currentLeads) =>
      currentLeads.map((lead) =>
        lead.id === leadId ? { ...lead, status } : lead,
      ),
    )
  }

  function deleteLead(leadId: string) {
    setLeads((currentLeads) =>
      currentLeads.filter((lead) => lead.id !== leadId),
    )
  }

  return (
    <main className="app-shell">
      <nav className="topbar" aria-label="Demo navigation">
        <div>
          <strong>Luna Studio</strong>
          <span>booking funnel + CRM</span>
        </div>
        <div className="view-switcher">
          <button
            className={activeView === 'booking' ? 'active' : ''}
            onClick={() => setActiveView('booking')}
            type="button"
          >
            Booking page
          </button>
          <button
            className={activeView === 'dashboard' ? 'active' : ''}
            onClick={() => setActiveView('dashboard')}
            type="button"
          >
            CRM dashboard
          </button>
        </div>
      </nav>

      {activeView === 'booking' ? (
        <section className="booking-view">
          <div className="booking-hero">
            <div>
              <p className="eyebrow">Berlin beauty studio</p>
              <h1>Book a glow-up without back-and-forth messages</h1>
              <p>
                Choose a service, leave your details and the studio team will
                confirm your appointment.
              </p>
              <div className="trust-row">
                <span>4.9 rating</span>
                <span>Same-day replies</span>
                <span>GDPR-ready form</span>
              </div>
            </div>
            <form className="booking-form" onSubmit={handleAddLead}>
              <p className="eyebrow">Request appointment</p>
              <h2>Tell us what you need</h2>
              <label>
                Name
                <input
                  value={formData.clientName}
                  onChange={(event) =>
                    updateFormField('clientName', event.target.value)
                  }
                  placeholder="Anna Weber"
                />
              </label>
              <label>
                Phone
                <input
                  value={formData.phone}
                  onChange={(event) =>
                    updateFormField('phone', event.target.value)
                  }
                  placeholder="+49 170 000 0000"
                />
              </label>
              <label>
                Service
                <select
                  value={formData.service}
                  onChange={(event) =>
                    updateFormField('service', event.target.value)
                  }
                >
                  {Object.keys(servicePrices).map((service) => (
                    <option key={service} value={service}>
                      {service}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Preferred date
                <input
                  type="date"
                  value={formData.appointmentDate}
                  onChange={(event) =>
                    updateFormField('appointmentDate', event.target.value)
                  }
                />
              </label>
              <label>
                Notes
                <input
                  value={formData.notes}
                  onChange={(event) =>
                    updateFormField('notes', event.target.value)
                  }
                  placeholder="Timing, preferences, questions"
                />
              </label>
              <button type="submit">Send booking request</button>
            </form>
          </div>

          <section className="case-study" aria-label="Project case study">
            <div className="case-study-intro">
              <p className="eyebrow">Case study</p>
              <h2>From social media messages to a clear booking pipeline</h2>
              <p>
                This demo is built for small service businesses that receive
                requests from Instagram, Google Ads, referrals and their website
                but need one place to track every client.
              </p>
            </div>

            <div className="case-grid">
              <article>
                <span>Problem</span>
                <h3>Leads get lost</h3>
                <p>
                  Client requests arrive in different chats, staff forgets
                  follow-ups and owners cannot see which channel brings revenue.
                </p>
              </article>
              <article>
                <span>Solution</span>
                <h3>Booking form + CRM</h3>
                <p>
                  A public request form sends every lead into a dashboard with
                  status, service value, appointment date and traffic source.
                </p>
              </article>
              <article>
                <span>Value</span>
                <h3>Faster replies</h3>
                <p>
                  The business can confirm bookings faster, measure pipeline
                  value and focus on the channels that bring paying clients.
                </p>
              </article>
            </div>

            <div className="offer-strip">
              <div>
                <h2>Custom version for a real studio</h2>
                <p>
                  Branding, services, pricing, booking fields, traffic sources,
                  Telegram notifications and database storage can be adapted for
                  a specific business.
                </p>
              </div>
              <button onClick={() => setActiveView('dashboard')} type="button">
                View CRM demo
              </button>
            </div>
          </section>
        </section>
      ) : (
        <section className="dashboard-view">
          <div className="dashboard-header">
            <div>
              <p className="eyebrow">Owner dashboard</p>
              <h1>Client booking CRM</h1>
              <p>
                Manage leads, track revenue and see which traffic source brings
                the most requests.
              </p>
            </div>
            <button onClick={() => setActiveView('booking')} type="button">
              Open booking page
            </button>
          </div>

          <section className="stats-grid" aria-label="Studio performance">
            <article>
              <span>Open pipeline</span>
              <strong>{formatCurrency(pipelineValue)}</strong>
            </article>
            <article>
              <span>Completed revenue</span>
              <strong>{formatCurrency(completedRevenue)}</strong>
            </article>
            <article>
              <span>Top source</span>
              <strong>{topSource.source}</strong>
            </article>
          </section>

          <section className="workspace" aria-label="Lead management workspace">
            <div className="toolbar">
              <label>
                Search
                <input
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                  placeholder="Name, phone, service, source or note"
                />
              </label>
              <div className="filters" aria-label="Lead status filters">
                {statusFilters.map((statusFilter) => (
                  <button
                    className={filter === statusFilter.value ? 'active' : ''}
                    key={statusFilter.value}
                    onClick={() => setFilter(statusFilter.value)}
                    type="button"
                  >
                    {statusFilter.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="lead-list">
              {visibleLeads.length === 0 ? (
                <p className="empty-state">No matching leads yet.</p>
              ) : (
                visibleLeads.map((lead) => (
                  <article className="lead-card" key={lead.id}>
                    <div>
                      <div className="lead-topline">
                        <span className={`status-pill ${lead.status}`}>
                          {statusLabels[lead.status]}
                        </span>
                        <span>{formatCurrency(lead.budget)}</span>
                      </div>
                      <h3>{lead.clientName}</h3>
                      <p>{lead.service}</p>
                      <p className="meta">
                        {lead.phone} / {formatDate(lead.appointmentDate)} /{' '}
                        {lead.source}
                      </p>
                      {lead.notes ? <p className="notes">{lead.notes}</p> : null}
                    </div>

                    <div className="lead-actions">
                      <select
                        aria-label="Lead status"
                        value={lead.status}
                        onChange={(event) =>
                          updateLeadStatus(
                            lead.id,
                            event.target.value as LeadStatus,
                          )
                        }
                      >
                        <option value="new">New lead</option>
                        <option value="confirmed">Confirmed</option>
                        <option value="completed">Completed</option>
                      </select>
                      <button type="button" onClick={() => deleteLead(lead.id)}>
                        Delete
                      </button>
                    </div>
                  </article>
                ))
              )}
            </div>
          </section>
        </section>
      )}
    </main>
  )
}

export default App
