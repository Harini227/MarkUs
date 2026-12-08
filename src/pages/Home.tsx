import { useEffect, useState } from 'react'
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  CalendarDays,
  ChevronRight,
  Clock,
  Layers3,
  MoveUpRight,
  Phone,
  User,
  Users2
} from 'lucide-react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { events, responsibilities } from '../data/events'
import { Link } from 'react-router-dom'

const EVENT_TARGET_TIME = new Date('2027-01-11T00:00:00+05:30').getTime()

type CountdownState = {
  days: number
  hours: number
  minutes: number
  seconds: number
  isPast: boolean
}

function getCountdown(): CountdownState {
  const diff = EVENT_TARGET_TIME - Date.now()
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true }
  }
  const days = Math.floor(diff / (1000 * 60 * 60 * 24))
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24)
  const minutes = Math.floor((diff / (1000 * 60)) % 60)
  const seconds = Math.floor((diff / 1000) % 60)
  return { days, hours, minutes, seconds, isPast: false }
}

const organizingTeam = [
  {
    name: 'Dr. M. Arumugam',
    role: 'Association Incharge',
    phoneDisplay: '+91 98427 78152',
    phoneHref: 'tel:+919842778152',
    accent: 'teal'
  },
  {
    name: 'Dharanesh K',
    role: 'Secretary',
    phoneDisplay: '+91 93429 92454',
    phoneHref: 'tel:+919342992454',
    accent: 'terracotta'
  },
  {
    name: 'Akshaya P J',
    role: 'Additional Secretary',
    phoneDisplay: '+91 99420 88296',
    phoneHref: 'tel:+919942088296',
    accent: 'purple'
  }
]

function SectionHeading({
  eyebrow,
  title,
  note,
  eyebrowLarge = false
}: {
  eyebrow: string
  title: string
  note?: string
  eyebrowLarge?: boolean
}) {
  return (
    <div className="section-heading">
      <span className={eyebrowLarge ? 'eyebrow eyebrow-strong' : 'eyebrow'}>{eyebrow}</span>
      <h2>{title}</h2>
      {note && <p>{note}</p>}
    </div>
  )
}

export default function Home() {
  const [countdown, setCountdown] = useState<CountdownState>(getCountdown)

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCountdown(getCountdown())
    }, 1000)
    return () => window.clearInterval(timer)
  }, [])

  const countdownUnits = [
    { label: 'DAYS', value: String(countdown.days).padStart(2, '0'), accent: 'navy' },
    { label: 'HOURS', value: String(countdown.hours).padStart(2, '0'), accent: 'teal' },
    { label: 'MINUTES', value: String(countdown.minutes).padStart(2, '0'), accent: 'terracotta' },
    { label: 'SECONDS', value: String(countdown.seconds).padStart(2, '0'), accent: 'purple' }
  ]

  return (
    <>
      <Header />
      <main>
        <section className="hero section-white" id="home">
          <div className="hero-grid container">
            <div className="hero-copy">
              <h1>Make your<br /><span>next move</span><br />count.</h1>
              <p className="hero-description">A space for ideas, creativity and technical curiosity. Join us at MARKUS 2K27.</p>
              <div className="hero-actions">
                <a href="#events" className="button button-primary">Explore Events <ArrowRight size={17} /></a>
                <a href="#about" className="button button-secondary">Discover MARKUS <MoveUpRight size={16} /></a>
              </div>
              <div className="hero-meta">
                <div><CalendarDays size={18} /><span><b>11 January 2027</b><small>Monday</small></span></div>
                <div><Layers3 size={18} /><span><b>Computer Technology – PG</b><small>Kongu Engineering College</small></span></div>
              </div>
            </div>
            <div className="hero-art">
              <div className="hero-art-ring ring-a" aria-hidden="true" />
              <div className="hero-art-ring ring-b" aria-hidden="true" />
              <div className="hero-logo-panel">
                <div className="hero-panel-top">
                  <span className="hero-kicker-label">THINK · BUILD · DISCOVER</span>
                </div>
                <div className="hero-logo-frame">
                  <img src="/assets/markus-2k27-logo.png" alt="MARKUS 2K27 official event logo" />
                </div>
                <div className="hero-panel-bottom">
                  <span className="art-index">M / 27</span>
                </div>
              </div>
            </div>
          </div>
          <div className="hero-bottom container"><span>SCROLL TO EXPLORE</span><span>01 — 04</span></div>
        </section>

        <section className="countdown-section section-white" aria-label="Event countdown">
          <div className="container countdown-panel">
            <div className="countdown-header">
              <div className="countdown-title-wrap">
                <span className="eyebrow eyebrow-strong"><Clock size={14} aria-hidden="true" /> COUNTDOWN TO SYMPOSIUM</span>
                <h2>11 January 2027</h2>
              </div>
              <p className="countdown-status">
                {countdown.isPast ? 'MARKUS 2K27 has arrived!' : 'Monday · Kongu Engineering College'}
              </p>
            </div>
            <div className="countdown-grid" role="timer" aria-live="polite">
              {countdownUnits.map((unit) => (
                <div className={`countdown-card countdown-${unit.accent}`} key={unit.label}>
                  <span className="countdown-value">{unit.value}</span>
                  <span className="countdown-label">{unit.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="about-section section-white" id="about">
          <div className="container about-layout">
            <div className="about-mark">
              <div className="about-mark-pair" aria-hidden="true">
                <span className="about-mark-small">M</span>
                <span className="about-mark-large">27</span>
              </div>
              <span className="about-mark-caption">MARKUS / 2027</span>
            </div>
            <div className="about-content">
              <span className="eyebrow eyebrow-strong">01 / ABOUT THE SYMPOSIUM</span>
              <h2>One day.<br /><span>Many possibilities.</span></h2>
              <p>MARKUS 2K27 is a one-day inter-department technical symposium organised by the Department of Computer Technology – PG at Kongu Engineering College.</p>
              <p>Bringing together a range of participant events, the symposium creates a space to explore ideas, take on challenges and share creativity.</p>
              <a href="#events" className="text-link">Discover the events <ArrowUpRight size={17} /></a>
            </div>
          </div>
        </section>

        <section className="events-section section-white" id="events">
          <div className="container">
            <div className="events-heading-row">
              <SectionHeading
                eyebrow="02 / EVENTS"
                title="Find your arena."
                note="Explore the seven participant events at MARKUS 2K27."
                eyebrowLarge
              />
              <span className="event-count"><b>07</b> EVENTS</span>
            </div>
            <div className="event-grid">
              {events.map((event) => (
                <article className={`event-card accent-${event.accent}`} key={event.slug}>
                  <div className="event-card-top"><span className="event-number">{event.icon} / EVENT</span><span className="event-arrow"><ArrowUpRight size={19} /></span></div>
                  <div className="event-card-symbol">{event.icon}</div>
                  <h3>{event.title}</h3>
                  <div className="event-card-bottom"><span>MARKUS 2K27</span><Link to={`/events/${event.slug}`}>View details <ChevronRight size={15} /></Link></div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="coordinators-section section-white" id="coordinators">
          <div className="container">
            <SectionHeading
              eyebrow="03 / THE PEOPLE BEHIND IT"
              title="Meet the coordinators."
              note="Official staff and student coordinator assignments."
              eyebrowLarge
            />
            <div className="coordinator-list">
              {events.map((event) => (
                <details className="coordinator-row" key={event.slug}>
                  <summary><span className="coordinator-index">{event.icon}</span><strong>{event.title}</strong><span className="coordinator-staff-preview">{event.coordinators.staff.join(' · ')}</span><ChevronRight className="coordinator-chevron" size={18} /></summary>
                  <div className="coordinator-details">
                    <div><span className="eyebrow">STAFF COORDINATORS</span>{event.coordinators.staff.map((name) => <p key={name}>{name}</p>)}</div>
                    <div><span className="eyebrow">STUDENT COORDINATORS</span>{event.coordinators.students.map((name) => <p key={name}>{name}</p>)}</div>
                  </div>
                </details>
              ))}
            </div>
            <div className="responsibility-heading"><span className="eyebrow eyebrow-strong">ORGANISATIONAL RESPONSIBILITIES</span><p>Supporting roles that help bring the symposium together.</p></div>
            <div className="responsibility-grid">
              {responsibilities.map((item) => <article className="responsibility-card" key={item.title}>
                <Users2 size={20} /><h3>{item.title}</h3>
                <span className="eyebrow">STAFF</span>{item.staff.map((n) => <p key={n}>{n}</p>)}
                {item.students.length > 0 && <><span className="eyebrow student-label">STUDENTS</span>{item.students.map((n) => <p key={n}>{n}</p>)}</>}
              </article>)}
            </div>
          </div>
        </section>

        <section className="register-section section-white" id="register">
          <div className="container register-panel">
            <div className="register-deco">2K27</div>
            <div className="register-copy"><span className="eyebrow eyebrow-strong">BE PART OF IT</span><h2>Your next idea<br />starts here.</h2><p>Join us for MARKUS 2K27 at Kongu Engineering College.</p></div>
            <div className="register-action"><span>11 JANUARY 2027</span><Link className="button button-primary" to="/register">Explore registration <ArrowUpRight size={17} /></Link><small>Choose from the seven participant events.</small></div>
          </div>
        </section>

        <section className="contact-section section-white" id="contact" aria-labelledby="contact-section-title">
          <div className="container">
            <div className="contact-heading">
              <span className="eyebrow eyebrow-strong">04 / OFFICIAL CONTACTS</span>
              <h2 id="contact-section-title">CONTACT THE ORGANIZING TEAM</h2>
              <p>Reach out to the symposium organizers for official queries and coordination.</p>
            </div>
            <div className="contact-grid">
              {organizingTeam.map((person) => (
                <article className={`contact-card contact-${person.accent}`} key={person.name}>
                  <div className="contact-card-header">
                    <span className="contact-icon" aria-hidden="true">
                      <User size={20} />
                    </span>
                    <span className="contact-role-badge">
                      <Award size={13} aria-hidden="true" />
                      {person.role}
                    </span>
                  </div>
                  <h3>{person.name}</h3>
                  <a className="contact-phone-link" href={person.phoneHref}>
                    <Phone size={16} aria-hidden="true" />
                    <span>{person.phoneDisplay}</span>
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
