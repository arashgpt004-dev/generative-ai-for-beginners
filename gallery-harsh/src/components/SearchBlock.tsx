import { useMemo, useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { site } from '../data/site'
import { searchContent } from '../lib/search'
import { SearchIcon } from './Icons'
import { Reveal } from './Reveal'

export function SearchBlock() {
  const [query, setQuery] = useState('')
  const navigate = useNavigate()
  const hits = useMemo(() => searchContent(query, 4), [query])

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const trimmed = query.trim()
    if (trimmed.length === 0) return
    navigate(`/search?q=${encodeURIComponent(trimmed)}`)
  }

  return (
    <section className="search-block" aria-labelledby="search-title">
      <div className="shell">
        <Reveal className="search-block__inner">
          <span className="eyebrow eyebrow--plain">جستجو در مجله</span>
          <h2 id="search-title" className="h2">
            دنبال چه ایده‌ای هستید؟
          </h2>

          <form className="search-field" onSubmit={onSubmit} role="search">
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="چه چیزی را جستجو می‌کنید؟"
              aria-label="چه چیزی را جستجو می‌کنید؟"
            />
            <button type="submit" className="search-field__submit" aria-label="جستجو">
              <SearchIcon size={20} />
            </button>
          </form>

          {hits.length > 0 && (
            <div className="search-preview" aria-live="polite">
              {hits.map((hit) => (
                <Link key={hit.to + hit.title} to={hit.to} className="search-preview__item">
                  <span>{hit.title}</span>
                  <span className="search-preview__type">{hit.type}</span>
                </Link>
              ))}
            </div>
          )}

          <div className="popular">
            <span className="popular__label">جستجوهای پرطرفدار</span>
            {site.popularSearches.map((term) => (
              <Link key={term} to={`/search?q=${encodeURIComponent(term)}`}>
                {term}
              </Link>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
