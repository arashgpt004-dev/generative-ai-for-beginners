export type CategorySlug =
  | 'decorative-accessories'
  | 'ceramics'
  | 'vases-sculptures'
  | 'candles'
  | 'interior-styling'
  | 'natural-materials'
  | 'home-ideas'
  | 'buying-guide'

export type Category = {
  slug: CategorySlug
  title: string
  number: string
  intro: string
  cover: string
}

export const categories: Category[] = [
  {
    slug: 'decorative-accessories',
    title: 'اکسسوری دکوراتیو',
    number: '۰۱',
    intro:
      'اشیای کوچکی که به یک اتاق هویت می‌بخشند؛ از یک کاسهٔ دست‌ساز تا یک شیء چوبی ساده که با گذر زمان زیباتر می‌شود.',
    cover: '/images/cat-accessories.jpg',
  },
  {
    slug: 'ceramics',
    title: 'سرامیک و ظروف تزئینی',
    number: '۰۲',
    intro:
      'خاک، آب، آتش و دستِ هنرمند؛ روایتی از ظروفی که بافت و لعابشان هرگز تکراری نیست و ردِ ساخت را با خود دارند.',
    cover: '/images/cat-ceramics.jpg',
  },
  {
    slug: 'vases-sculptures',
    title: 'گلدان و مجسمه',
    number: '۰۳',
    intro:
      'فرم‌های ارگانیک و حجم‌های آرام؛ گلدان‌هایی که حتی بدون گل هم مجسمه‌ای در گوشهٔ خانه‌اند.',
    cover: '/images/cat-vases.jpg',
  },
  {
    slug: 'candles',
    title: 'شمع و شمعدان',
    number: '۰۴',
    intro:
      'نورِ آرام، گرمای ملایم و سکوتی که با یک شعله به اتاق می‌آید؛ شمعدان‌های مینیمال و شمع‌های دست‌ساز.',
    cover: '/images/cat-candles.jpg',
  },
  {
    slug: 'interior-styling',
    title: 'دکوراسیون و چیدمان',
    number: '۰۵',
    intro:
      'اصول چیدن، فاصله‌گذاری و ایجاد تعادل؛ آن‌چه یک فضا را از «مرتب» به «آرام» تبدیل می‌کند.',
    cover: '/images/cat-styling.jpg',
  },
  {
    slug: 'natural-materials',
    title: 'متریال و بافت‌های طبیعی',
    number: '۰۶',
    intro:
      'سنگ، چوب، کتان، رس و گچ؛ شناخت متریالی که به خانه گرما، عمق و حسِ لمس‌شدن می‌دهد.',
    cover: '/images/cat-materials.jpg',
  },
  {
    slug: 'home-ideas',
    title: 'ایده‌های خانه',
    number: '۰۷',
    intro:
      'پیشنهادهای کوچک برای فضاهای واقعی؛ از گوشهٔ مطالعه تا میز پذیرایی، برای خانه‌ای که در آن زندگی می‌شود.',
    cover: '/images/cat-ideas.jpg',
  },
  {
    slug: 'buying-guide',
    title: 'راهنمای انتخاب',
    number: '۰۸',
    intro:
      'پیش از انتخاب، چند پرسش ساده: اندازه، کاربرد، جنس و ماندگاری. راهنمایی برای خریدی که سال‌ها همراه شما می‌ماند.',
    cover: '/images/cat-guide.jpg',
  },
]

export const categoryBySlug = (slug: string) => categories.find((c) => c.slug === slug)
