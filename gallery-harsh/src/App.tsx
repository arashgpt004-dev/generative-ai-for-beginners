import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { CursorLight } from './components/CursorLight'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Home } from './pages/Home'
import { Collections } from './pages/Collections'
import { CategoryPage } from './pages/CategoryPage'
import { Journal } from './pages/Journal'
import { ArticlePage } from './pages/ArticlePage'
import { Philosophy } from './pages/Philosophy'
import { Contact } from './pages/Contact'
import { SearchPage } from './pages/SearchPage'
import { TextPage } from './pages/TextPage'
import { NotFound } from './pages/NotFound'

function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [pathname])

  return null
}

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">
        رفتن به محتوای اصلی
      </a>
      <CursorLight />
      <Header />

      <main id="main">
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/collections" element={<Collections />} />
          <Route path="/collections/:slug" element={<CategoryPage />} />
          <Route path="/philosophy" element={<Philosophy />} />
          <Route path="/journal" element={<Journal />} />
          <Route path="/journal/:slug" element={<ArticlePage />} />
          <Route path="/search" element={<SearchPage />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy" element={<TextPage kind="privacy" />} />
          <Route path="/terms" element={<TextPage kind="terms" />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <Footer />
    </>
  )
}
