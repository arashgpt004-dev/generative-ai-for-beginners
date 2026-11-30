import { Link } from 'react-router-dom'
import { usePageTitle } from '../components/Reveal'

export function NotFound() {
  usePageTitle('صفحه پیدا نشد')

  return (
    <div className="page section">
      <div className="shell">
        <div className="textpage">
          <span className="eyebrow">۴۰۴</span>
          <h1 className="h2">این صفحه در گالری پیدا نشد</h1>
          <p>
            شاید نشانی تغییر کرده باشد. می‌توانید از صفحهٔ اصلی یا مجله شروع کنید.
          </p>
          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
            <Link to="/" className="btn btn--small">
              صفحهٔ اصلی
            </Link>
            <Link to="/journal" className="btn btn--small">
              مجله
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
