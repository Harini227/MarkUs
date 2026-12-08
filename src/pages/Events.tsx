import {
  ArrowLeft, ArrowUpRight, BookOpenCheck, BrainCircuit, Compass,
  FileText, Music2, PanelsTopLeft, Presentation
} from 'lucide-react'
import { Link } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { events } from '../data/events'

const eventIcons = [
  FileText,
  Presentation,
  PanelsTopLeft,
  BrainCircuit,
  Compass,
  Music2,
  BookOpenCheck
]

export default function Events() {
  return (
    <>
      <Header />
      <main className="events-page section-white">
        <section className="events-page-hero section-white">
          <div className="container">
            <Link to="/" className="events-home-link">
              <ArrowLeft size={15} aria-hidden="true" />
              Back to homepage
            </Link>
            <div className="events-page-heading">
              <span className="eyebrow">MARKUS 2K27 / PARTICIPANT EVENTS</span>
              <h1>Explore Our <span>Events</span></h1>
              <p>
                Discover the seven participant competitions at MARKUS 2K27.
                Choose an event to view its information.
              </p>
              <div className="events-page-meta">
                <span>11 JANUARY 2027</span>
                <i aria-hidden="true" />
                <span>MONDAY</span>
                <i aria-hidden="true" />
                <span>07 PARTICIPANT EVENTS</span>
              </div>
            </div>
          </div>
        </section>

        <section className="events-listing-section section-white" aria-labelledby="events-listing-title">
          <div className="container">
            <div className="events-listing-intro">
              <div>
                <span className="eyebrow">THE LINE-UP</span>
                <h2 id="events-listing-title">Find your arena.</h2>
                <p>Seven ways to bring your ideas, skills and curiosity to the forefront.</p>
              </div>
              <span className="events-total"><strong>07</strong><small>EVENTS</small></span>
            </div>

            <div className="events-listing-grid">
              {events.map((event, index) => {
                const EventIcon = eventIcons[index]
                return (
                  <article className={`listing-event-card accent-${event.accent}`} key={event.slug}>
                    <div className="listing-card-top">
                      <span className="listing-event-number">{String(index + 1).padStart(2, '0')} <i /> PARTICIPANT EVENT</span>
                      <span className="listing-card-icon" aria-hidden="true"><EventIcon size={22} strokeWidth={1.8} /></span>
                    </div>
                    <div className="listing-card-main">
                      <span className="listing-card-index">{String(index + 1).padStart(2, '0')}</span>
                      <h3>{event.title}</h3>
                      <p>Event details will be shared soon.</p>
                    </div>
                    <div className="listing-card-bottom">
                      <span>MARKUS 2K27</span>
                      <Link to={`/events/${event.slug}`} aria-label={`View details for ${event.title}`}>
                        View Details <ArrowUpRight size={16} aria-hidden="true" />
                      </Link>
                    </div>
                  </article>
                )
              })}
            </div>
            <div className="events-page-footnote">
              <span className="events-footnote-mark" aria-hidden="true">i</span>
              <p>Official event rules, schedules and participation information will be added after confirmation.</p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
