import type { Metadata } from 'next'
import Link from 'next/link'
import SeoPage, { type SeoFaq } from '@/components/SeoPage'

export const metadata: Metadata = {
  title: 'Window Cleaning in Washington, UT',
  description:
    'Streak-free window cleaning for Washington, Utah homes, from Green Springs to Coral Canyon and Washington Fields. Pure-water finish, free quote.',
  alternates: { canonical: '/window-cleaning-washington-ut' },
}

const faqs: SeoFaq[] = [
  {
    q: 'How much does window cleaning cost in Washington, UT?',
    a: 'Single-story homes with 10 to 15 windows have often fallen in the $120 to $180 range, but every property is different. Two-story homes and larger properties are quoted individually, and we confirm your price before we start.',
  },
  {
    q: 'Do you serve Green Springs, Coral Canyon and Washington Fields?',
    a: 'Yes. We serve all of Washington City and nearby neighborhoods. Not sure we reach you? Call (435) 500-9720.',
  },
  {
    q: 'Do I need to be home?',
    a: 'For exterior-only cleaning you do not. Just make sure gates are unlocked. For interior cleaning, an adult 18 or older needs to be home.',
  },
  {
    q: 'What is the 7-Day Weather Guarantee?',
    a: 'Service plan members get it. If it rains within 7 days of a plan visit and spots the exterior glass, we come back and re-clean the exterior windows at no charge.',
  },
  {
    q: 'Can you also do screens and gutters?',
    a: 'Yes. We clean screens and gutters, and you can add either to a window cleaning so it is one visit.',
  },
]

export default function Page() {
  return (
    <SeoPage
      path="/window-cleaning-washington-ut"
      h1="Window Cleaning in Washington, Utah"
      intro="Wave Window Cleaning is based in St. George and serves Washington City homeowners, from Green Springs and Coral Canyon to Washington Fields. Streak-free glass with a pure-water finish, and a free quote."
      heroImg="/photos/patio-windows.jpg"
      heroAlt="Clean patio windows on a Washington, Utah home"
      faqs={faqs}
    >
      <h2>Windows that take a beating in the desert</h2>
      <p>
        Many Washington homes have big windows to take in the red-rock views, and those windows catch everything: wind-blown
        dust, construction dirt from nearby building, and spots from sprinklers that hit the glass. Our water is mineral-heavy, so
        when sprinkler water dries on a window it leaves a stubborn haze that ordinary cleaning does not fix.
      </p>
      <p>
        We clean with purified water, which has no minerals in it and dries without spotting. That is how we get an
        even, streak-free finish, even on tall windows that are hard to reach.
      </p>

      <h2>What is included</h2>
      <ul>
        <li>Exterior window cleaning, with tracks, frames and sills included</li>
        <li>Interior window cleaning when you want it</li>
        <li>Screen cleaning</li>
        <li>
          <Link href="/hard-water-stain-removal">Hard water stain removal</Link>
        </li>
        <li>
          <Link href="/solar-panel-cleaning">Solar panel cleaning</Link>
        </li>
        <li>Gutter cleaning, added to any visit</li>
      </ul>

      <h2>Neighborhoods we serve in Washington</h2>
      <p>
        We clean homes throughout Washington City, including Green Springs, Coral Canyon and Washington Fields, as well as
        the newer subdivisions growing around them. If your street is not on that list, there is a good chance we still
        reach you, so just ask.
      </p>

      <h2>How often should you clean your windows?</h2>
      <p>
        Many Washington homeowners choose two to four cleanings a year. Spring is popular after the wind and pollen, fall is
        a good reset after the summer monsoon, and a pre-holiday cleaning makes the house look its best for guests. Homes with
        sprinklers close to the glass, or big south-facing windows, often benefit from more frequent visits.
      </p>

      <h2>What a visit looks like</h2>
      <p>
        We confirm your price before we begin and give you an estimated time window when we schedule. Our technicians
        clean from the top down, then wipe the tracks, frames and sills on exterior cleans, and finish the glass with a
        pure-water rinse. Most single-story homes take about 60 to 90 minutes. One-time cleanings are covered by our 100%
        Satisfaction Guarantee, and if something is not right, tell us and we will make it right.
      </p>

      <h2>Easy to book, easy to keep up</h2>
      <p>
        We are just down the freeway from St. George, so Washington visits are easy to schedule. You can book a one-time
        cleaning, or set up a service plan that runs from an annual cleaning up to monthly visits. Plans are billed after each
        visit and you can cancel any time. Plan members also get our 7-Day Weather Guarantee.
      </p>
      <p>
        Over in Hurricane or La Verkin? See our page for{' '}
        <Link href="/window-cleaning-hurricane-ut">window cleaning in Hurricane</Link>. You can also see everything{' '}
        <Link href="/">Wave Window Cleaning</Link> does on our home page, or ask for your free quote below. We are happy to
        handle your estimate and booking in Spanish, too.
      </p>
    </SeoPage>
  )
}
