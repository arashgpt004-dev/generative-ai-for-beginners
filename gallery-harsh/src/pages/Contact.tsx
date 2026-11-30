import { useState, type FormEvent } from 'react'
import { site } from '../data/site'
import { Reveal, usePageTitle } from '../components/Reveal'

export function Contact() {
  usePageTitle('تماس با ما')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const subject = encodeURIComponent(`پیام از وب‌سایت — ${name}`)
    const body = encodeURIComponent(`${message}\n\n${name}\n${email}`)
    window.location.href = `mailto:${site.contact.email}?subject=${subject}&body=${body}`
  }

  return (
    <div className="page section">
      <div className="shell">
        <Reveal className="page-head">
          <span className="eyebrow">تماس با ما</span>
          <h1 className="h2">گفت‌وگو را شروع کنیم</h1>
          <p className="lede">
            برای همکاری، مشاورهٔ چیدمان یا هر پرسشی دربارهٔ اشیا و مجموعه‌ها، خوشحال می‌شویم
            بشنویم.
          </p>
        </Reveal>

        <div className="contact__grid">
          <Reveal>
            <div className="contact__list">
              <div className="contact__item">
                <span className="contact__label">ایمیل</span>
                <a className="contact__value" href={`mailto:${site.contact.email}`}>
                  {site.contact.email}
                </a>
              </div>
              <div className="contact__item">
                <span className="contact__label">تلفن</span>
                <span className="contact__value contact__value--ltr">{site.contact.phone}</span>
              </div>
              <div className="contact__item">
                <span className="contact__label">نشانی</span>
                <span className="contact__value">{site.contact.address}</span>
              </div>
              <div className="contact__item">
                <span className="contact__label">ساعات بازدید</span>
                <span className="contact__value">{site.contact.hours}</span>
              </div>
            </div>
          </Reveal>

          <Reveal delay={1}>
            <form className="contact__form" onSubmit={onSubmit}>
              <div className="field">
                <label htmlFor="contact-name">نام</label>
                <input
                  id="contact-name"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  required
                  autoComplete="name"
                />
              </div>
              <div className="field">
                <label htmlFor="contact-email">ایمیل</label>
                <input
                  id="contact-email"
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  required
                  autoComplete="email"
                  dir="ltr"
                />
              </div>
              <div className="field">
                <label htmlFor="contact-message">پیام</label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  required
                />
              </div>
              <button type="submit" className="btn">
                ارسال پیام
              </button>
              <p className="form-note">پیام شما با برنامهٔ ایمیل شما ارسال می‌شود.</p>
            </form>
          </Reveal>
        </div>
      </div>
    </div>
  )
}
