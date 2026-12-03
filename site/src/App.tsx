import { cities } from './content'
import { normalizePath } from './lib/seo'
import { CareerClarity } from './pages/CareerClarity'
import { CityPage } from './pages/City'
import { Home } from './pages/Home'
import { Kerala } from './pages/Kerala'
import { Legal } from './pages/Legal'
import { NotFound } from './pages/NotFound'

// Plain pathname matching. Every link is a normal anchor, so each route is a
// real document request and the Worker can write the correct head tags for it.
export function App() {
  const path = normalizePath(window.location.pathname)
  const city = cities.items.find((item) => `/${item.slug}` === path)

  if (city) {
    return <CityPage city={city} others={cities.items.filter((item) => item.slug !== city.slug)} />
  }

  switch (path) {
    case '/':
      return <Home />
    case '/career-clarity':
      return <CareerClarity />
    case '/career-guidance-kerala':
      return <Kerala />
    case '/privacy':
      return <Legal doc="privacy" />
    case '/terms':
      return <Legal doc="terms" />
    default:
      return <NotFound />
  }
}
