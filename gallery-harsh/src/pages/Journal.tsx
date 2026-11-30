import { articles } from '../data/articles'
import { ArticleCard } from '../components/ArticleCard'
import { Reveal, usePageTitle } from '../components/Reveal'

export function Journal() {
  usePageTitle('مجله')
  const [featured, ...rest] = articles

  return (
    <div className="page section">
      <div className="shell">
        <Reveal className="page-head">
          <span className="eyebrow">مجله</span>
          <h1 className="h2">مجله هارش</h1>
          <p className="lede">ایده‌ها، شناخت و الهام‌هایی برای خانه‌ای زیباتر.</p>
        </Reveal>

        <Reveal className="journal__feature">
          <ArticleCard article={featured} feature />
        </Reveal>

        <div className="articles" style={{ paddingTop: 'clamp(2.5rem, 5vw, 4rem)' }}>
          {rest.map((article, index) => (
            <ArticleCard
              key={article.slug}
              article={article}
              delay={((index % 3) + 1) as 1 | 2 | 3}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
