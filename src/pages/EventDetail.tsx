import { Link, Navigate, useParams } from 'react-router-dom'
import {
  ArrowLeft, ArrowRight, ArrowUpRight, BookOpen, BrainCircuit,
  Compass, FileText, Lightbulb, Music2, PanelsTopLeft, Presentation,
  ShieldCheck, UsersRound
} from 'lucide-react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { events } from '../data/events'
import { isRegistrationOpen, registrationConfig } from '../config/registration'

const eventVisuals = {
  'paper-presentation': { Icon: FileText, motif: '01', descriptor: 'RESEARCH / IDEAS' },
  'project-presentation': { Icon: Presentation, motif: '02', descriptor: 'BUILD / PRESENT' },
  'ui-ux': { Icon: PanelsTopLeft, motif: '03', descriptor: 'DESIGN / EXPERIENCE' },
  'tech-riddle': { Icon: BrainCircuit, motif: '04', descriptor: 'LOGIC / THINKING' },
  'treasure-hunt': { Icon: Compass, motif: '05', descriptor: 'DISCOVER / EXPLORE' },
  'bgm-puzzle': { Icon: Music2, motif: '06', descriptor: 'SOUND / LISTEN' },
  'fables-to-facts': { Icon: BookOpen, motif: '07', descriptor: 'STORIES / KNOWLEDGE' }
} as const

export default function EventDetail() {
  const { slug } = useParams()
  const event = events.find((item) => item.slug === slug)
  if (!event) return <Navigate to="/events" replace />

  const visual = eventVisuals[event.slug as keyof typeof eventVisuals]
  const EventIcon = visual.Icon
  const registration = registrationConfig[event.slug]
  const registrationAvailable = isRegistrationOpen(event.slug)

  return (
    <>
      <Header />
      <main className={`event-detail-page accent-${event.accent}`}>
        <section className="detail-hero section-white">
          <div className="container detail-container">
            <nav className="detail-breadcrumbs" aria-label="Breadcrumb">
              <Link to="/">Home</Link><span>/</span><Link to="/events">Events</Link><span>/</span><span aria-current="page">{event.title}</span>
            </nav>
            <Link to="/events" className="detail-back-link"><ArrowLeft size={15} /> Back to Events</Link>
            <div className="detail-hero-grid">
              <div className="detail-title-block">
                <span className="eyebrow">MARKUS 2K27 <i /> PARTICIPANT EVENT {event.icon}</span>
                <h1>{event.title}</h1>
                <p className="detail-intro">{event.intro}</p>
                <div className="detail-meta-row">
                  <span><b>11 JANUARY 2027</b><small>MONDAY</small></span>
                  <span><b>COMPUTER TECHNOLOGY – PG</b><small>KONGU ENGINEERING COLLEGE</small></span>
                </div>
              </div>
              <div className="detail-art" aria-hidden="true">
                <div className="detail-art-orbit detail-orbit-primary" />
                <div className="detail-art-orbit detail-orbit-secondary" />
                <span className="detail-art-index">{visual.motif}</span>
                <div className="detail-art-icon"><EventIcon size={72} strokeWidth={1.15} /></div>
                <span className="detail-art-caption">{visual.descriptor}</span>
                <span className="detail-art-mark">M / 27</span>
              </div>
            </div>
          </div>
        </section>

        <section className="detail-content-section section-white">
          <div className="container detail-container">
            <div className="detail-section-heading">
              <span className="eyebrow">EVENT INFORMATION</span>
              <h2>Everything you need<br /><span>to know.</span></h2>
              <p>Verified event guidelines will be added here when they are officially shared by the organisers.</p>
            </div>

            <div className="detail-info-grid">
              <article className="detail-info-card">
                <span className="detail-info-icon"><Lightbulb size={20} /></span>
                <span className="eyebrow">ABOUT THE EVENT</span>
                <h3>Event overview</h3>
                <p>The detailed description for {event.title} has not yet been provided.</p>
                <span className="detail-confirmation">Information to be confirmed</span>
              </article>
              <article className="detail-info-card">
                <span className="detail-info-icon"><ShieldCheck size={20} /></span>
                <span className="eyebrow">RULES & REGULATIONS</span>
                <h3>Official guidelines</h3>
                <p>Rules and regulations will be displayed after confirmation from the event coordinators.</p>
                <span className="detail-confirmation">Information to be confirmed</span>
              </article>
              <article className="detail-info-card">
                <span className="detail-info-icon"><UsersRound size={20} /></span>
                <span className="eyebrow">PARTICIPATION</span>
                <h3>Who can participate?</h3>
                <p>Eligibility, individual or team participation, and team size have not been confirmed.</p>
                <span className="detail-confirmation">Information to be confirmed</span>
              </article>
              <article className="detail-info-card">
                <span className="detail-info-icon"><BrainCircuit size={20} /></span>
                <span className="eyebrow">EVENT FORMAT</span>
                <h3>Rounds & evaluation</h3>
                <p>Rounds, judging criteria and evaluation details will be added when officially available.</p>
                <span className="detail-confirmation">Information to be confirmed</span>
              </article>
              <article className="detail-info-card">
                <span className="detail-info-icon"><BookOpen size={20} /></span>
                <span className="eyebrow">IMPORTANT INSTRUCTIONS</span>
                <h3>Before you participate</h3>
                <p>Any event-specific instructions will be published after official confirmation.</p>
                <span className="detail-confirmation">Information to be confirmed</span>
              </article>
            </div>

            <section className="detail-coordinator-section" aria-labelledby="detail-coordinators-title">
              <div className="detail-coordinator-heading">
                <div><span className="eyebrow">GET IN TOUCH</span><h2 id="detail-coordinators-title">Event coordinators</h2></div>
                <p>Assignments as listed in the official coordinator sheet.</p>
              </div>
              <div className="detail-coordinator-grid">
                <article className="detail-coordinator-card">
                  <span className="eyebrow">STAFF COORDINATORS</span>
                  {event.coordinators.staff.map((name) => <p key={name}>{name}</p>)}
                </article>
                <article className="detail-coordinator-card">
                  <span className="eyebrow">STUDENT COORDINATORS</span>
                  {event.coordinators.students.map((name) => <p key={name}>{name}</p>)}
                </article>
              </div>
            </section>

            <section className="detail-register-panel" aria-label="Event registration">
              <div><span className="eyebrow">MARKUS 2K27 / {event.icon}</span><h2>Ready to take part?</h2><p>{registration.closingDate ? `Registration closes on ${registration.closingDate}.` : 'Registration information for this event will be announced soon.'}</p></div>
              {registrationAvailable
                ? <a className="button button-primary" href={registration.formUrl} target="_blank" rel="noreferrer">Register Now <ArrowUpRight size={17} /></a>
                : <div className="detail-register-action"><button className="button button-primary" type="button" disabled title="The official registration link has not been provided">Register Now <ArrowUpRight size={17} /></button><small>Official registration link awaiting confirmation.</small></div>}
            </section>

            <div className="detail-bottom-nav">
              <Link to="/events"><ArrowLeft size={16} /> All Events</Link>
              <Link to={`/events/${events[(events.findIndex((item) => item.slug === event.slug) + 1) % events.length].slug}`}>Next Event <ArrowRight size={16} /></Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
