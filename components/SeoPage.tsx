import Link from 'next/link'
import Image from 'next/image'
import { Phone, ArrowRight, ShieldCheck, Languages } from 'lucide-react'
import { SITE } from '@/lib/site'
import Footer from '@/components/Footer'

export type SeoFaq = { q: string; a: string }

export const SEO_PAGES = [
  { href: '/solar-panel-cleaning', label: 'Solar panel cleaning in St. George' },
  { href: '/window-cleaning-washington-ut', label: 'Window cleaning in Washington, UT' },
  { href: '/window-cleaning-hurricane-ut', label: 'Window cleaning in Hurricane & La Verkin' },
  { href: '/hard-water-stain-removal', label: 'Hard water stain removal' },
] as const

export default function SeoPage({
  path,
  h1,
  intro,
  heroImg,
  heroAlt,
  faqs,
  children,
}: {
  path: (typeof SEO_PAGES)[number]['href']
  h1: string
  intro: string
  heroImg: string
  heroAlt: string
  faqs: SeoFaq[]
  children: React.ReactNode
}) {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  }
  const related = SEO_PAGES.filter((p) => p.href !== path)

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <header className="bg-brand-navy px-4 py-3.5">
        <div className="max-w-5xl mx-auto flex items-center justify-between gap-4">
          <Link href="/" aria-label="Wave Window Cleaning home">
            <Image src="/logo.png" alt="Wave Window Cleaning" width={120} height={38} className="h-9 w-auto brightness-200" />
          </Link>
          <div className="flex items-center gap-4">
            <a href={`tel:${SITE.phoneTel}`} className="hidden sm:flex items-center gap-2 text-white text-sm font-medium hover:underline">
              <Phone size={15} aria-hidden="true" />
              {SITE.phoneDisplay}
            </a>
            <Link href="/quote" className="bg-white text-brand-navy text-sm font-bold px-5 py-2.5 rounded-full hover:-translate-y-0.5 transition">
              Get a free quote
            </Link>
          </div>
        </div>
      </header>

      <main id="main">
        <section className="relative overflow-hidden bg-brand-navy">
          <Image src={heroImg} alt={heroAlt} fill priority sizes="100vw" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0F2535]/95 via-[#0F2535]/80 to-[#0F2535]/60" />
          <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-2 mb-6 text-white text-sm font-semibold">
              <Languages size={15} aria-hidden="true" />
              Se Habla Español
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white leading-[1.1] tracking-tight max-w-3xl">{h1}</h1>
            <p className="mt-5 text-lg text-white/85 leading-relaxed max-w-2xl">{intro}</p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <Link
                href="/quote"
                className="inline-flex items-center justify-center gap-2 bg-white text-brand-navy font-black text-base px-8 py-4 rounded-full shadow-2xl hover:-translate-y-0.5 transition"
              >
                Get a free quote <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <a
                href={`tel:${SITE.phoneTel}`}
                className="inline-flex items-center justify-center gap-2 bg-white/10 border border-white/40 text-white font-bold text-base px-8 py-4 rounded-full hover:bg-white/15 transition"
              >
                <Phone size={18} aria-hidden="true" />
                {SITE.phoneDisplay}
              </a>
            </div>
          </div>
        </section>

        <article className="bg-white py-14 lg:py-20">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 text-charcoal space-y-5 text-[15px] sm:text-base leading-relaxed [&_h2]:text-2xl [&_h2]:font-black [&_h2]:tracking-tight [&_h2]:mt-10 [&_h2]:mb-1 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:space-y-1.5 [&_a]:text-brand-navy [&_a]:underline [&_a]:underline-offset-4">
            {children}
          </div>
        </article>

        <section className="bg-surface py-14 lg:py-20">
          <div className="max-w-3xl mx-auto px-4 sm:px-6">
            <h2 className="text-center text-3xl font-black text-charcoal tracking-tight">Frequently asked questions</h2>
            <div className="mt-8 space-y-3">
              {faqs.map((f) => (
                <details key={f.q} className="group bg-white border border-gray-100 rounded-2xl shadow-sm">
                  <summary className="cursor-pointer list-none px-6 py-5 font-medium text-charcoal flex items-center justify-between gap-4">
                    {f.q}
                    <span className="text-brand-navy text-xl leading-none group-open:rotate-45 transition-transform" aria-hidden="true">+</span>
                  </summary>
                  <p className="px-6 pb-5 text-sm text-muted leading-relaxed border-t border-gray-100 pt-3">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white py-12 border-t border-gray-100">
          <div className="max-w-3xl mx-auto px-4 sm:px-6">
            <h2 className="text-xl font-black text-charcoal tracking-tight">More from Wave Window Cleaning</h2>
            <ul className="mt-4 grid sm:grid-cols-2 gap-x-6 gap-y-2 text-sm">
              <li>
                <Link href="/" className="font-medium text-brand-navy underline underline-offset-4">
                  Wave Window Cleaning home
                </Link>
              </li>
              {related.map((p) => (
                <li key={p.href}>
                  <Link href={p.href} className="font-medium text-brand-navy underline underline-offset-4">
                    {p.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="py-16 bg-navy-gradient text-center">
          <div className="max-w-2xl mx-auto px-4">
            <h2 className="text-3xl font-black text-white tracking-tight">Ready for a free quote?</h2>
            <p className="mt-3 text-white/75">It takes about a minute, and we confirm your price before we start.</p>
            <Link
              href="/quote"
              className="mt-7 inline-flex items-center justify-center gap-2 bg-white text-brand-navy font-black px-9 py-4 rounded-full shadow-2xl hover:-translate-y-0.5 transition"
            >
              Get a free quote <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <p className="mt-5 inline-flex items-center gap-2 text-white/75 text-sm">
              <ShieldCheck size={15} aria-hidden="true" /> Licensed &amp; insured · St. George, UT
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}
