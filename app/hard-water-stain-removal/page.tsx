import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import SeoPage, { type SeoFaq } from '@/components/SeoPage'

export const metadata: Metadata = {
  title: 'Hard Water Stain Removal in St. George, UT',
  description:
    'White spots from sprinklers on your windows? Learn why regular cleaning cannot fix hard water stains and how we remove them in St. George, Utah. Free quote.',
  alternates: { canonical: '/hard-water-stain-removal' },
}

const faqs: SeoFaq[] = [
  {
    q: 'Can hard water stains be removed from windows?',
    a: 'Light and moderate spotting usually responds well to proper removal. Glass that has been etched over many months may improve without fully clearing, and we will tell you what to expect before we start.',
  },
  {
    q: 'Why do my windows spot after the sprinklers run?',
    a: 'Sprinkler water here carries minerals. When it dries on the glass, the water evaporates and the minerals stay behind as white spots.',
  },
  {
    q: 'Will removal damage my glass?',
    a: 'Done properly it should not. Avoid razor blades and abrasive pads at home, since they can scratch coated or tempered glass.',
  },
  {
    q: 'How much does hard water stain removal cost?',
    a: 'It depends on the number of windows and how severe the staining is. Request a free quote and we will confirm your price before we start.',
  },
  {
    q: 'How do I stop the spots coming back?',
    a: 'Aim sprinkler heads away from the glass, keep up regular cleanings, and deal with new spots early before they bake on.',
  },
]

export default function Page() {
  return (
    <SeoPage
      path="/hard-water-stain-removal"
      h1="Hard Water Stain Removal in St. George, Utah"
      intro="Those chalky white spots on your windows after the sprinklers run are not ordinary dirt. Wave Window Cleaning removes hard water stains from homes across St. George, Washington, Hurricane, Santa Clara and Ivins."
      heroImg="/hardwater-after.png"
      heroAlt="Window after hard water stain removal in St. George, Utah"
      faqs={faqs}
    >
      <h2>What hard water spots really are</h2>
      <p>
        Southern Utah water is full of minerals. When sprinkler or irrigation water lands on a window and evaporates, the
        calcium and magnesium stay behind as a white, chalky spot. In our sun that happens fast, and the minerals bake onto the glass.
        Left alone for months, they can etch into the surface and become very hard to remove.
      </p>

      <figure className="grid grid-cols-2 gap-3 !mt-8">
        <div>
          <div className="relative aspect-[3/4] overflow-hidden rounded-2xl">
            <Image src="/hardwater-before.png" alt="Window covered in hard water spots before removal" fill sizes="(min-width: 768px) 360px, 50vw" className="object-cover" />
          </div>
          <figcaption className="mt-2 text-center text-sm text-muted">Before</figcaption>
        </div>
        <div>
          <div className="relative aspect-[3/4] overflow-hidden rounded-2xl">
            <Image src="/hardwater-after.png" alt="Same window clear after hard water stain removal" fill sizes="(min-width: 768px) 360px, 50vw" className="object-cover" />
          </div>
          <figcaption className="mt-2 text-center text-sm text-muted">After</figcaption>
        </div>
      </figure>

      <h2>Why regular cleaning does not fix them</h2>
      <p>
        Soap and a squeegee lift dirt. They do not dissolve minerals that have bonded to the glass, so a standard cleaning
        leaves the spots right where they were. Fixing them takes a dedicated removal process, followed by a pure-water rinse so
        the glass dries clear.
      </p>

      <h2>How we remove them</h2>
      <p>
        We start by checking how long the staining has been there and how severe it is. Light and moderate spotting usually
        responds well. If glass has been etched, we tell you honestly what to expect before we begin. Then we treat the glass,
        rinse it with purified water, and finish it streak-free. Screens can collect the same minerals, so ask us to{' '}
        clean them in the same visit.
      </p>

      <h2>Where hard water spots show up most</h2>
      <p>
        We see the worst staining on windows that face lawns, planters and flower beds, low windows along landscaping, and
        glass near the pool, where spray hits the same spot over and over. Sliding glass doors and shower-style windows
        collect their share too. If you can see a clear line where the spray stops, that is a hard water mark.
      </p>

      <h2>Can I try it myself?</h2>
      <p>
        You can test a small, hidden spot first. If light spotting does not budge with gentle wiping, stop there. Scrubbing
        harder risks scratching the glass, and that damage cannot be undone. Heavier or older staining is where a professional
        removal pays off, because we can treat the whole window evenly.
      </p>

      <h2>What it costs</h2>
      <p>
        Pricing depends on the number of windows and how severe the staining is, so we quote each home individually. Request
        a free quote, and we confirm your price before we start. Tell us if the spots are on every window or only a few, and
        whether the screens need attention too.
      </p>

      <h2>Stop them from coming back</h2>
      <ul>
        <li>Adjust sprinkler heads and drip lines so they do not spray the glass</li>
        <li>Keep up regular cleanings so minerals never get a chance to bake on</li>
        <li>Deal with new spots early, before they set</li>
        <li>Skip razor blades and abrasive pads, which can scratch coated or tempered glass</li>
      </ul>
      <p>
        We serve <Link href="/window-cleaning-washington-ut">Washington</Link> and{' '}
        <Link href="/window-cleaning-hurricane-ut">Hurricane</Link> too, and we also clean{' '}
        <Link href="/solar-panel-cleaning">solar panels</Link>, which collect the same spots. See all our services on the{' '}
        <Link href="/">Wave Window Cleaning home page</Link>, or request a free quote below.
      </p>
    </SeoPage>
  )
}
