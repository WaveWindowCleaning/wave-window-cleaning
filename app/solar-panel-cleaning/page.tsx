import type { Metadata } from 'next'
import Link from 'next/link'
import SeoPage, { type SeoFaq } from '@/components/SeoPage'

export const metadata: Metadata = {
  title: 'Solar Panel Cleaning in St. George, UT',
  description:
    'Dust and hard water spots can cut solar output. Safe pure-water solar panel cleaning in St. George, Washington, Hurricane, Santa Clara and Ivins. Free quote.',
  alternates: { canonical: '/solar-panel-cleaning' },
}

const faqs: SeoFaq[] = [
  {
    q: 'How much does solar panel cleaning cost in St. George?',
    a: 'It depends on how many panels you have and how dirty they are. Request a free quote and we will confirm your price before we start.',
  },
  {
    q: 'Will cleaning affect my solar warranty?',
    a: 'Most manufacturers allow cleaning with plain water and soft tools, which is how we work. We use no harsh chemicals, but check your warranty or ask your installer if you want to be sure.',
  },
  {
    q: 'How often should I have my panels cleaned?',
    a: 'Once or twice a year suits most homes here. Homes near construction, dirt roads or open desert, or with sprinkler overspray, may want more.',
  },
  {
    q: 'Do I need to be home?',
    a: 'Not for exterior work. Just make sure we can get through any gates and let us know about access.',
  },
  {
    q: 'Do you clean panels in Washington, Hurricane and Santa Clara?',
    a: 'Yes. We serve St. George, Washington, Hurricane, Santa Clara, Ivins and the surrounding area.',
  },
]

export default function Page() {
  return (
    <SeoPage
      path="/solar-panel-cleaning"
      h1="Solar Panel Cleaning in St. George, Utah"
      intro="Southern Utah gives your solar panels plenty of sun, and plenty of dust. Wave Window Cleaning cleans home solar systems across St. George, Washington, Hurricane, Santa Clara and Ivins with a gentle pure-water method."
      heroImg="/photos/solar-panels-red-rocks.jpg"
      heroAlt="Clean solar panels with red rocks in the background near St. George, Utah"
      faqs={faqs}
    >
      <h2>Why solar panels get dirty here</h2>
      <p>
        Washington County is dry, windy and dusty. Between desert dust, construction in our fast-growing neighborhoods,
        pollen and bird droppings, a film builds up on the glass. Sprinkler overspray and hard water do something worse: when the
        water evaporates it leaves behind calcium and magnesium spots that bake onto the panel in our sun.
      </p>
      <p>
        A dirty panel lets less light reach the cells, so your system can produce less than it should. Rain alone rarely
        solves it. A light desert shower often turns dust into muddy streaks and leaves mineral spots behind.
      </p>

      <h2>How we clean your panels safely</h2>
      <p>
        We use purified water on a water-fed pole with a soft brush. There are no harsh soaps or chemicals that can leave
        residue or streaks. Pure water has no minerals in it, so it dries clean without spotting, and we rinse thoroughly so
        nothing is left behind. Where we can, we clean in the morning, when the panels are cool.
      </p>

      <h2>How often should you clean them?</h2>
      <p>
        Most homes in our area do well with one or two cleanings a year. Spring, after pollen and wind season, and fall, after
        summer dust, is an easy rhythm to remember. If your solar app shows lower production than the same time last year on
        clear days, that is a good sign it is time.
      </p>

      <h2>Signs your panels need a cleaning</h2>
      <ul>
        <li>A visible film or haze when you look across the panels at an angle</li>
        <li>Bird droppings, pollen or leaves stuck to the glass</li>
        <li>White mineral spots left behind after the sprinklers run</li>
        <li>Lower production than the same time last year on clear days</li>
        <li>Dust streaks after a windstorm or a light monsoon shower</li>
      </ul>

      <h2>What to expect on cleaning day</h2>
      <p>
        When we schedule your visit we confirm an estimated time window, so you can plan your day. Exterior work does not
        require you to be home, as long as we can get through any gates. We clean the panels, rinse them well and leave the
        area tidy. Before we start, you will have a confirmed price, so there are no surprises.
      </p>

      <h2>Simple tips between cleanings</h2>
      <p>
        Keep sprinkler heads aimed away from the panels, since that spray is a common source of mineral spots. Do not
        spray cold water on panels that have been baking in the afternoon sun, and please do not climb on the roof to scrub
        them yourself. Abrasive pads and harsh cleaners can damage the glass coating. If you want to track the benefit,
        compare your production on a clear day before and after a cleaning.
      </p>

      <h2>Bundle it with your windows</h2>
      <p>
        If you are already booking a window cleaning, ask us to add your panels so it all happens in one visit. Spots on your
        glass from sprinklers are a related problem, and we cover that on our{' '}
        <Link href="/hard-water-stain-removal">hard water stain removal</Link> page. We also serve{' '}
        <Link href="/window-cleaning-washington-ut">Washington</Link> and{' '}
        <Link href="/window-cleaning-hurricane-ut">Hurricane</Link>. Browse everything{' '}
        <Link href="/">Wave Window Cleaning</Link> offers, or request your free quote below.
      </p>
    </SeoPage>
  )
}
