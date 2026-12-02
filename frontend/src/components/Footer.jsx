import { portfolio } from '../data/portfolio.js'

function Footer() {
  return (
    <footer className="site-footer section-shell">
      <a className="brand footer-brand" href="#home">
        <span className="brand-mark">{portfolio.name.split(' ').map((part) => part[0]).slice(0, 2).join('')}</span>
        <span>{portfolio.name}</span>
      </a>
      <p>Designed with intention. Built with React.</p>
      <a className="back-to-top" href="#home">Back to top ↑</a>
    </footer>
  )
}

export default Footer
