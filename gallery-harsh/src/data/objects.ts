export type DecorObject = {
  slug: string
  name: string
  caption: string
  image: string
  // Prepared for the future store: these stay empty in the editorial phase.
  price?: number | null
  sku?: string | null
}

export const objects: DecorObject[] = [
  {
    slug: 'ceramic-bowls',
    name: 'کاسه‌های سرامیکی',
    caption: 'خاک رس، لعاب مات و فرمی که در دست جا می‌شود.',
    image: '/images/object-bowl.jpg',
    price: null,
    sku: null,
  },
  {
    slug: 'stone-vases',
    name: 'گلدان‌های سنگی',
    caption: 'حجمی آرام از سنگ، با سطحی خنک و بافتی طبیعی.',
    image: '/images/object-vase.jpg',
    price: null,
    sku: null,
  },
  {
    slug: 'handmade-dishes',
    name: 'ظروف دست‌ساز',
    caption: 'ردِ انگشتان هنرمند بر سطح ظرف، همچنان پیداست.',
    image: '/images/object-dish.jpg',
    price: null,
    sku: null,
  },
  {
    slug: 'minimal-candle-holders',
    name: 'شمعدان‌های مینیمال',
    caption: 'نور، در ساده‌ترین فرم ممکن.',
    image: '/images/object-candle.jpg',
    price: null,
    sku: null,
  },
  {
    slug: 'decorative-trays',
    name: 'سینی‌های دکوراتیو',
    caption: 'چوب خام و خطوط آرام برای گردآوردن اشیای کوچک.',
    image: '/images/object-tray.jpg',
    price: null,
    sku: null,
  },
  {
    slug: 'art-sculptures',
    name: 'مجسمه‌های هنری',
    caption: 'فرم‌های ارگانیک برای سکوتِ گوشهٔ اتاق.',
    image: '/images/object-sculpture.jpg',
    price: null,
    sku: null,
  },
  {
    slug: 'wooden-accessories',
    name: 'اکسسوری‌های چوبی',
    caption: 'گرمای چوب در جزئیات روزمره.',
    image: '/images/object-wood.jpg',
    price: null,
    sku: null,
  },
  {
    slug: 'decorative-vessels',
    name: 'ظروف تزئینی',
    caption: 'بافت‌های طبیعی و رنگ‌های خاکی، بدون هیچ تزئین اضافه.',
    image: '/images/object-vessel.jpg',
    price: null,
    sku: null,
  },
]
