// Single source of truth for business facts used in metadata, schema and the sitemap.
// Visible UI still has the phone number written inline in a few components; keep those in sync.
export const SITE = {
  name: 'Wave Window Cleaning',
  url: 'https://www.cleanwavewindows.com',
  phoneDisplay: '(435) 500-9720',
  phoneTel: '+14355009720',
  email: 'info@cleanwavewindows.com',
  yelp: 'https://www.yelp.com/biz/wave-window-cleaning-st-george',
  instagram: 'https://www.instagram.com/cleanwavewindows',
} as const

// Business details shown on legal pages and the footer.
export const BUSINESS = {
  legalName: 'Claro Care LLC',
  dba: 'Wave Window Cleaning',
  location: 'St. George, Utah 84790',
  lastUpdated: 'October 28, 2026',
} as const
