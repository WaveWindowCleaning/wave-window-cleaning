import type { Metadata } from 'next'
import Link from 'next/link'
import SeoPage, { type SeoFaq } from '@/components/SeoPage'

export const metadata: Metadata = {
  title: 'Window Cleaning in Hurricane, UT',
  description:
    'Window cleaning for Hurricane and La Verkin, Utah homes. Wind, red dust and hard water are no match for our pure-water method. Free quote.',
  alternates: { canonical: '/window-cleaning-hurricane-ut' },
}

const faqs: SeoFaq[] = [
  {
    q: 'Do you clean windows in La Verkin as well as Hurricane?',
    a: 'Yes. We serve Hurricane, La Verkin and the surrounding area. If you are not sure we reach you, call (435) 500-9720.',
  },
  {
    q: 'How do I get a quote for my Hurricane home?',
    a: 'Fill out our short online form or call us. Quotes are free, and we confirm your price before we start.',
  },
  {
    q: 'Do I need to be home during the cleaning?',
    a: 'Not for exterior-only cleaning, as long as we can get through any gates. Interior cleaning needs an adult 18 or older at home.',
  },
  {
    q: 'Can you clean my solar panels too?',
    a: 'Yes. We can clean your panels in the same visit as your windows. See our solar panel cleaning page for details.',
  },
  {
    q: 'How often should I clean my windows?',
    a: 'Many homeowners choose two to four times a year. Wind and dust can make windows look dirty again quickly, and a recurring plan keeps the schedule easy.',
  },
]

export default function Page() {
  return (
    <SeoPage
      path="/window-cleaning-hurricane-ut"
      h1="Window Cleaning in Hurricane and La Verkin, Utah"
      intro="Wave Window Cleaning serves Hurricane, La Verkin and the rest of the Hurricane Valley, about 20 miles from our St. George home base. Streak-free windows, a pure-water finish, and a free quote."
      heroImg="/photos/tall-windows-sun.jpg"
      heroAlt="Tall clean windows in the sun on a Utah home"
      faqs={faqs}
    >
      <h2>Wind, red dust and hard water</h2>
      <p>
        Hurricane and La Verkin sit close to the red cliffs, and the wind carries a lot of fine dust onto your glass. Add
        sprinkler overspray and our mineral-heavy water, and windows can look cloudy in a hurry. Rinsing with a hose usually
        just moves the dirt around and leaves new spots behind.
      </p>
      <p>
        We clean with purified water on a water-fed pole. Purified water has no minerals in it, so it dries clean, and it
        reaches second-story windows and tall picture windows without a ladder. The result is clear glass that stays
        clear longer.
      </p>

      <h2>Services for Hurricane Valley homes</h2>
      <ul>
        <li>Exterior and interior window cleaning, with tracks, frames and sills included on exterior cleans</li>
        <li>Screen cleaning</li>
        <li>
          <Link href="/solar-panel-cleaning">Solar panel cleaning</Link>, so your system keeps up with the sunshine
        </li>
        <li>
          <Link href="/hard-water-stain-removal">Hard water stain removal</Link> for sprinkler spots that will not wipe off
        </li>
        <li>Gutter cleaning, to clear leaves, needles and grit so rain drains away from your home</li>
      </ul>

      <h2>Gutters and monsoon season</h2>
      <p>
        When monsoon rain finally arrives, clogged gutters can push water over the edge and down your walls instead of
        away from the house. Leaves, needles and red-rock grit collect quickly. We can clear your gutters and downspouts
        during the same visit as your window cleaning, so the whole outside of the house gets taken care of at once.
      </p>

      <h2>What a visit looks like</h2>
      <p>
        We confirm your price before we begin and give you an estimated time window when we schedule, so you can plan
        around us. For exterior work you do not need to be home, as long as gates are unlocked. We clean top to bottom, wipe
        the tracks, frames and sills, and finish every window with a pure-water rinse. Most single-story homes take about 60
        to 90 minutes, and larger homes take longer.
      </p>

      <h2>How often should you clean?</h2>
      <p>
        Because of the wind and fine red dust in the valley, many Hurricane and La Verkin homeowners schedule two to four
        cleanings a year. A recurring plan means you do not have to remember. We just show up on a schedule that works for
        you.
      </p>

      <h2>Book one visit or a recurring plan</h2>
      <p>
        You can book a single cleaning, or choose a service plan with visits from once a year up to monthly. Plans are billed
        after each visit, you can cancel any time, and plan members get our 7-Day Weather Guarantee. If you would rather chat in
        Spanish, we are happy to: se habla español.
      </p>
      <p>
        Heading toward St. George? We also cover <Link href="/window-cleaning-washington-ut">Washington, Utah</Link>. See the
        full list of services on the <Link href="/">Wave Window Cleaning home page</Link>, or request your free quote
        below.
      </p>
    </SeoPage>
  )
}
