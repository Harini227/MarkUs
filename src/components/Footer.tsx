import { ArrowUpRight } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-main">
        <div>
          <div className="footer-wordmark">MARKUS <span>2K27</span></div>
          <p>One Day Inter Department Technical Symposium</p>
          <p className="footer-dept">Department of Computer Technology – PG<br />Kongu Engineering College</p>
        </div>
        <div className="footer-date">
          <span className="eyebrow">SAVE THE DATE</span>
          <strong>11 JANUARY 2027</strong>
          <a href="#home">Back to top <ArrowUpRight size={15} /></a>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© 2027 MARKUS 2K27</span>
        <span>Transform yourself.</span>
      </div>
    </footer>
  )
}