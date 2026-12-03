import { Container } from '../components/Container'
import { PageHero } from '../components/PageHero'
import { Reveal } from '../components/Reveal'
import { privacy, terms } from '../legal'
import { Footer } from '../sections/Footer'
import { Nav } from '../sections/Nav'

export function Legal({ doc }: { doc: 'privacy' | 'terms' }) {
  const content = doc === 'privacy' ? privacy : terms

  return (
    <>
      <Nav />
      <main id="main-content">
        <PageHero
          eyebrow="Legal"
          title={content.title}
          description={content.updated}
          breadcrumb={
            <nav aria-label="Breadcrumb">
              <a href="/" className="hover:text-fg">
                Home
              </a>
              <span className="mx-2 text-faint">/</span>
              <span className="text-fg">{content.title}</span>
            </nav>
          }
        />
        <section className="border-t border-line py-14">
          <Container className="max-w-[760px]">
            <div className="flex flex-col gap-8">
              {content.sections.map((section, i) => (
                <Reveal key={section.h} delay={Math.min(i * 0.03, 0.2)}>
                  <article>
                    <h2 className="text-[19px] font-bold text-fg">{section.h}</h2>
                    <p className="mt-2 text-[14.5px] leading-relaxed text-muted">{section.p}</p>
                  </article>
                </Reveal>
              ))}
            </div>
            <div className="mt-10 flex flex-wrap gap-2 border-t border-line pt-6 text-[13px]">
              <a href="/privacy" className="rounded-full border border-line px-3 py-1.5 text-muted hover:text-fg">
                Privacy policy
              </a>
              <a href="/terms" className="rounded-full border border-line px-3 py-1.5 text-muted hover:text-fg">
                Terms &amp; conditions
              </a>
              <a href="/#faq" className="rounded-full border border-line px-3 py-1.5 text-muted hover:text-fg">
                FAQs
              </a>
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  )
}
