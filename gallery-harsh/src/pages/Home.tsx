import { Link } from 'react-router-dom'
import { articles } from '../data/articles'
import { objects } from '../data/objects'
import { ArticleCard } from '../components/ArticleCard'
import { Newsletter } from '../components/Newsletter'
import { Reveal } from '../components/Reveal'
import { SearchBlock } from '../components/SearchBlock'
import { ArrowIcon } from '../components/Icons'
import { faDigits } from '../lib/format'

const stories = [
  {
    number: '۰۱',
    title: 'الهام‌گرفته از طبیعت',
    body:
      'از بافت سنگ و چوب تا فرم‌های ارگانیک و رنگ‌های طبیعی؛ زیبایی گاهی در ساده‌ترین عناصر اطراف ما پنهان شده است.',
    image: '/images/story-01.jpg',
    alt: 'کاسهٔ سرامیکی دست‌ساز روی سطح سنگی با شاخه‌ای کوچک',
    to: '/collections/natural-materials',
    wide: false,
  },
  {
    number: '۰۲',
    title: 'زیبایی در هنر جزئیات',
    body:
      'هر شیء دکوراتیو می‌تواند حاصل هنر، ظرافت و توجه به جزئیاتی باشد که به فضای خانه شخصیت می‌بخشند.',
    image: '/images/story-02.jpg',
    alt: 'دست‌های هنرمند در حال شکل دادن به گل رس روی چرخ سفالگری',
    to: '/collections/ceramics',
    wide: false,
  },
  {
    number: '۰۳',
    title: 'برای زندگی روزمره',
    body:
      'زیبایی تنها برای تماشا نیست؛ اشیایی را انتخاب کنید که در زندگی روزمره شما معنا، آرامش و حس زیبایی ایجاد کنند.',
    image: '/images/story-03.jpg',
    alt: 'فضای نشیمن آرام با میز چوبی، گلدان سرامیکی و نور طبیعی روز',
    to: '/collections/interior-styling',
    wide: true,
  },
]

export function Home() {
  const [featured, ...rest] = articles

  return (
    <>
      <section className="hero" aria-label="معرفی گالری هارش">
        <div className="hero__media">
          <img
            src="/images/hero.jpg"
            alt="کاسهٔ سرامیکی دست‌ساز و گلدان سنگی با شاخه‌های خشک در نور گرم صبح"
            {...{ fetchpriority: 'high' }}
          />
        </div>
        <div className="hero__scrim" aria-hidden="true" />

        <div className="shell hero__inner">
          <div className="hero__content">
            <span className="eyebrow">گالری هارش — اشیا و ایده‌ها</span>
            <h1 className="hero__title">زیبایی در جزئیات خانه است</h1>
            <p className="hero__sub">اشیای ماندگار، الهام‌گرفته از طبیعت و هنر زندگی.</p>
            <p className="hero__sub">
              ایده‌ها و جزئیاتی برای خلق فضایی زیبا، آرام و هماهنگ با سلیقه شما.
            </p>

            <div className="hero__actions">
              <Link to="/collections" className="btn">
                کشف دنیای ما
              </Link>
              <span className="hero__note">مجموعهٔ پاییز ۱۴۰۴</span>
            </div>
          </div>
        </div>

        <div className="hero__foot" aria-hidden="true">
          <span>هارش — هنر زیباتر زندگی کردن</span>
          <span className="hero__scroll">اسکرول کنید</span>
        </div>
      </section>

      <section className="stories" aria-labelledby="stories-title">
        <div className="shell">
          <Reveal className="stories__head">
            <span className="eyebrow">فلسفه</span>
            <h2 id="stories-title" className="h2">
              نگاهی به فلسفه زیبایی در خانه
            </h2>
          </Reveal>

          {stories.map((story, index) => {
            const media = (
              <div className="story__media frame frame--zoom">
                <img src={story.image} alt={story.alt} loading="lazy" />
              </div>
            )
            const text = (
              <div className="story__text">
                <span className="story__number">{story.number}</span>
                <h3 className="story__title">{story.title}</h3>
                <p className="story__body">{story.body}</p>
                <Link to={story.to} className="link-underline story__link">
                  مشاهدهٔ مجموعه
                  <ArrowIcon size={15} />
                </Link>
              </div>
            )

            return (
              <Reveal
                key={story.number}
                className={`story${story.wide ? ' story--wide' : ''}`}
              >
                {index % 2 === 0 ? (
                  <>
                    {text}
                    {media}
                  </>
                ) : (
                  <>
                    {media}
                    {text}
                  </>
                )}
              </Reveal>
            )
          })}
        </div>
      </section>

      <section className="objects" aria-labelledby="objects-title">
        <div className="shell">
          <Reveal className="objects__head">
            <div>
              <span className="eyebrow">اشیای دکوراتیو</span>
              <h2 id="objects-title" className="h2">
                زیبایی در انتخاب جزئیات
              </h2>
            </div>
            <Link to="/collections" className="link-underline">
              همهٔ مجموعه‌ها
              <ArrowIcon size={15} />
            </Link>
          </Reveal>

          <div className="objects__rail">
            {objects.map((object, index) => (
              <figure className="object" key={object.slug}>
                <div className="frame frame--zoom object__media">
                  <img src={object.image} alt={object.name} loading="lazy" />
                </div>
                <figcaption>
                  <span className="object__name">{object.name}</span>
                  <span className="object__caption">{object.caption}</span>
                </figcaption>
                <span className="meta">
                  <span>{faDigits(index + 1)}</span>
                </span>
              </figure>
            ))}
          </div>

          <p className="objects__hint">در این مرحله، این اشیا الهام‌بخش‌اند؛ نه کالای قابل خرید.</p>
        </div>
      </section>

      <section className="banner" aria-labelledby="banner-title">
        <div className="banner__media">
          <img
            src="/images/banner.jpg"
            alt="حیاط آرام با درخت زیتون، میز چوبی و نور گرم روز"
            loading="lazy"
          />
        </div>
        <div className="banner__scrim" aria-hidden="true" />
        <Reveal className="banner__content">
          <h2 id="banner-title" className="banner__title">
            فضایی برای آرامش
          </h2>
          <p className="banner__text">
            آهسته‌تر زندگی کنید، به جزئیات توجه کنید و زیبایی را در اطراف خود ببینید.
          </p>
          <Link to="/journal" className="btn btn--onimage">
            مطالعه مجله
          </Link>
        </Reveal>
      </section>

      <section className="journal" aria-labelledby="journal-title">
        <div className="shell">
          <Reveal className="journal__head">
            <span className="eyebrow">مجله</span>
            <h2 id="journal-title" className="h2">
              مجله هارش
            </h2>
            <p className="lede">ایده‌ها، شناخت و الهام‌هایی برای خانه‌ای زیباتر.</p>
          </Reveal>

          <Reveal className="journal__feature">
            <ArticleCard article={featured} feature />
          </Reveal>

          <div className="journal__row journal__row--two">
            {rest.slice(0, 2).map((article, index) => (
              <ArticleCard key={article.slug} article={article} delay={(index + 1) as 1 | 2} />
            ))}
          </div>

          <div className="journal__row journal__row--three">
            {rest.slice(2, 5).map((article, index) => (
              <ArticleCard key={article.slug} article={article} delay={(index + 1) as 1 | 2 | 3} />
            ))}
          </div>
        </div>
      </section>

      <section className="about" aria-labelledby="about-title">
        <div className="shell about__inner">
          <Reveal className="about__media frame frame--zoom">
            <img
              src="/images/about.jpg"
              alt="اشیای سرامیکی دست‌ساز و شاخه‌های خشک در فضایی آرام"
              loading="lazy"
            />
          </Reveal>

          <Reveal className="about__content" delay={1}>
            <span className="eyebrow">درباره ما</span>
            <h2 id="about-title" className="h2">
              درباره گالری هارش
            </h2>
            <p className="lede">
              ما باور داریم زیبایی خانه در جزئیاتی شکل می‌گیرد که با سلیقه، دقت و احساس انتخاب
              شده‌اند. اینجا فضایی است برای کشف ایده‌ها، شناخت اشیای دکوراتیو و الهام گرفتن از هنر
              زیباتر زندگی کردن.
            </p>
            <Link to="/philosophy" className="btn">
              بیشتر درباره ما
            </Link>
          </Reveal>
        </div>
      </section>

      <SearchBlock />
      <Newsletter />
    </>
  )
}
