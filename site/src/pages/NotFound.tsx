import { Button } from '../components/Button'
import { Container } from '../components/Container'
import { PageHero } from '../components/PageHero'
import { cities } from '../content'
import { Footer } from '../sections/Footer'
import { Nav } from '../sections/Nav'

export function NotFound() {
  return (
    <>
      <Nav />
      <main id="main-content">
        <PageHero
          eyebrow="404"
          title="That page has moved"
          description="The link you followed does not exist any more. The plans, the Kerala district pages and the booking form are all one click away."
        >
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href="/" size="lg">
              Back to ClaryFi
            </Button>
            <Button href="/#pricing" variant="secondary" size="lg">
              See pricing
            </Button>
          </div>
        </PageHero>
        <section className="border-t border-line py-14">
          <Container>
            <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-faint">Popular pages</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {cities.items.map((city) => (
                <a
                  key={city.slug}
                  href={`/${city.slug}`}
                  className="rounded-full border border-line bg-surface-2 px-3.5 py-1.5 text-[12.5px] font-medium text-muted hover:text-teal-dark"
                >
                  Career guidance in {city.name}
                </a>
              ))}
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  )
}
