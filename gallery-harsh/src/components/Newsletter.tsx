import { useState, type FormEvent } from 'react'

export function Newsletter() {
  const [email, setEmail] = useState('')
  const [done, setDone] = useState(false)

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!email.includes('@')) return
    setDone(true)
  }

  return (
    <section className="newsletter" aria-labelledby="newsletter-title">
      <div className="shell">
        <div className="newsletter__inner">
          <span className="eyebrow eyebrow--plain">خبرنامه</span>
          <h2 id="newsletter-title" className="h2">
            همراه زیبایی باشید
          </h2>
          <p className="lede">
            برای دریافت ایده‌ها، مطالب تازه و الهام‌های جدید در دنیای دکوراسیون عضو خبرنامه ما شوید.
          </p>

          {done ? (
            <p className="form-note" role="status">
              ممنون که همراه ما هستید. اولین نامهٔ هارش به‌زودی برایتان فرستاده می‌شود.
            </p>
          ) : (
            <form className="newsletter__form" onSubmit={onSubmit}>
              <input
                type="email"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="آدرس ایمیل شما"
                aria-label="آدرس ایمیل شما"
              />
              <button type="submit" className="newsletter__submit">
                عضویت
              </button>
            </form>
          )}

          <span className="newsletter__note">فقط چند نامه در ماه؛ بدون هیچ تبلیغی.</span>
        </div>
      </div>
    </section>
  )
}
