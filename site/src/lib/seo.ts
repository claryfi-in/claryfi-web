import { cities, cityFaqs, faq, pricing, site } from '../content'

// One source of truth for per-route SEO. The Worker uses this to write the
// <title>, meta description, canonical and JSON-LD into the served HTML, so
// every URL ships correct head tags even before the app renders.
export type RouteMeta = {
  title: string
  description: string
  canonical: string
  jsonLd: unknown[]
  noindex?: boolean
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
  serviceType: ['Career Guidance', 'Career Counselling', 'Career Roadmap Planning', 'Skill Gap Analysis'],
  sameAs: [site.linkedin, site.instagram, site.facebook],
}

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

export function metaFor(pathname: string): RouteMeta {
  const path = normalizePath(pathname)
  const city = findCity(path)

  if (city) {
    return {
      title: `Career Guidance in ${city.name} | Online Career Counselling | ClaryFi`,
      description: `Online career counselling in ${city.name} for students, graduates and professionals. 1-on-1 sessions from ₹99, a written career roadmap and skill-gap planning. Book online.`,
      canonical: `${site.url}/${city.slug}`,
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@graph': [
            { ...business, areaServed: [{ '@type': 'City', name: city.name }] },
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
            '@graph': [business, website, { ...offerCatalog, '@type': 'OfferCatalog' }, faqLd(faq.items)],
          },
        ],
      }
    case '/career-clarity':
      return {
        title: 'Career Clarity Session – ₹99 Online Career Counselling | ClaryFi',
        description:
          'Book a 45-minute 1-on-1 career clarity session for ₹99. Personalised guidance and next steps for students, graduates and professionals in Kerala. Online, no commitment.',
        canonical: `${site.url}/career-clarity`,
        jsonLd: [
          {
            '@context': 'https://schema.org',
            '@graph': [
              business,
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
