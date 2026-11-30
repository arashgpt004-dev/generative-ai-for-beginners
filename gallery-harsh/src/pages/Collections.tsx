import { Link } from 'react-router-dom'
import { categories } from '../data/categories'
import { ArrowIcon } from '../components/Icons'
import { Reveal, usePageTitle } from '../components/Reveal'

export function Collections() {
  usePageTitle('مجموعه‌ها')

  return (
    <div className="page section">
      <div className="shell">
        <Reveal className="page-head">
          <span className="eyebrow">مجموعه‌ها</span>
          <h1 className="h2">مجموعه‌هایی برای هر گوشهٔ خانه</h1>
          <p className="lede">
            از سرامیک و سنگ تا چیدمان و متریال؛ هر مجموعه راهی است برای شناخت بهتر اشیا و فضایی که
            در آن زندگی می‌کنیم.
          </p>
        </Reveal>

        <div className="collections__grid">
          {categories.map((category, index) => (
            <Reveal
              key={category.slug}
              className="collection"
              delay={((index % 3) + 1) as 1 | 2 | 3}
            >
              <Link
                to={`/collections/${category.slug}`}
                className="frame frame--zoom collection__media"
              >
                <img src={category.cover} alt={category.title} loading="lazy" />
              </Link>

              <div className="collection__top">
                <h2 className="collection__title">
                  <Link to={`/collections/${category.slug}`}>{category.title}</Link>
                </h2>
                <span className="collection__number">{category.number}</span>
              </div>

              <p className="collection__intro">{category.intro}</p>

              <Link to={`/collections/${category.slug}`} className="link-underline">
                مشاهدهٔ مجموعه
                <ArrowIcon size={15} />
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  )
}
