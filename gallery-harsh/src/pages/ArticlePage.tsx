import { Link, useParams } from 'react-router-dom'
import { articleBySlug, relatedArticles } from '../data/articles'
import { categoryBySlug } from '../data/categories'
import { ArticleCard } from '../components/ArticleCard'
import { Reveal, usePageTitle } from '../components/Reveal'
import { NotFound } from './NotFound'

export function ArticlePage() {
  const { slug } = useParams()
  const article = slug ? articleBySlug(slug) : undefined
  usePageTitle(article?.title)

  if (!article) return <NotFound />

  const [lead, ...rest] = article.body
  const related = relatedArticles(article.slug)
  const category = categoryBySlug(article.categories[0])

  return (
    <div className="page">
      <div className="shell">
        <Reveal className="article__head">
          <span className="eyebrow">
            {category ? (
              <Link to={`/collections/${category.slug}`}>{category.title}</Link>
            ) : (
              'مجله'
            )}
          </span>
          <h1 className="article__title">{article.title}</h1>
          <p className="lede">{article.excerpt}</p>
          <div className="meta">
            <span>{article.date}</span>
            <span>{article.readingTime}</span>
          </div>
        </Reveal>
      </div>

      <div className="shell">
        <Reveal className="frame article__hero">
          <img src={article.image} alt={article.title} />
        </Reveal>
      </div>

      <div className="shell article__body">
        <div className="prose">
          <p className="prose__lead">{lead}</p>
          {rest.slice(0, 2).map((paragraph) => (
            <p key={paragraph.slice(0, 24)}>{paragraph}</p>
          ))}
          {article.quote && <blockquote>«{article.quote}»</blockquote>}
          {rest.slice(2).map((paragraph) => (
            <p key={paragraph.slice(0, 24)}>{paragraph}</p>
          ))}
        </div>

        <div className="article__foot">
          {article.tags.map((tag) => (
            <Link key={tag} to={`/search?q=${encodeURIComponent(tag)}`} className="tag">
              {tag}
            </Link>
          ))}
        </div>
      </div>

      <div className="shell related">
        <div className="related__head">
          <h2 className="h3">مطالب مرتبط</h2>
          <Link to="/journal" className="link-underline">
            همهٔ مطالب مجله
          </Link>
        </div>
        <div className="articles">
          {related.map((item, index) => (
            <ArticleCard
              key={item.slug}
              article={item}
              delay={((index % 3) + 1) as 1 | 2 | 3}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
