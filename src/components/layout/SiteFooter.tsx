import { profile } from '../../content/site'
import '../../styles/footer.css'

const copyrightYear = new Date().getFullYear()

export function SiteFooter() {
  return (
    <footer id="footer" className="site-footer">
      <div className="page-container footer-inner">
        <p className="footer-wordmark">
          <span>Build.</span>{' '}
          <span>Learn.</span>{' '}
          <span className="accent">Create.</span>
        </p>
        <div className="footer-bottom">
          <p>&copy; {copyrightYear} {profile.firstName} {profile.lastName}</p>
          <a href="#home">
            Back to top
            <span aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 20V4m-7 7 7-7 7 7" />
              </svg>
            </span>
          </a>
        </div>
      </div>
    </footer>
  )
}
