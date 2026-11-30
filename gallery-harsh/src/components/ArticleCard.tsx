import { Link } from 'react-router-dom'
import type { Article } from '../data/articles'
import { ArrowIcon } from './Icons'

export function ArticleCard({
  article,
  feature = false,
  delay,
}: {
  article: Article
  feature?: boolean
  delay?: 1 | 2 | 3
}) {
  return (
    <article className={`card${delay ? ` reveal reveal--delay-${delay}` : ''}`}>
      <Link to={`/journal/${article.slug}`} className="frame frame--zoom card__media">
        <img src={article.image} alt={article.title} loading="lazy" />
      </Link>

      <div className="meta">
        <span>{article.date}</span>
        <span>{article.readingTime}</span>
      </div>

      <h3 className="card__title">
        <Link to={`/journal/${article.slug}`}>{article.title}</Link>
      </h3>

      <p className="card__excerpt">{article.excerpt}</p>

      {feature && (
        <Link to={`/journal/${article.slug}`} className="link-underline card__link">
          ادامه مطلب
          <ArrowIcon size={15} />
        </Link>
      )}
    </article>
  )
}
