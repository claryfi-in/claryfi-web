import { cities } from './content'
import { findGuidePath, normalizePath } from './lib/seo'
import { CareerClarity } from './pages/CareerClarity'
import { CityPage } from './pages/City'
import { Guide } from './pages/Guide'
import { Guides } from './pages/Guides'
import { Home } from './pages/Home'
import { Kerala } from './pages/Kerala'
import { Legal } from './pages/Legal'
import { Malayalam } from './pages/Malayalam'
import { NotFound } from './pages/NotFound'
import { PlanFinder } from './pages/PlanFinder'
import { Schools } from './pages/Schools'

// Plain pathname matching. Every link is a normal anchor, so each route is a
// real document request and the Worker can write the correct head tags for it.
export function App() {
  const path = normalizePath(window.location.pathname)
  const city = cities.items.find((item) => `/${item.slug}` === path)
  const guide = findGuidePath(path)

  if (city) {
    return <CityPage city={city} others={cities.items.filter((item) => item.slug !== city.slug)} />
  }

  if (guide) return <Guide guide={guide} />

  switch (path) {
    case '/':
      return <Home />
    case '/career-clarity':
      return <CareerClarity />
    case '/plan-finder':
      return <PlanFinder />
    case '/career-guidance-kerala':
      return <Kerala />
    case '/guides':
      return <Guides />
    case '/malayalam':
      return <Malayalam />
    case '/schools':
      return <Schools />
    case '/privacy':
      return <Legal doc="privacy" />
    case '/terms':
      return <Legal doc="terms" />
    default:
      return <NotFound />
  }
}
