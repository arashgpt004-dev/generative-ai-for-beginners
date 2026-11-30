import { Link } from 'react-router-dom'
import { Reveal, usePageTitle } from '../components/Reveal'
import { Newsletter } from '../components/Newsletter'

const blocks = [
  {
    number: '۰۱',
    title: 'سادگی، پیش از تزئین',
    body:
      'پیش از افزودن هر چیزی به فضا، از خود می‌پرسیم آیا لازم است. سادگی برای ما یعنی فضای کافی برای دیده شدنِ آن‌چه اهمیت دارد؛ نه خالی بودن، بلکه دقت در انتخاب.',
  },
  {
    number: '۰۲',
    title: 'متریال، به‌جای رنگ',
    body:
      'بیشتر زیبایی خانه از جنس و بافت می‌آید، نه از رنگ. سنگ، رس، چوب و کتان هر یک به‌گونه‌ای متفاوت با نور رفتار می‌کنند و همین تفاوت‌هاست که فضا را زنده نگه می‌دارد.',
  },
  {
    number: '۰۳',
    title: 'زمان، بخشی از طراحی',
    body:
      'شیء خوب با گذر زمان زیباتر می‌شود: چوب تیره‌تر، سرامیک گرم‌تر و سنگ صیقلی‌تر. ما اشیایی را انتخاب می‌کنیم که پیری برایشان نقص نباشد، بخشی از روایتشان باشد.',
  },
]

export function Philosophy() {
  usePageTitle('فلسفه ما')

  return (
    <div className="page">
      <section className="cover">
        <div className="cover__media">
          <img
            src="/images/philosophy.jpg"
            alt="فضای آرام با دیوار گچی، گلدان سنگی و نور طبیعی"
          />
        </div>
        <div className="cover__scrim" aria-hidden="true" />
        <div className="shell">
          <Reveal className="cover__content">
            <span className="eyebrow">فلسفه ما</span>
            <h1 className="cover__title">زیبایی، در جزئیاتی که انتخاب می‌کنیم</h1>
          </Reveal>
        </div>
      </section>

      <div className="shell section">
        <Reveal className="textpage">
          <p className="lede">
            ما باور داریم زیبایی خانه در جزئیاتی شکل می‌گیرد که با سلیقه، دقت و احساس انتخاب
            شده‌اند. اینجا فضایی است برای کشف ایده‌ها، شناخت اشیای دکوراتیو و الهام گرفتن از هنر
            زیباتر زندگی کردن.
          </p>
          <p>
            گالری هارش از یک پرسش ساده آغاز شد: چرا بعضی فضاها آرام‌اند و بعضی نه؟ پاسخ، در
            تعداد اشیا نبود؛ در هماهنگی آن‌ها بود. در اینکه هر شیء بداند چرا آنجاست.
          </p>
          <p>
            ما به‌جای دنبال کردن فصل‌های فروش، به دنبال اشیایی هستیم که سال‌ها بمانند: کاسه‌ای که
            رد دست سازنده‌اش را دارد، گلدانی که با یک شاخهٔ خشک کامل می‌شود، سینی چوبی که هر روز
            روی میز باشد.
          </p>
        </Reveal>
      </div>

      <div className="shell" style={{ paddingBottom: 'clamp(4rem, 8vw, 8rem)' }}>
        <div className="philosophy__blocks">
          {blocks.map((block, index) => (
            <Reveal key={block.number} className="philosophy__block" delay={((index % 3) + 1) as 1 | 2 | 3}>
              <span className="philosophy__number">{block.number}</span>
              <div>
                <h2 className="h3">{block.title}</h2>
                <p>{block.body}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="empty" style={{ justifyItems: 'start', paddingTop: 'clamp(2.5rem, 5vw, 4rem)' }}>
          <p className="lede">اگر این نگاه با سلیقهٔ شما هم‌راستاست، از مجموعه‌ها شروع کنید.</p>
          <Link to="/collections" className="btn">
            مشاهدهٔ مجموعه‌ها
          </Link>
        </Reveal>
      </div>

      <Newsletter />
    </div>
  )
}
