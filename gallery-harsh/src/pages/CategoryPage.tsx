import { Link, useParams } from 'react-router-dom'
import { articlesInCategory } from '../data/articles'
import { categoryBySlug } from '../data/categories'
import { faDigits } from '../lib/format'
import { ArticleCard } from '../components/ArticleCard'
import { Reveal, usePageTitle } from '../components/Reveal'
import { NotFound } from './NotFound'

export function CategoryPage() {
  const { slug } = useParams()
  const category = slug ? categoryBySlug(slug) : undefined
  usePageTitle(category?.title)

  if (!category) return <NotFound />

  const list = articlesInCategory(category.slug)

  return (
    <div className="page">
      <section className="cover">
        <div className="cover__media">
          <img src={category.cover} alt={category.title} />
        </div>
        <div className="cover__scrim" aria-hidden="true" />
        <div className="shell">
          <Reveal className="cover__content">
            <span className="eyebrow">مجموعهٔ {category.number}</span>
            <h1 className="cover__title">{category.title}</h1>
          </Reveal>
        </div>
      </section>

      <div className="shell">
        <div className="category__intro">
          <p>{category.intro}</p>
          <div>
            <p className="meta">
              <span>{list.length > 0 ? `${faDigits(list.length)} مقاله در این مجموعه` : 'به‌زودی'}</span>
              <Link to="/collections" className="link-underline">
                همهٔ مجموعه‌ها
              </Link>
            </p>
          </div>
        </div>

        {list.length > 0 ? (
          <div className="articles" style={{ paddingBottom: 'clamp(4rem, 8vw, 8rem)' }}>
            {list.map((article, index) => (
              <ArticleCard
                key={article.slug}
                article={article}
                delay={((index % 3) + 1) as 1 | 2 | 3}
              />
            ))}
          </div>
        ) : (
          <div className="empty" style={{ paddingBottom: 'clamp(4rem, 8vw, 8rem)' }}>
            <p className="lede">
              نخستین مطالب این مجموعه در حال آماده‌سازی است. تا آن زمان، مجلهٔ هارش را ببینید.
            </p>
            <Link to="/journal" className="btn btn--small">
              مطالعه مجله
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}
