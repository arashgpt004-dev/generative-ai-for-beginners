import { useEffect, useMemo, useState, type FormEvent } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { site } from '../data/site'
import { searchContent } from '../lib/search'
import { faDigits } from '../lib/format'
import { SearchIcon } from '../components/Icons'
import { Reveal, usePageTitle } from '../components/Reveal'

export function SearchPage() {
  usePageTitle('جستجو')
  const [params, setParams] = useSearchParams()
  const query = params.get('q') ?? ''
  const [draft, setDraft] = useState(query)

  useEffect(() => {
    setDraft(query)
  }, [query])

  const hits = useMemo(() => searchContent(query), [query])

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const trimmed = draft.trim()
    if (trimmed.length === 0) return
    setParams({ q: trimmed })
  }

  return (
    <div className="page section">
      <div className="shell">
        <Reveal className="page-head">
          <span className="eyebrow">جستجو</span>
          <h1 className="h2">در مجله و مجموعه‌ها جستجو کنید</h1>
          <p className="lede">
            مقاله‌ها، راهنماها و مجموعه‌های گالری هارش را با یک واژه پیدا کنید.
          </p>
        </Reveal>

        <form className="search-field" onSubmit={onSubmit} role="search">
          <input
            type="search"
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            placeholder="چه چیزی را جستجو می‌کنید؟"
            aria-label="چه چیزی را جستجو می‌کنید؟"
          />
          <button type="submit" className="search-field__submit" aria-label="جستجو">
            <SearchIcon size={20} />
          </button>
        </form>

        <div className="popular" style={{ justifyContent: 'flex-start' }}>
          <span className="popular__label">جستجوهای پرطرفدار</span>
          {site.popularSearches.map((term) => (
            <Link key={term} to={`/search?q=${encodeURIComponent(term)}`}>
              {term}
            </Link>
          ))}
        </div>

        {query.length > 0 && (
          <>
            <p className="meta" style={{ marginTop: 'clamp(2rem, 4vw, 3rem)' }}>
              <span>{hits.length > 0 ? `${faDigits(hits.length)} نتیجه` : 'بدون نتیجه'}</span>
              <span>برای «{query}»</span>
            </p>

            {hits.length > 0 ? (
              <div className="search-results">
                {hits.map((hit) => (
                  <Link key={hit.to + hit.title} to={hit.to} className="search-result">
                    <span className="frame search-result__media">
                      <img src={hit.image} alt={hit.title} loading="lazy" />
                    </span>
                    <span>
                      <span className="search-result__title">{hit.title}</span>
                      <span className="search-result__excerpt">{hit.excerpt}</span>
                    </span>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="empty">
                <p className="lede">
                  برای این جستجو مطلبی پیدا نشد. واژهٔ دیگری را امتحان کنید یا از مجموعه‌ها شروع
                  کنید.
                </p>
                <Link to="/collections" className="btn btn--small">
                  مشاهدهٔ مجموعه‌ها
                </Link>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}
