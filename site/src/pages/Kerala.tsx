import { Container } from '../components/Container'
import { PageHero } from '../components/PageHero'
import { Reveal } from '../components/Reveal'
import { cities } from '../content'
import { Booking } from '../sections/Booking'
import { Cities } from '../sections/Cities'
import { Faq } from '../sections/Faq'
import { Footer } from '../sections/Footer'
import { Nav } from '../sections/Nav'
import { Pricing } from '../sections/Pricing'

const districts = [
  'Thiruvananthapuram',
  'Kollam',
  'Pathanamthitta',
  'Alappuzha',
  'Kottayam',
  'Idukki',
  'Ernakulam',
  'Thrissur',
  'Palakkad',
  'Malappuram',
  'Kozhikode',
  'Wayanad',
  'Kannur',
  'Kasaragod',
]

export function Kerala() {
  const linked = new Set(cities.items.map((city) => city.name))

  return (
    <>
      <Nav />
      <main id="main-content">
        <PageHero
          eyebrow="Career guidance in Kerala"
          title="Online career counselling across all 14 districts"
          description="Sessions are online, so the counsellor and the written plan are the same whether you are in Kochi, Kozhikode, Idukki or Kasaragod. Evening and weekend slots are available for students and working professionals."
          breadcrumb={
            <nav aria-label="Breadcrumb">
              <a href="/" className="hover:text-fg">
                Home
              </a>
              <span className="mx-2 text-faint">/</span>
              <span className="text-fg">Kerala</span>
            </nav>
          }
        >
          <div className="mt-8">
            <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-faint">Districts we cover</p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {districts.map((district) => {
                const city = cities.items.find((item) => district.startsWith(item.name) || item.name.startsWith(district))
                return city ? (
                  <a
                    key={district}
                    href={`/${city.slug}`}
                    className="rounded-full border border-teal/25 bg-teal-tint/70 px-3 py-1.5 text-[12.5px] font-medium text-teal-dark transition-colors hover:border-teal/50"
                  >
                    {district}
                  </a>
                ) : (
                  <span
                    key={district}
                    className="rounded-full border border-line bg-surface-2 px-3 py-1.5 text-[12.5px] font-medium text-muted"
                  >
                    {district}
                  </span>
                )
              })}
            </div>
            <p className="mt-3 text-[12.5px] text-faint">
              {linked.size} district pages are written up in detail; every district can still book a session.
            </p>
          </div>
        </PageHero>

        <Cities />
        <Pricing />

        <section className="border-t border-line py-16">
          <Container>
            <Reveal className="max-w-[720px]">
              <h2 className="text-[26px] font-bold leading-tight text-fg sm:text-[30px]">
                Why families in Kerala end up paying twice for career advice
              </h2>
              <div className="mt-4 flex flex-col gap-3 text-[15px] leading-relaxed text-muted">
                <p>
                  The first payment usually goes to an aptitude report: ₹1,200 to ₹6,000 for a printed PDF that scores
                  interests and suggests broad clusters. The second goes to an application agency, sometimes before
                  anyone has checked whether the student is eligible for the course or the scholarship they are counting
                  on.
                </p>
                <p>
                  ClaryFi works in the other order. A session starts from your marks, subjects, budget and family
                  constraints, then compares the options that are actually open to you. The ₹99 session exists so that
                  the first conversation costs less than the report usually does.
                </p>
              </div>
            </Reveal>
          </Container>
        </section>

        <Faq />
        <Booking />
      </main>
      <Footer />
    </>
  )
}
