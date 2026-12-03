import { cities, cityFaqs, faq, founder, pricing, schools, site } from '../content'
import { findGuide, guides } from '../content-guides'

// One source of truth for per-route SEO. The Worker uses this to write the
// <title>, meta description, canonical, social image and JSON-LD into the
// served HTML, so every URL ships correct head tags even before the app runs.
// The prerender script and the sitemap both read the same route list.
export type RouteMeta = {
  title: string
  description: string
  canonical: string
  jsonLd: unknown[]
  noindex?: boolean
  ogImage?: string
  ogImageAlt?: string
}

const OG = {
  brand: `${site.url}/claryfi-brand.png`,
  clarity: `${site.url}/og/clarity.jpg`,
  city: `${site.url}/og/city.jpg`,
  guide: `${site.url}/og/guide.jpg`,
}

const business = {
  '@type': ['ProfessionalService', 'LocalBusiness'],
  '@id': `${site.url}/#business`,
  name: 'ClaryFi',
  url: `${site.url}/`,
  image: `${site.url}/claryfi-brand.png`,
  logo: `${site.url}/claryfi-brand.png`,
  description:
    'Online career guidance, career counselling and career roadmap planning for students, graduates and working professionals in Kerala.',
  telephone: '+91 75106 23028',
  email: site.email,
  priceRange: '₹99–₹1,499',
  currenciesAccepted: 'INR',
  paymentAccepted: 'UPI, Credit Card, Debit Card',
  areaServed: [
    { '@type': 'State', name: 'Kerala' },
    ...cities.items.map((city) => ({ '@type': 'City', name: city.name })),
  ],
  serviceType: [
    'Career Guidance',
    'Career Counselling',
    'Career Roadmap Planning',
    'Skill Gap Analysis',
    'School career guidance programmes',
  ],
  sameAs: [site.linkedin, site.instagram, site.facebook],
}

// Only emitted once a real name, bio and credentials are in content.ts.
const person =
  founder.name && founder.bio
    ? {
        '@type': 'Person',
        '@id': `${site.url}/#counsellor`,
        name: founder.name,
        jobTitle: founder.role,
        description: founder.bio,
        image: founder.photo || undefined,
        knowsLanguage: ['ml', 'en'],
        worksFor: { '@id': `${site.url}/#business` },
        hasCredential: founder.credentials.length > 0 ? founder.credentials : undefined,
        areaServed: { '@type': 'State', name: 'Kerala' },
      }
    : null

const website = {
  '@type': 'WebSite',
  '@id': `${site.url}/#website`,
  url: `${site.url}/`,
  name: 'ClaryFi',
  inLanguage: 'en-IN',
  publisher: { '@id': `${site.url}/#business` },
}

const offerCatalog = {
  '@type': 'OfferCatalog',
  name: 'Career guidance plans',
  itemListElement: pricing.tiers.map((tier) => ({
    '@type': 'Offer',
    name: tier.name,
    price: tier.price,
    priceCurrency: 'INR',
    description: tier.description,
    url: `${site.url}/career-clarity`,
  })),
}

const schoolFaq = schools.faq

const faqLd = (items: { q: string; a: string }[]) => ({
  '@type': 'FAQPage',
  mainEntity: items.map((item) => ({
    '@type': 'Question',
    name: item.q,
    acceptedAnswer: { '@type': 'Answer', text: item.a },
  })),
})

const breadcrumb = (trail: { name: string; path: string }[]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: trail.map((item, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: item.name,
    item: `${site.url}${item.path}`,
  })),
})

export function normalizePath(pathname: string): string {
  const trimmed = pathname.replace(/\/+$/, '').replace(/\.html$/, '')
  return trimmed === '' ? '/' : trimmed
}

export function findCity(pathname: string) {
  const clean = normalizePath(pathname).replace(/^\//, '')
  return cities.items.find((city) => city.slug === clean)
}

export function findGuidePath(pathname: string) {
  const clean = normalizePath(pathname)
  if (!clean.startsWith('/guides/')) return undefined
  return findGuide(clean.slice('/guides/'.length))
}

// Every indexable URL, used by the sitemap generated at build time.
export const sitemapRoutes: { path: string; priority: number; changefreq: string; lastmod: string }[] = [
  { path: '/', priority: 1, changefreq: 'weekly', lastmod: '2026-12-03' },
  { path: '/career-clarity', priority: 0.9, changefreq: 'monthly', lastmod: '2026-12-03' },
  { path: '/plan-finder', priority: 0.8, changefreq: 'monthly', lastmod: '2026-12-03' },
  { path: '/career-guidance-kerala', priority: 0.8, changefreq: 'monthly', lastmod: '2026-12-03' },
  ...cities.items.map((city) => ({ path: `/${city.slug}`, priority: 0.8, changefreq: 'monthly', lastmod: '2026-12-03' })),
  { path: '/guides', priority: 0.7, changefreq: 'monthly', lastmod: '2026-12-03' },
  ...guides.map((guide) => ({
    path: `/guides/${guide.slug}`,
    priority: 0.7,
    changefreq: 'monthly',
    lastmod: guide.updated,
  })),
  { path: '/malayalam', priority: 0.6, changefreq: 'monthly', lastmod: '2026-12-03' },
  { path: '/schools', priority: 0.6, changefreq: 'monthly', lastmod: '2026-12-03' },
  { path: '/privacy', priority: 0.3, changefreq: 'yearly', lastmod: '2026-12-03' },
  { path: '/terms', priority: 0.3, changefreq: 'yearly', lastmod: '2026-12-03' },
]

export function metaFor(pathname: string): RouteMeta {
  const path = normalizePath(pathname)
  const city = findCity(path)
  const guide = findGuidePath(path)

  if (city) {
    return {
      title: `Career Guidance in ${city.name} | Online Career Counselling | ClaryFi`,
      description: `Online career counselling in ${city.name} for students, graduates and professionals. 1-on-1 sessions from ₹99, a written career roadmap and skill-gap planning. Book online.`,
      canonical: `${site.url}/${city.slug}`,
      ogImage: OG.city,
      ogImageAlt: `Career guidance in ${city.name}`,
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@graph': [
            { ...business, areaServed: [{ '@type': 'City', name: city.name }] },
            ...(person ? [person] : []),
            {
              '@type': 'Service',
              name: `Career guidance in ${city.name}`,
              provider: { '@id': `${site.url}/#business` },
              areaServed: { '@type': 'City', name: city.name },
              description: city.text,
              offers: offerCatalog,
            },
            breadcrumb([
              { name: 'Home', path: '/' },
              { name: 'Kerala', path: '/career-guidance-kerala' },
              { name: city.name, path: `/${city.slug}` },
            ]),
            faqLd(cityFaqs),
          ],
        },
      ],
    }
  }

  if (guide) {
    return {
      title: guide.title,
      description: guide.description,
      canonical: `${site.url}/guides/${guide.slug}`,
      ogImage: OG.guide,
      ogImageAlt: guide.h1,
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'Article',
              headline: guide.h1,
              description: guide.description,
              datePublished: guide.updated,
              dateModified: guide.updated,
              inLanguage: 'en-IN',
              mainEntityOfPage: `${site.url}/guides/${guide.slug}`,
              author: founder.name
                ? { '@type': 'Person', name: founder.name }
                : { '@type': 'Organization', name: 'ClaryFi' },
              publisher: { '@id': `${site.url}/#business` },
              about: { '@type': 'Thing', name: 'Career guidance in Kerala' },
            },
            breadcrumb([
              { name: 'Home', path: '/' },
              { name: 'Guides', path: '/guides' },
              { name: guide.h1, path: `/guides/${guide.slug}` },
            ]),
            faqLd(guide.faq),
          ],
        },
      ],
    }
  }

  switch (path) {
    case '/':
      return {
        title: 'Online Career Guidance in Kerala | Career Counselling | ClaryFi',
        description:
          'Personalised online career guidance in Kerala for students, graduates and professionals. 1-on-1 counselling from ₹99 with a written career roadmap and skill-gap plan.',
        canonical: `${site.url}/`,
        jsonLd: [
          {
            '@context': 'https://schema.org',
            '@graph': [
              business,
              ...(person ? [person] : []),
              website,
              offerCatalog,
              faqLd(faq.items),
            ],
          },
        ],
      }
    case '/career-clarity':
      return {
        title: 'Career Clarity Session – ₹99 Online Career Counselling | ClaryFi',
        description:
          'Book a 45-minute 1-on-1 career clarity session for ₹99. Personalised guidance and next steps for students, graduates and professionals in Kerala. Online, no commitment.',
        canonical: `${site.url}/career-clarity`,
        ogImage: OG.clarity,
        ogImageAlt: 'ClaryFi ₹99 career clarity session',
        jsonLd: [
          {
            '@context': 'https://schema.org',
            '@graph': [
              business,
              ...(person ? [person] : []),
              {
                '@type': 'Service',
                name: 'Career Clarity Session',
                serviceType: 'Career counselling',
                provider: { '@id': `${site.url}/#business` },
                areaServed: { '@type': 'State', name: 'Kerala' },
                offers: offerCatalog,
              },
              breadcrumb([
                { name: 'Home', path: '/' },
                { name: 'Career Clarity Session', path: '/career-clarity' },
              ]),
              faqLd(faq.items.slice(0, 5)),
            ],
          },
        ],
      }
    case '/plan-finder':
      return {
        title: 'Which Career Guidance Plan Fits You? | ClaryFi Plan Finder',
        description:
          'Answer five questions and get an honest recommendation between the ₹99 Career Clarity session, the ₹599 Blueprint and the ₹1,499 Career Launch programme.',
        canonical: `${site.url}/plan-finder`,
        ogImage: OG.clarity,
        ogImageAlt: 'ClaryFi plan finder',
        jsonLd: [
          {
            '@context': 'https://schema.org',
            '@graph': [
              business,
              {
                '@type': 'WebPage',
                name: 'ClaryFi plan finder',
                url: `${site.url}/plan-finder`,
                isPartOf: { '@id': `${site.url}/#website` },
              },
              breadcrumb([
                { name: 'Home', path: '/' },
                { name: 'Plan finder', path: '/plan-finder' },
              ]),
              offerCatalog,
            ],
          },
        ],
      }
    case '/career-guidance-kerala':
      return {
        title: 'Career Guidance in Kerala – All 14 Districts | ClaryFi',
        description:
          'Online career guidance across all 14 districts of Kerala. Career counselling for students, graduates and professionals, with sessions from ₹99 and a written roadmap.',
        canonical: `${site.url}/career-guidance-kerala`,
        jsonLd: [
          {
            '@context': 'https://schema.org',
            '@graph': [
              business,
              breadcrumb([
                { name: 'Home', path: '/' },
                { name: 'Career guidance in Kerala', path: '/career-guidance-kerala' },
              ]),
              faqLd(faq.items.slice(0, 5)),
            ],
          },
        ],
      }
    case '/guides':
      return {
        title: 'Career Guides for Kerala Students & Graduates | ClaryFi',
        description:
          'Practical guides on Plus Two stream selection, the KEAM, NEET and CUET timeline, and what entry-level jobs in Kerala actually pay.',
        canonical: `${site.url}/guides`,
        ogImage: OG.guide,
        ogImageAlt: 'ClaryFi career guides',
        jsonLd: [
          {
            '@context': 'https://schema.org',
            '@graph': [
              business,
              breadcrumb([
                { name: 'Home', path: '/' },
                { name: 'Guides', path: '/guides' },
              ]),
              {
                '@type': 'CollectionPage',
                name: 'Career guides',
                url: `${site.url}/guides`,
                hasPart: guides.map((guide) => ({
                  '@type': 'Article',
                  headline: guide.h1,
                  url: `${site.url}/guides/${guide.slug}`,
                })),
              },
            ],
          },
        ],
      }
    case '/malayalam':
      return {
        title: 'കരിയർ ഗൈഡൻസ് മലയാളത്തിൽ | ClaryFi',
        description:
          'മക്കളുടെ കരിയർ തിരഞ്ഞെടുപ്പിന് മാതാപിതാക്കൾക്കുള്ള വ്യക്തമായ വിവരങ്ങൾ. ഓൺലൈൻ കരിയർ കൗൺസിലിംഗ്, ₹99 മുതൽ.',
        canonical: `${site.url}/malayalam`,
        jsonLd: [
          {
            '@context': 'https://schema.org',
            '@graph': [
              business,
              {
                '@type': 'WebPage',
                name: 'കരിയർ ഗൈഡൻസ് — മാതാപിതാക്കൾക്ക്',
                url: `${site.url}/malayalam`,
                inLanguage: 'ml-IN',
                isPartOf: { '@id': `${site.url}/#website` },
              },
              breadcrumb([
                { name: 'Home', path: '/' },
                { name: 'മലയാളം', path: '/malayalam' },
              ]),
            ],
          },
        ],
      }
    case '/schools':
      return {
        title: 'Career Guidance Programmes for Schools & Colleges in Kerala | ClaryFi',
        description:
          'Batch stream-guidance sessions, parent evenings, on-campus counselling days and placement readiness programmes for schools and colleges across Kerala.',
        canonical: `${site.url}/schools`,
        jsonLd: [
          {
            '@context': 'https://schema.org',
            '@graph': [
              business,
              {
                '@type': 'Service',
                name: 'Career guidance programmes for schools and colleges',
                provider: { '@id': `${site.url}/#business` },
                areaServed: { '@type': 'State', name: 'Kerala' },
                audience: { '@type': 'EducationalAudience', educationalRole: 'student' },
                description:
                  'Batch stream guidance, parent sessions, on-campus individual counselling and placement readiness for institutions in Kerala.',
              },
              breadcrumb([
                { name: 'Home', path: '/' },
                { name: 'For schools', path: '/schools' },
              ]),
              faqLd(schoolFaq),
            ],
          },
        ],
      }
    case '/privacy':
      return {
        title: 'Privacy Policy | ClaryFi Career Guidance',
        description:
          'How ClaryFi collects, uses and protects the details you share when booking online career guidance or counselling sessions in Kerala.',
        canonical: `${site.url}/privacy`,
        jsonLd: [
          {
            '@context': 'https://schema.org',
            '@type': 'WebPage',
            name: 'Privacy Policy',
            url: `${site.url}/privacy`,
            isPartOf: { '@id': `${site.url}/#website` },
          },
        ],
      }
    case '/terms':
      return {
        title: 'Terms & Conditions | ClaryFi Career Guidance',
        description:
          'The terms that apply to ClaryFi career guidance sessions: fees, rescheduling, the nature of our services and what we do not guarantee.',
        canonical: `${site.url}/terms`,
        jsonLd: [
          {
            '@context': 'https://schema.org',
            '@type': 'WebPage',
            name: 'Terms & Conditions',
            url: `${site.url}/terms`,
            isPartOf: { '@id': `${site.url}/#website` },
          },
        ],
      }
    default:
      return {
        title: 'Page not found | ClaryFi',
        description: 'The page you were looking for has moved. Explore ClaryFi career guidance plans and Kerala city pages.',
        canonical: `${site.url}/`,
        noindex: true,
        jsonLd: [],
      }
  }
}
