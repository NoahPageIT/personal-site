import { useState } from 'react'
import './index.css'

const CONTACT_API = import.meta.env.VITE_CONTACT_API || 'http://localhost:3007/api/contact'

const SERVICES = [
  {
    icon: '🛡',
    title: 'LLM Security Audits',
    price: '$2,500 - $5,000',
    desc: 'Full OWASP LLM Top 10 audit of your AI product. Written report, debrief call, and fix recommendations. 5-day delivery.',
    tags: ['AI Security', 'OWASP', 'PDF Report'],
    color: 'teal',
    cta: 'Book Audit',
  },
  {
    icon: '⚡',
    title: 'AI Workflow Automation',
    desc: 'Custom AI workflows that save your team 10+ hours a week. Client onboarding, report generation, CRM updates, invoice flows. Fixed price, 5-7 day delivery.',
    price: '$2,500 - $7,500',
    tags: ['Automation', 'Next.js', 'Fixed Price'],
    color: 'green',
    cta: 'Book Build',
  },
  {
    icon: '🔬',
    title: 'Red-Team Consulting',
    desc: 'Ongoing security review for teams building with LLMs. Monthly retainer includes unlimited scans, architecture review, and direct Slack access.',
    price: '$2,000 / mo',
    tags: ['Retainer', 'Ongoing', 'Slack Access'],
    color: 'purple',
    cta: 'Let\'s Talk',
  },
]

const PROJECTS = [
  {
    name: 'Aegis',
    tagline: 'LLM Security Test Harness',
    desc: 'Automated red-teaming tool for AI products. Runs 200+ attack payloads against the OWASP LLM Top 10. Built for teams shipping AI in production.',
    tags: ['SaaS', 'Security', 'OWASP'],
    color: 'teal',
    link: 'https://aegis-site-livid.vercel.app',
    github: 'https://github.com/NoahPageIT/aegis',
    status: 'Beta - Join Waitlist',
    statusColor: 'teal',
  },
  {
    name: 'Argus SIEM',
    tagline: 'Windows SOC Monitoring + MITRE ATT&CK',
    desc: 'Open-source SIEM for detecting Windows-based attacks mapped to MITRE ATT&CK. Used for SOC analyst training and portfolio demonstrations.',
    tags: ['Open Source', 'SIEM', 'MITRE'],
    color: 'green',
    link: 'https://github.com/NoahPageIT/argus-siem',
    github: 'https://github.com/NoahPageIT/argus-siem',
    status: 'Open Source',
    statusColor: 'green',
  },
  {
    name: 'Invoice Gen',
    tagline: 'PDF Invoice Generator + Gmail Delivery',
    desc: 'Freelancer invoice tool built with Next.js. Generates a styled PDF and emails it to the client via Gmail in one click. Used in production.',
    tags: ['Next.js', 'PDF', 'Automation'],
    color: 'amber',
    link: 'https://invoice-gen-psi-mocha.vercel.app',
    github: 'https://github.com/NoahPageIT/invoice-gen',
    status: 'Live',
    statusColor: 'green',
  },
  {
    name: 'Splunk SOC Lab',
    tagline: 'Detection engineering + threat hunting lab',
    desc: 'Hands-on Splunk environment with pre-built detection rules, dashboards, and threat hunting playbooks. Covers common attack patterns.',
    tags: ['Splunk', 'Detection', 'SOC'],
    color: 'purple',
    link: 'https://github.com/NoahPageIT/splunk-soc-lab',
    github: 'https://github.com/NoahPageIT/splunk-soc-lab',
    status: 'Open Source',
    statusColor: 'green',
  },
  {
    name: 'Demo: AI Consulting Site',
    tagline: 'Client-ready AI consulting landing page',
    desc: 'Dark-themed React landing page I deploy for AI consulting clients. Services, pricing, FAQ accordion, and contact form. Deployed to Vercel in minutes.',
    tags: ['React', 'Vite', 'Client Delivery'],
    color: 'muted',
    link: 'https://demo-site-consulting.vercel.app',
    github: 'https://github.com/NoahPageIT/demo-site-consulting',
    status: 'Demo',
    statusColor: 'muted',
  },
  {
    name: 'Demo: Local Business Site',
    tagline: 'Premium local business site template',
    desc: 'Full local business website with sticky nav, hero, service cards, testimonials, and contact form. Designed to convert visitors to calls.',
    tags: ['React', 'Vite', 'Client Delivery'],
    color: 'muted',
    link: 'https://demo-site-plumber-ten.vercel.app',
    github: 'https://github.com/NoahPageIT/demo-site-plumber',
    status: 'Demo',
    statusColor: 'muted',
  },
]

const STACK = [
  'React', 'Next.js', 'Node.js', 'Python',
  'TypeScript', 'Tailwind CSS', 'Vite',
  'Splunk', 'Wireshark', 'OWASP', 'MITRE ATT&CK',
  'Vercel', 'GitHub', 'nodemailer', 'pdf-lib',
]

const CERTS = [
  { name: 'CompTIA Security+', status: 'Studying', color: 'amber' },
  { name: 'CySA+', status: 'Planned', color: 'muted' },
  { name: 'CCNA', status: 'Planned', color: 'muted' },
  { name: 'CASP+', status: 'Planned', color: 'muted' },
  { name: 'CISSP', status: 'Planned', color: 'muted' },
]

function ContactForm() {
  const [form, setForm] = useState({ email: '', message: '' })
  const [status, setStatus] = useState('idle')

  async function submit(e) {
    e.preventDefault()
    setStatus('loading')
    try {
      await fetch(CONTACT_API, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: 'Portfolio Contact',
          email: form.email,
          message: form.message || 'Interested in working together.',
          subject: `[PORTFOLIO] Inquiry from ${form.email}`,
        }),
      })
    } catch { /* fail silently */ }
    setStatus('success')
  }

  if (status === 'success') return (
    <div style={{ padding: '32px', textAlign: 'center', background: 'rgba(45,212,191,0.05)', border: '1px solid rgba(45,212,191,0.2)', borderRadius: 12 }}>
      <div style={{ fontSize: 36, marginBottom: 10 }}>✓</div>
      <div style={{ color: 'var(--teal)', fontWeight: 700, fontSize: 18, marginBottom: 6 }}>Message received</div>
      <div style={{ color: 'var(--text2)', fontSize: 14 }}>I&apos;ll reply to {form.email} within 24 hours.</div>
    </div>
  )

  return (
    <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <input type="email" placeholder="your@email.com" value={form.email}
        onChange={e => setForm(p => ({ ...p, email: e.target.value }))} required />
      <textarea
        placeholder="What are you working on? What do you need help with?"
        value={form.message}
        onChange={e => setForm(p => ({ ...p, message: e.target.value }))}
        rows={4}
        style={{
          background: 'rgba(255,255,255,0.04)', border: '1px solid var(--border2)',
          borderRadius: 8, padding: '12px 16px', color: 'var(--text)', fontSize: 15,
          outline: 'none', resize: 'vertical', fontFamily: 'inherit', width: '100%',
          transition: 'border-color 0.15s',
        }}
        onFocus={e => e.target.style.borderColor = 'rgba(45,212,191,0.5)'}
        onBlur={e => e.target.style.borderColor = 'var(--border2)'}
      />
      <button type="submit" className="btn btn-teal" disabled={status === 'loading'}
        style={{ alignSelf: 'flex-start' }}>
        {status === 'loading' ? 'Sending...' : 'Send Message'}
      </button>
    </form>
  )
}

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <div style={{ minHeight: '100vh' }}>

      {/* NAV */}
      <nav style={{
        position: 'sticky', top: 0, zIndex: 50,
        borderBottom: '1px solid var(--border)',
        background: 'rgba(8,12,11,0.92)',
        backdropFilter: 'blur(12px)',
      }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 24px', height: 60, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span className="live-dot" />
            <span style={{ fontWeight: 700, fontSize: 16, color: 'var(--text)', letterSpacing: '-0.2px' }}>Noah Page</span>
            <span style={{ color: 'var(--muted)', fontSize: 13 }}>/ AI Security</span>
          </div>
          <div style={{ display: 'flex', gap: 28, alignItems: 'center' }}>
            {[['#services', 'Services'], ['#work', 'Work'], ['#about', 'About']].map(([href, label]) => (
              <a key={href} href={href} className="nav-link" style={{ fontSize: 14 }}
                style={{ color: 'var(--text2)', textDecoration: 'none', fontSize: 14, transition: 'color 0.15s', fontWeight: 500 }}
                onMouseEnter={e => e.target.style.color = 'var(--teal)'}
                onMouseLeave={e => e.target.style.color = 'var(--text2)'}
              >{label}</a>
            ))}
            <a href="#contact" className="btn btn-teal" style={{ padding: '8px 18px', fontSize: 14 }}>
              Work With Me
            </a>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section style={{ maxWidth: 1100, margin: '0 auto', padding: '96px 24px 80px' }}>
        <div className="fade-in" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(45,212,191,0.07)', border: '1px solid rgba(45,212,191,0.2)', borderRadius: 99, padding: '5px 14px', marginBottom: 28 }}>
          <span className="live-dot" style={{ width: 6, height: 6 }} />
          <span style={{ fontFamily: 'var(--mono)', fontSize: 11, color: 'var(--teal)', letterSpacing: '0.1em' }}>AVAILABLE FOR NEW CLIENTS</span>
        </div>

        <h1 className="fade-in delay-1" style={{ fontSize: 'clamp(38px, 6vw, 72px)', fontWeight: 800, letterSpacing: '-2.5px', lineHeight: 1.05, color: '#eef5f2', marginBottom: 20, maxWidth: 780 }}>
          I help AI teams ship<br />
          <span style={{ color: 'var(--teal)' }}>securely and faster</span>
        </h1>

        <p className="fade-in delay-2" style={{ fontSize: 18, color: 'var(--text2)', maxWidth: 520, lineHeight: 1.75, marginBottom: 36 }}>
          I build AI security audits and custom automations for startups. Fixed prices, fast delivery, no fluff.
        </p>

        <div className="fade-in delay-3" style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 64 }}>
          <a href="#contact" className="btn btn-teal" style={{ fontSize: 16, padding: '14px 32px' }}>
            Book a Discovery Call
          </a>
          <a href="#services" className="btn btn-outline" style={{ fontSize: 16, padding: '14px 28px' }}>
            See What I Do
          </a>
        </div>

        {/* Stats row */}
        <div className="fade-in delay-4" style={{ display: 'flex', gap: 40, flexWrap: 'wrap', paddingTop: 36, borderTop: '1px solid var(--border)' }}>
          {[
            { num: '10+', label: 'Public repos', sub: 'security + automation' },
            { num: '$2.5k', label: 'Starting price', sub: 'security audit' },
            { num: '5 days', label: 'Delivery time', sub: 'fixed, not hourly' },
            { num: '2030', label: 'Building toward', sub: 'AI security consultancy' },
          ].map(s => (
            <div key={s.label}>
              <div style={{ fontSize: 26, fontWeight: 800, color: 'var(--teal)', letterSpacing: '-0.5px', fontFamily: 'var(--mono)' }}>{s.num}</div>
              <div style={{ fontSize: 13, color: 'var(--text)', fontWeight: 600, marginTop: 2 }}>{s.label}</div>
              <div style={{ fontSize: 12, color: 'var(--muted)' }}>{s.sub}</div>
            </div>
          ))}
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" style={{ borderTop: '1px solid var(--border)', background: 'var(--surface)', padding: '80px 24px' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <div style={{ marginBottom: 48 }}>
            <div className="section-eyebrow" style={{ marginBottom: 12 }}>What I Do</div>
            <h2 style={{ fontSize: 'clamp(26px, 4vw, 42px)', fontWeight: 800, color: '#eef5f2', letterSpacing: '-0.5px' }}>
              Services
            </h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20 }}>
            {SERVICES.map(s => (
              <div key={s.title} className="card" style={{ padding: '32px', display: 'flex', flexDirection: 'column', gap: 16 }}>
                <div style={{ fontSize: 36 }}>{s.icon}</div>
                <div>
                  <h3 style={{ fontSize: 20, fontWeight: 700, color: '#eef5f2', marginBottom: 6 }}>{s.title}</h3>
                  <div style={{ fontSize: 15, fontWeight: 700, color: `var(--${s.color === 'teal' ? 'teal' : s.color === 'green' ? 'green' : 'purple'})`, marginBottom: 10, fontFamily: 'var(--mono)' }}>
                    {s.price}
                  </div>
                  <p style={{ fontSize: 14, color: 'var(--text2)', lineHeight: 1.7 }}>{s.desc}</p>
                </div>
                <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                  {s.tags.map(t => <span key={t} className="tag tag-muted">{t}</span>)}
                </div>
                <a href="#contact" className="btn btn-ghost" style={{ marginTop: 'auto', justifyContent: 'center', textDecoration: 'none' }}>
                  {s.cta} →
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WORK */}
      <section id="work" style={{ padding: '80px 24px' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <div style={{ marginBottom: 48, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 16 }}>
            <div>
              <div className="section-eyebrow" style={{ marginBottom: 12 }}>Portfolio</div>
              <h2 style={{ fontSize: 'clamp(26px, 4vw, 42px)', fontWeight: 800, color: '#eef5f2', letterSpacing: '-0.5px' }}>
                What I&apos;ve Built
              </h2>
            </div>
            <a href="https://github.com/NoahPageIT" target="_blank" rel="noreferrer" className="btn btn-ghost" style={{ textDecoration: 'none' }}>
              View All on GitHub →
            </a>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 20 }}>
            {PROJECTS.map(p => (
              <div key={p.name} className="card" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: 14 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div>
                    <h3 style={{ fontSize: 17, fontWeight: 700, color: '#eef5f2', marginBottom: 3 }}>{p.name}</h3>
                    <p style={{ fontSize: 12, color: 'var(--text2)' }}>{p.tagline}</p>
                  </div>
                  <span className={`tag tag-${p.statusColor}`}>{p.status}</span>
                </div>
                <p style={{ fontSize: 14, color: 'var(--text2)', lineHeight: 1.65, flex: 1 }}>{p.desc}</p>
                <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap' }}>
                  {p.tags.map(t => <span key={t} className="tag tag-muted">{t}</span>)}
                </div>
                <div style={{ display: 'flex', gap: 8, paddingTop: 4 }}>
                  <a href={p.link} target="_blank" rel="noreferrer" className="btn btn-ghost" style={{ textDecoration: 'none', flex: 1, justifyContent: 'center', padding: '8px 12px', fontSize: 13 }}>
                    View ↗
                  </a>
                  <a href={p.github} target="_blank" rel="noreferrer" className="btn btn-ghost" style={{ textDecoration: 'none', flex: 1, justifyContent: 'center', padding: '8px 12px', fontSize: 13 }}>
                    GitHub
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" style={{ borderTop: '1px solid var(--border)', background: 'var(--surface)', padding: '80px 24px' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 48, alignItems: 'start' }}>
          <div>
            <div className="section-eyebrow" style={{ marginBottom: 16 }}>About</div>
            <h2 style={{ fontSize: 'clamp(24px, 3vw, 36px)', fontWeight: 800, color: '#eef5f2', letterSpacing: '-0.3px', marginBottom: 20 }}>
              Who I Am
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14, fontSize: 15, color: 'var(--text2)', lineHeight: 1.75 }}>
              <p>
                I&apos;m an independent AI security consultant and developer. I specialize in finding the vulnerabilities that traditional security tools miss - the ones in the AI layer.
              </p>
              <p>
                Most teams ship hardened backends with completely untested LLM surfaces. I fix that. My work covers the full OWASP LLM Top 10, from prompt injection to model theft.
              </p>
              <p>
                Alongside security work, I build AI automations that eliminate manual work for small teams. Fixed scope, fixed price, fast delivery.
              </p>
              <p>
                Building <a href="https://aegis-site-livid.vercel.app" target="_blank" rel="noreferrer" style={{ color: 'var(--teal)', textDecoration: 'none' }}>Aegis</a> - an automated LLM security testing platform - in parallel with client work.
              </p>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
            {/* Tech stack */}
            <div className="card" style={{ padding: '24px' }}>
              <div style={{ fontFamily: 'var(--mono)', fontSize: 11, fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: 14 }}>Stack</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7 }}>
                {STACK.map(t => <span key={t} className="tag tag-muted">{t}</span>)}
              </div>
            </div>

            {/* Certs */}
            <div className="card" style={{ padding: '24px' }}>
              <div style={{ fontFamily: 'var(--mono)', fontSize: 11, fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: 14 }}>Certifications (in progress)</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {CERTS.map((c, i) => (
                  <div key={c.name} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <span style={{ fontFamily: 'var(--mono)', fontSize: 11, color: 'var(--muted)', width: 20 }}>{String(i + 1).padStart(2, '0')}</span>
                      <span style={{ fontSize: 14, color: 'var(--text)' }}>{c.name}</span>
                    </div>
                    <span className={`tag tag-${c.color}`}>{c.status}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" style={{ padding: '80px 24px', textAlign: 'center' }}>
        <div style={{ maxWidth: 600, margin: '0 auto' }}>
          <div className="section-eyebrow" style={{ justifyContent: 'center', marginBottom: 16 }}>Get In Touch</div>
          <h2 style={{ fontSize: 'clamp(26px, 4vw, 44px)', fontWeight: 800, color: '#eef5f2', letterSpacing: '-0.5px', marginBottom: 14 }}>
            Let&apos;s work together
          </h2>
          <p style={{ fontSize: 16, color: 'var(--text2)', marginBottom: 40, lineHeight: 1.7 }}>
            Tell me what you&apos;re building. I&apos;ll get back to you within 24 hours.
          </p>
          <ContactForm />
          <div style={{ display: 'flex', gap: 16, justifyContent: 'center', marginTop: 28, flexWrap: 'wrap' }}>
            <a href="mailto:noahpage4@gmail.com" style={{ color: 'var(--text2)', textDecoration: 'none', fontSize: 14, transition: 'color 0.15s' }}
              onMouseEnter={e => e.target.style.color = 'var(--teal)'}
              onMouseLeave={e => e.target.style.color = 'var(--text2)'}
            >noahpage4@gmail.com</a>
            <span style={{ color: 'var(--muted)' }}>·</span>
            <a href="https://github.com/NoahPageIT" target="_blank" rel="noreferrer" style={{ color: 'var(--text2)', textDecoration: 'none', fontSize: 14, transition: 'color 0.15s' }}
              onMouseEnter={e => e.target.style.color = 'var(--teal)'}
              onMouseLeave={e => e.target.style.color = 'var(--text2)'}
            >github.com/NoahPageIT</a>
            <span style={{ color: 'var(--muted)' }}>·</span>
            <a href="https://noahpageit.github.io" target="_blank" rel="noreferrer" style={{ color: 'var(--text2)', textDecoration: 'none', fontSize: 14, transition: 'color 0.15s' }}
              onMouseEnter={e => e.target.style.color = 'var(--teal)'}
              onMouseLeave={e => e.target.style.color = 'var(--text2)'}
            >Link-in-Bio</a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ borderTop: '1px solid var(--border)', padding: '24px', background: 'var(--surface)' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span className="live-dot" style={{ width: 6, height: 6 }} />
            <span style={{ fontWeight: 700, color: 'var(--text)', fontSize: 14 }}>Noah Page</span>
            <span style={{ color: 'var(--muted)', fontSize: 13 }}>AI Security + Automation</span>
          </div>
          <div style={{ display: 'flex', gap: 20 }}>
            {[
              ['https://aegis-site-livid.vercel.app', 'Aegis'],
              ['https://github.com/NoahPageIT', 'GitHub'],
              ['https://noahpageit.github.io', 'Links'],
            ].map(([href, label]) => (
              <a key={label} href={href} target="_blank" rel="noreferrer"
                style={{ color: 'var(--muted)', textDecoration: 'none', fontSize: 13, transition: 'color 0.15s' }}
                onMouseEnter={e => e.target.style.color = 'var(--teal)'}
                onMouseLeave={e => e.target.style.color = 'var(--muted)'}
              >{label}</a>
            ))}
          </div>
          <div style={{ fontSize: 12, color: 'var(--muted)' }}>© 2026 Noah Page</div>
        </div>
      </footer>
    </div>
  )
}
