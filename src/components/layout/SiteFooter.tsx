import { profile } from '../../content/site'

const copyrightYear = new Date().getFullYear()

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="page-container footer-inner">
        <p className="footer-wordmark">BUILD. LEARN. <span className="accent">CREATE.</span></p>
        <div className="footer-bottom">
          <p>&copy; {copyrightYear} {profile.firstName} {profile.lastName}</p>
          <a href="#home">Back to top &uarr;</a>
        </div>
        <p className="shell-review-note">Stage 1D structural preview. Final component designs and animation follow in later stages.</p>
      </div>
    </footer>
  )
}
