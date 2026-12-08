import { ArrowLeft, ArrowUpRight, CalendarDays, CheckCircle2, Clock3, ExternalLink, FileText, Info } from 'lucide-react'
import { Link } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { events } from '../data/events'
import { isRegistrationOpen, registrationConfig } from '../config/registration'

export default function Registration() {
  return (
    <>
      <Header />
      <main className="registration-page">
        <section className="registration-hero">
          <div className="container registration-container">
            <nav className="detail-breadcrumbs" aria-label="Breadcrumb">
              <Link to="/">Home</Link><span>/</span><span aria-current="page">Registration</span>
            </nav>
            <Link to="/events" className="detail-back-link"><ArrowLeft size={15} /> Explore Events</Link>
            <div className="registration-heading">
              <span className="eyebrow"><i className="registration-eyebrow-dot" /> MARKUS 2K27 / PARTICIPANT REGISTRATION</span>
              <h1>MARKUS 2K27 <span>Registration</span></h1>
              <p>Choose the event you wish to participate in. Official registration links will be activated here once they are provided by the organisers.</p>
              <div className="registration-meta"><span><CalendarDays size={15} /> 11 JANUARY 2027 · MONDAY</span><span>DEPARTMENT OF COMPUTER TECHNOLOGY – PG</span></div>
            </div>
          </div>
        </section>

        <section className="registration-list-section">
          <div className="container registration-container">
            <div className="registration-section-heading">
              <div><span className="eyebrow">SELECT YOUR EVENT</span><h2>Seven events. <em>Your next idea.</em></h2><p>Open the event details to review the information currently available before registering.</p></div>
              <span className="registration-count"><b>07</b><small>EVENTS</small></span>
            </div>

            <div className="registration-event-list">
              {events.map((event, index) => {
                const config = registrationConfig[event.slug]
                const open = isRegistrationOpen(event.slug)
                return (
                  <article className={`registration-event-card accent-${event.accent}`} key={event.slug}>
                    <div className="registration-event-number">{String(index + 1).padStart(2, '0')}</div>
                    <div className="registration-event-copy">
                      <span className="eyebrow">MARKUS 2K27 / PARTICIPANT EVENT</span>
                      <h3>{event.title}</h3>
                      <p>{event.intro}</p>
                      <div className="registration-event-status">
                        {open ? <><CheckCircle2 size={14} /> Registration available</> : <><Clock3 size={14} /> Awaiting official registration link</>}
                        {config.closingDate && <span>Closes: {config.closingDate}</span>}
                      </div>
                      {config.paymentInstructions && <p className="registration-payment-note">Official instructions: {config.paymentInstructions}</p>}
                    </div>
                    <div className="registration-event-actions">
                      <Link to={`/events/${event.slug}`} className="registration-details-link">Event details <ArrowUpRight size={15} /></Link>
                      {open
                        ? <a className="button button-primary" href={config.formUrl} target="_blank" rel="noreferrer">Register Now <ExternalLink size={16} /></a>
                        : <button className="button button-primary registration-disabled" type="button" disabled aria-disabled="true" title="The official registration link has not been supplied">Register Now <ArrowUpRight size={16} /></button>}
                      {!open && <small>Official link to be added</small>}
                    </div>
                  </article>
                )
              })}
            </div>

            <aside className="registration-instructions" aria-labelledby="registration-instructions-title">
              <span className="registration-instructions-icon"><Info size={19} /></span>
              <div><span className="eyebrow">PLEASE NOTE</span><h3 id="registration-instructions-title">Before you register</h3><ul>
                <li>Select the event you intend to participate in.</li>
                <li>Review the event details and official instructions before submitting a registration.</li>
                <li>Registration links, availability and closing dates will appear here only after organiser confirmation.</li>
                <li>No payment is collected through this website at this stage. Follow payment instructions only if officially published by the organisers.</li>
              </ul></div>
            </aside>
            <div className="registration-bottom-link"><Link to="/events"><FileText size={16} /> Return to all events</Link></div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
