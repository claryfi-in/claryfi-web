import type { ReactElement } from 'react'

import { cities } from './content'
import { normalizePath } from './lib/path'
import { Home } from './pages/Home'

// One loader per URL. Home is imported eagerly because it is the page most
// people land on; every other page is a dynamic import, so its components and
// copy are built into their own chunk and only downloaded when that route is
// opened. A phone that just reads the home page never pays for the city pages,
// the guides, the plan finder or the legal copy.
export type RouteLoader = () => Promise<ReactElement>

const notFound: RouteLoader = () =>
  import('./pages/NotFound').then(({ NotFound }) => <NotFound />)

export function routeFor(pathname: string): RouteLoader {
  const path = normalizePath(pathname)
  const city = cities.items.find((item) => `/${item.slug}` === path)

  if (city) {
    const others = cities.items.filter((item) => item.slug !== city.slug)
    return () => import('./pages/City').then(({ CityPage }) => <CityPage city={city} others={others} />)
  }

  if (path.startsWith('/guides/')) {
    const slug = path.slice('/guides/'.length)
    return async () => {
      const [{ findGuide }, { Guide }] = await Promise.all([
        import('./content-guides'),
        import('./pages/Guide'),
      ])
      const guide = findGuide(slug)
      if (guide) return <Guide guide={guide} />
      const { NotFound } = await import('./pages/NotFound')
      return <NotFound />
    }
  }

  switch (path) {
    case '/':
      return async () => <Home />
    case '/career-clarity':
      return () => import('./pages/CareerClarity').then(({ CareerClarity }) => <CareerClarity />)
    case '/plan-finder':
      return () => import('./pages/PlanFinder').then(({ PlanFinder }) => <PlanFinder />)
    case '/career-guidance-kerala':
      return () => import('./pages/Kerala').then(({ Kerala }) => <Kerala />)
    case '/guides':
      return () => import('./pages/Guides').then(({ Guides }) => <Guides />)
    case '/malayalam':
      return () => import('./pages/Malayalam').then(({ Malayalam }) => <Malayalam />)
    case '/schools':
      return () => import('./pages/Schools').then(({ Schools }) => <Schools />)
    case '/privacy':
      return () => import('./pages/Legal').then(({ Legal }) => <Legal doc="privacy" />)
    case '/terms':
      return () => import('./pages/Legal').then(({ Legal }) => <Legal doc="terms" />)
    default:
      return notFound
  }
}
