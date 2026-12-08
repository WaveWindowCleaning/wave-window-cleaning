import { SITE } from '@/lib/site'

export default function LocalBusinessSchema() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: 'Wave Window Cleaning',
    url: SITE.url,
    telephone: SITE.phoneTel,
    email: 'info@cleanwavewindows.com',
    image: `${SITE.url}/logo.png`,
    logo: `${SITE.url}/logo.png`,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'St. George',
      addressRegion: 'UT',
      postalCode: '84790',
      addressCountry: 'US',
    },
    description:
      'Premium residential and commercial window cleaning in St. George, UT. Licensed, insured, and locally owned. Serving Santa Clara, Washington, Hurricane, Ivins, Bloomington, Little Valley, and Green Springs. Se Habla Español.',
    priceRange: '$$',
    knowsLanguage: ['en', 'es'],
    currenciesAccepted: 'USD',
    paymentAccepted: 'Cash, Credit Card, Zelle, Venmo',
    areaServed: [
      { '@type': 'City', name: 'St. George' },
      { '@type': 'City', name: 'Santa Clara' },
      { '@type': 'City', name: 'Washington' },
      { '@type': 'City', name: 'Hurricane' },
      { '@type': 'City', name: 'Ivins' },
      { '@type': 'City', name: 'Bloomington' },
      { '@type': 'City', name: 'Little Valley' },
      { '@type': 'City', name: 'Green Springs' },
      { '@type': 'City', name: 'Snow Canyon' },
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Window Cleaning Services',
      itemListElement: [
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Residential Window Cleaning' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Commercial Window Cleaning' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Screen Cleaning' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Hard Water Stain Removal' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Solar Panel Cleaning' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Gutter Cleaning' } },
      ],
    },
    // aggregateRating intentionally omitted: keep out until the count is kept in sync automatically.
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '08:00',
        closes: '18:00',
      },
    ],
    sameAs: [SITE.yelp, SITE.instagram],
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}
