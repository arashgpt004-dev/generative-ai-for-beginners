export const site = {
  brand: 'گالری هارش',
  brandLatin: 'GALLERY HARSH',
  slogan: 'زیبایی در جزئیات خانه است',
  tagline: 'هنر زیباتر زندگی کردن',
  nav: [
    { label: 'صفحه اصلی', to: '/' },
    { label: 'مجموعه‌ها', to: '/collections' },
    { label: 'فلسفه ما', to: '/philosophy' },
    { label: 'مجله', to: '/journal' },
    { label: 'تماس با ما', to: '/contact' },
  ],
  footerLinks: [
    { label: 'درباره ما', to: '/philosophy' },
    { label: 'مجله', to: '/journal' },
    { label: 'مجموعه‌ها', to: '/collections' },
    { label: 'تماس با ما', to: '/contact' },
    { label: 'حریم خصوصی', to: '/privacy' },
    { label: 'قوانین و مقررات', to: '/terms' },
  ],
  social: [
    { label: 'اینستاگرام', href: 'https://instagram.com', icon: 'instagram' },
    { label: 'پینترست', href: 'https://pinterest.com', icon: 'pinterest' },
    { label: 'ایمیل', href: 'mailto:info@galleryharsh.com', icon: 'mail' },
  ],
  contact: {
    email: 'info@galleryharsh.com',
    phone: '۰۲۱ ۸۸۷۷ ۶۶۵۵',
    address: 'تهران، خیابان ولیعصر، گالری هارش',
    hours: 'شنبه تا پنجشنبه، ۱۰ صبح تا ۷ عصر',
  },
  popularSearches: [
    'دکوراسیون مینیمال',
    'اکسسوری خانه',
    'گلدان دکوراتیو',
    'ظروف سرامیکی',
    'چیدمان پذیرایی',
  ],
}

export type Site = typeof site
