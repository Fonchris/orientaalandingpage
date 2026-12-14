import { ArrowRight, Check, CircleCheck, Mail, Phone, Search, Sparkles, UsersRound, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import GlobeFeatureSection from '@/components/ui/globe-feature-section'
import { Header } from '@/components/ui/header-3'
import { CinematicFooter } from '@/components/ui/motion-footer'
import TeamShowcase from '@/components/ui/team-showcase'
import { HeroDesignali } from '@/components/ui/hero-designali'
import soluxDarkLogo from '@/assets/logo_1.png'
import soluxLightLogo from '@/assets/logo_a.png'
import './App.css'

function WaitlistDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')
  const [error, setError] = useState('')

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => { if (event.key === 'Escape') onClose() }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [open, onClose])

  useEffect(() => {
    if (!open) { setPhone(''); setEmail(''); setStatus('idle'); setError('') }
  }, [open])

  if (!open) return null

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setStatus('submitting')
    setError('')
    try {
      const response = await fetch('/api/waitlist', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ phone: phone.trim(), email: email.trim() }) })
      const result = await response.json() as { error?: string }
      if (!response.ok) throw new Error(result.error || 'Something went wrong. Please try again.')
      setStatus('success')
    } catch (submitError) {
      setStatus('error')
      setError(submitError instanceof Error ? submitError.message : 'Something went wrong. Please try again.')
    }
  }

  return <div className="waitlist-overlay" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}>
    <div className="waitlist-dialog" role="dialog" aria-modal="true" aria-labelledby="waitlist-title">
      <button type="button" className="waitlist-close" aria-label="Close waitlist form" onClick={onClose}><X size={18} /></button>
      {status === 'success' ? <div className="waitlist-success"><span className="waitlist-success-icon"><Check size={20} /></span><h2 id="waitlist-title">You&apos;re on the list.</h2><p>We&apos;ll be in touch when Orientaa is ready for your next chapter.</p><Button variant="teal" onClick={onClose}>Done</Button></div> : <>
        <p className="section-kicker">Early access</p>
        <h2 id="waitlist-title">Be first to find<br /><em>your fit.</em></h2>
        <p className="waitlist-description">Share your WhatsApp number, including your country code, and we&apos;ll let you know when Orientaa is ready for your next chapter.</p>
        <form className="waitlist-form" onSubmit={handleSubmit}>
          <label htmlFor="waitlist-phone">WhatsApp number (include country code)</label>
          <input id="waitlist-phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" placeholder="+237 6XX XXX XXX" value={phone} onChange={(event) => setPhone(event.target.value)} required />
          <label htmlFor="waitlist-email">Email address (optional)</label>
          <input id="waitlist-email" name="email" type="email" autoComplete="email" placeholder="you@example.com" value={email} onChange={(event) => setEmail(event.target.value)} />
          {status === 'error' && <p className="waitlist-error" role="alert">{error}</p>}
          <Button type="submit" variant="teal" disabled={status === 'submitting'}>{status === 'submitting' ? 'Joining...' : 'Join the waitlist'} {status !== 'submitting' && <ArrowRight size={17} />}</Button>
        </form>
      </>}
    </div>
  </div>
}

function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light')
  const [waitlistOpen, setWaitlistOpen] = useState(false)
  useEffect(() => { document.documentElement.dataset.theme = theme }, [theme])

  return <div id="top" className="app-shell">
    <Header theme={theme} onThemeToggle={() => setTheme(theme === 'light' ? 'dark' : 'light')} onWaitlistClick={() => setWaitlistOpen(true)} />
    <main>
      <HeroDesignali onWaitlistClick={() => setWaitlistOpen(true)} />
      <GlobeFeatureSection />
      <section id="partners" className="partners-section" aria-labelledby="partners-title">
        <div className="partners-heading">
          <p className="partners-eyebrow">Partnerships</p>
          <h2 id="partners-title">Works with your stack</h2>
          <p>Connect with the people and organisations already shaping your next step.</p>
        </div>
        <div className="partners-logo-row" aria-label="Orientaa partner logos">
          <a href="https://www.solux-elearning.com/" target="_blank" rel="noreferrer" className="partner-logo-tile" aria-label="Visit Solux e-learning">
            <img src={soluxLightLogo} alt="Solux" className="partner-logo partner-logo-light" />
            <img src={soluxDarkLogo} alt="Solux" className="partner-logo partner-logo-dark" />
          </a>
        </div>
        <a href="#contact-title" className="partners-action">View all partnerships <ArrowRight size={14} /></a>
      </section>
      <section className="mission-section" aria-labelledby="mission-title">
        <div className="mission-intro">
          <div className="mission-intro-copy"><p className="section-kicker">Why Orientaa exists</p><h2 id="mission-title">A clearer direction<br /><em>for every fresh mind.</em></h2></div>
          <p>We orient, guide, and nurture young people toward career paths and fields of study that fit who they are and who they want to become.</p>
        </div>
        <div className="mission-story">
          <p>Orientaa gives students the opportunity to learn, network, and gain insight from industry experts, equipping them with the knowledge and confidence to excel across different areas of life.</p>
          <div className="mission-objective"><span className="mission-objective-label">Our objective</span><strong>Reach 99.9% of Africa&apos;s youth with personalised recommendations.</strong><span>Building an ecosystem for growth, networking, and success.</span></div>
        </div>
        <div className="service-list" aria-label="Orientaa resources and services">
          {['Career guidance', 'Networking', 'Opportunities', 'Mentorship', 'Career development'].map((service, index) => <div className="service-item" key={service}><span>0{index + 1}</span><strong>{service}</strong><ArrowRight size={16} /></div>)}
        </div>
      </section>
      <section className="proof-strip"><p>Made for every kind of ambition</p><div className="proof-items"><span><UsersRound size={17} /> 12k+ students</span><span><CircleCheck size={17} /> 500+ universities</span><span><Sparkles size={17} /> Smarter decisions</span></div></section>
      <section id="how-it-works" className="section-block"><div className="section-heading"><div><p className="section-kicker">A clearer way forward</p><h2>Less scrolling.<br /><em>More certainty.</em></h2></div><p>Choosing where to study is a big decision. Orientaa makes it feel a little more like finding your direction.</p></div><div className="steps-grid"><article><span className="step-number">01</span><span className="step-icon"><Search size={20} /></span><h3>Tell us what matters</h3><p>Share your interests, goals, and the kind of life you want to build.</p></article><article><span className="step-number">02</span><span className="step-icon teal-icon"><Sparkles size={20} /></span><h3>Get your matches</h3><p>Our system connects the dots across thousands of programs and universities.</p></article><article><span className="step-number">03</span><span className="step-icon orange-icon"><Check size={20} /></span><h3>Move with confidence</h3><p>Compare your shortlist and take the next step with a plan that feels like yours.</p></article></div></section>
      <TeamShowcase />
      <section className="contact-section" aria-labelledby="contact-title"><div><p className="section-kicker">Partnerships & donations</p><h2 id="contact-title">Help us make opportunity<br /><em>easier to find.</em></h2><p>Interested in partnering with Orientaa or supporting the next generation of students? Reach out directly.</p></div><div className="contact-links"><a href="mailto:pemmenyif@gmail.com"><Mail size={17} /><span><small>Email us</small><strong>pemmenyif@gmail.com</strong></span><ArrowRight size={15} /></a><a href="tel:+237677684842"><Phone size={17} /><span><small>Call us</small><strong>+237 677 684 842</strong></span><ArrowRight size={15} /></a><a href="https://wa.link/xxvnj5" target="_blank" rel="noreferrer"><span className="whatsapp-mark">W</span><span><small>Message on WhatsApp</small><strong>Start a conversation</strong></span><ArrowRight size={15} /></a></div></section>
      <section id="about" className="cta-section"><div><p className="section-kicker">Your future, better oriented</p><h2>Start with a little<br /><em>curiosity.</em></h2></div><Button variant="teal" size="lg" onClick={() => setWaitlistOpen(true)}>Join the waitlist <ArrowRight size={18} /></Button></section>
    </main>
    <CinematicFooter />
    <WaitlistDialog open={waitlistOpen} onClose={() => setWaitlistOpen(false)} />
  </div>
}

export default App
