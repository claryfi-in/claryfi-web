// Long-form guides. These exist to win the searches people make before they
// are ready to book: stream choice, exam timelines, and what jobs actually pay
// in Kerala. Every guide links back to a plan and to the district pages.
export type GuideSection = {
  heading: string
  paragraphs: string[]
  bullets?: string[]
}

export type Guide = {
  slug: string
  title: string
  h1: string
  description: string
  updated: string
  readMinutes: number
  intro: string
  sections: GuideSection[]
  takeaways: string[]
  faq: { q: string; a: string }[]
  related: string[]
}

export const guides: Guide[] = [
  {
    slug: 'choosing-plus-two-stream-kerala',
    title: 'How to Choose a Plus Two Stream in Kerala | ClaryFi',
    h1: 'How to choose a Plus Two stream in Kerala without guessing',
    description:
      'Science, Commerce or Humanities after 10th: what each stream actually opens up, what it costs, and the questions to answer before you fill the form.',
    updated: '2026-12-03',
    readMinutes: 7,
    intro:
      'Most stream decisions in Kerala are made in about a week, usually after a conversation with a relative who finished college fifteen years ago. The decision then locks in the degree options, the entrance exams and, in practice, the first job. It deserves better than a week of second-hand advice.',
    sections: [
      {
        heading: 'Start from the degree, not the subject',
        paragraphs: [
          'Parents usually ask which stream is "best". The useful question is which degree each stream keeps open, and which of those degrees leads to work your child would actually take. Science with Biology keeps medicine, dentistry, pharmacy, nursing, agriculture and life sciences open. Science with Maths keeps engineering, architecture, statistics, data and defence entries open. Commerce keeps CA, CS, B.Com, BBA, finance and management open. Humanities keeps law, journalism, psychology, civil services, design and teaching open.',
          'The mistake is choosing a stream for one destination and then discovering that the backup options are the ones you will use. Ask what happens if the entrance exam does not work out. If the answer is "we will decide then", the plan is not finished.',
        ],
      },
      {
        heading: 'Be honest about the cost curve',
        paragraphs: [
          'A self-financing engineering seat, a private medical seat and a government arts degree are not remotely the same financial decision, and the gap widens after admission: hostel, coaching, exam fees and the years before the first salary.',
          'Write the number down before the stream is chosen. Not a range — the actual amount the family can spend over four years without borrowing at a rate that hurts. A plan that requires a loan nobody has approved yet is not a plan.',
        ],
        bullets: [
          'Government and aided seats: lowest cost, highest competition.',
          'Self-financing seats: predictable admission, five to ten times the fee.',
          'Professional courses abroad: add living costs and currency risk.',
        ],
      },
      {
        heading: 'Check the local job market, not the national one',
        paragraphs: [
          'Kerala hires heavily in healthcare, education, banking and finance, IT services, tourism and the public sector, and it exports labour to the Gulf, Bangalore and Chennai. That matters: a course that is a strong choice in Pune may have thin local demand in Palakkad, while nursing and paramedical qualifications travel almost anywhere.',
          'Look at three job postings for the role you are aiming at, in the district you expect to live in, and read the requirements. That single exercise changes more decisions than any aptitude test.',
        ],
      },
      {
        heading: 'Treat aptitude tests as input, not verdict',
        paragraphs: [
          'Interest inventories are useful for starting a conversation and useless as a decision. They measure what a sixteen-year-old has been exposed to, which in most of Kerala is a narrow set of subjects and a handful of visible professions.',
          'Use the result to generate options. Then check each option against marks, eligibility, cost and the actual work involved — including the parts nobody enjoys.',
        ],
      },
      {
        heading: 'Timeline that actually works',
        paragraphs: [
          'In the December before the Plus Two admission, shortlist two streams and three degrees inside each. In January, check the eligibility and fee for every one of those six. In February, visit or call two institutions and speak to a current student, not an admission agent. By March you are filling a form with reasons instead of a rumour.',
          'If by February the shortlist still has more than two streams in it, the missing piece is usually information about work, not more discussion.',
        ],
      },
    ],
    takeaways: [
      'Choose the degree and the backup before you choose the stream.',
      'Put a real four-year budget on paper before the form, not after admission.',
      'Read three local job postings for the target role.',
      'Two streams, three degrees each, eligibility and fee checked by January.',
    ],
    faq: [
      {
        q: 'Is Science always the safer choice?',
        a: 'No. Science keeps more degree options open, but it also carries the highest coaching and fee load, and a student who will not use those options pays for them anyway. Commerce and Humanities have clear, well-paid routes in law, finance, design, civil services and teaching.',
      },
      {
        q: 'Can a student change stream later?',
        a: 'Sometimes, through a degree in a different discipline or a bridge course, but it costs a year or more and closes some options permanently. It is cheaper to decide with information now.',
      },
      {
        q: 'Does the school or the board matter as much as the stream?',
        a: 'For most degree admissions, the marks and the entrance exam matter more than the school name. Where the school matters is in teaching quality and in whether anyone there tracks applications.',
      },
    ],
    related: ['keam-neet-cuet-timeline-kerala', 'career-salaries-kerala'],
  },
  {
    slug: 'keam-neet-cuet-timeline-kerala',
    title: 'KEAM, NEET and CUET Timeline for Kerala Students | ClaryFi',
    h1: 'KEAM, NEET and CUET: the entrance exam timeline for Kerala students',
    description:
      'What each entrance exam is for, when the cycle usually runs, and how to plan a Plus Two year around them without paying for coaching you do not need.',
    updated: '2026-12-03',
    readMinutes: 8,
    intro:
      'Three entrance exams decide most of Kerala’s undergraduate admissions, and they overlap in ways that catch families out: NEET for medicine, KEAM for engineering and pharmacy in Kerala, CUET for central universities. The purpose of this page is the shape of the year, not the exact dates — always confirm dates on the official portal, because they move.',
    sections: [
      {
        heading: 'What each exam is actually for',
        paragraphs: [
          'NEET is the single gateway for MBBS, BDS, AYUSH, veterinary and most allied health degrees across India. There is no state-level substitute, so a medical plan is a NEET plan.',
          'KEAM is Kerala’s own entrance for engineering, pharmacy and architecture admissions in state institutions, including the self-financing colleges that take KEAM scores. JEE Main matters if the student is aiming at NITs, IIITs or institutions outside Kerala.',
          'CUET opens central universities and a growing list of state and private institutions. It is the cheapest serious option for a student who wants a strong Humanities, Commerce or Science degree without a professional-course fee.',
        ],
      },
      {
        heading: 'The shape of a Plus Two year',
        paragraphs: [
          'The cycle is roughly: coursework through the first two terms, application windows opening in the winter and spring, exams in the summer, results and counselling through the monsoon. The application window is the part families miss — an exam you did not register for cannot be written.',
          'Build the calendar backwards from the exam date: mock tests start twelve weeks out, revision eight weeks out, and the application documents — certificate, category, income, domicile — are collected before that. A missing certificate in June is a lost seat, not a delay.',
        ],
        bullets: [
          'Winter: confirm eligibility, collect certificates, register for the exams you are actually attempting.',
          'Spring: revision and mocks; do not add a new subject at this stage.',
          'Summer: exams, then results.',
          'Monsoon: counselling, option entry, fee payment and reporting deadlines — these move fast.',
        ],
      },
      {
        heading: 'Coaching: what it buys and what it does not',
        paragraphs: [
          'Coaching buys structure, peer pressure and a test series. It does not buy the rank by itself, and in Kerala the two-year integrated programmes run into lakhs before the first exam is written. Before paying, ask what the student’s current mock percentile is and what the programme changes about it.',
          'For CUET and for state entrance exams, self-study with a disciplined test series is a realistic route for a student who is already consistent. For NEET, the volume of content makes structured teaching more valuable — but the decision should follow a diagnostic test, not a brochure.',
        ],
      },
      {
        heading: 'The plan B that is decided in advance',
        paragraphs: [
          'Every serious entrance plan should name the backup before the results: the degree the student will take if the rank misses, the institution, and the cost. Deciding that in June, under time pressure, is how families end up paying for a seat they did not want.',
          'A good backup is not a consolation. A strong B.Sc, B.Com or BA followed by a professional route is a normal path in Kerala, and it costs a fraction of a management-quota seat.',
        ],
      },
      {
        heading: 'Where students lose seats',
        paragraphs: [
          'Not in the exam hall. In the documents, the counselling option entry, the fee deadline and the reporting window. The pattern repeats every year: a rank good enough for the course, lost to a missed step in the week after results.',
          'Put every counselling deadline in a shared calendar the day the schedule is published, and check the official portal once a week rather than relying on a coaching centre’s WhatsApp forward.',
        ],
      },
    ],
    takeaways: [
      'NEET for medicine, KEAM for Kerala engineering and pharmacy, CUET for central universities.',
      'Collect certificates before the application window, not after results.',
      'Choose coaching after a diagnostic test, not from a brochure.',
      'Name the backup degree and its cost before the exam.',
    ],
    faq: [
      {
        q: 'Do I need both KEAM and JEE Main?',
        a: 'Only if the student is applying both inside and outside Kerala. JEE Main is required for NITs, IIITs and several private institutions; KEAM is what Kerala state counselling uses.',
      },
      {
        q: 'Can a student take NEET after Plus Two in a non-Science stream?',
        a: 'NEET requires Physics, Chemistry and Biology at the Plus Two level. A student without Biology in Plus Two is not eligible, which is why the stream decision comes before the exam decision.',
      },
      {
        q: 'Is CUET accepted in Kerala?',
        a: 'Some central institutions in Kerala and a growing number of state and private universities accept CUET. Check the specific institution’s admission page for the current year before planning around it.',
      },
    ],
    related: ['choosing-plus-two-stream-kerala', 'career-salaries-kerala'],
  },
  {
    slug: 'career-salaries-kerala',
    title: 'Entry-Level Salaries in Kerala: What Jobs Actually Pay | ClaryFi',
    h1: 'What entry-level jobs in Kerala actually pay',
    description:
      'Realistic starting ranges for the common graduate routes in Kerala — IT, healthcare, banking, government, teaching, trades and the Gulf — and why the first offer is not the salary.',
    updated: '2026-12-03',
    readMinutes: 7,
    intro:
      'Every career conversation eventually reaches the same question, and it is usually answered with a number someone heard once. This page gives ranges instead of promises, and explains the three things that move a starting salary more than the degree does.',
    sections: [
      {
        heading: 'The ranges, roughly',
        paragraphs: [
          'These are monthly starting ranges for freshers in Kerala, before deductions. They move with the employer, the city and the year, and they are deliberately wide because a Kochi IT services offer and a Technopark product-company offer are not the same market.',
        ],
        bullets: [
          'IT services and support: ₹15,000–₹30,000; product and startups higher, ₹25,000–₹50,000 for a strong profile.',
          'Nursing and allied health in Kerala: ₹12,000–₹25,000; Gulf postings several times that, with different costs.',
          'Banking, BFSI and accounting: ₹15,000–₹28,000, plus incentives in sales-linked roles.',
          'Government entry posts: lower starting pay, materially better long-run security and pension terms.',
          'Teaching and education: ₹12,000–₹25,000 in private schools; government scales differ.',
          'Skilled trades and technicians: ₹15,000–₹30,000, rising quickly with certification.',
          'Gulf entry roles: ₹30,000–₹70,000 equivalent, minus accommodation and visa costs.',
        ],
      },
      {
        heading: 'Why the first offer is not the salary',
        paragraphs: [
          'Starting pay is a snapshot; the useful number is what the same person earns in three years and what they can do by then. A ₹18,000 support role with no skill growth and a ₹16,000 role with a real technology stack are not comparable offers.',
          'Ask three questions about any first job: what will I learn in the first year, who will I learn it from, and what did the last person in this role move on to? If nobody can answer the third, the role has no ladder.',
        ],
      },
      {
        heading: 'The three things that move the number',
        paragraphs: [
          'Skill specificity beats degree prestige in almost every private-sector route. A graduate with a verified skill — a cloud certification with projects, a nursing specialisation, a CA inter clearance, a working portfolio — starts higher and climbs faster than a general graduate from a better college.',
          'Location is the second lever. The same job in Bangalore or the Gulf usually pays more in absolute terms and less after rent, travel and family separation. That trade is a family decision, not a career one, and it deserves to be made explicitly.',
          'The third is timing. Graduating into a hiring freeze costs more than a slightly weaker degree in a good year, which is why applications should start a year before graduation, not after.',
        ],
      },
      {
        heading: 'How to check a number yourself',
        paragraphs: [
          'Look at ten current postings for the exact role in the district you want, and note the range and the requirements. Then look at ten postings for the same role three years senior. The gap between those two numbers is the real value of the career path, and it is visible in about twenty minutes.',
          'Ignore any single salary figure quoted by an admissions agent. They are selling the course, not describing the market.',
        ],
      },
    ],
    takeaways: [
      'Use ranges and check them against current postings, never a single quoted figure.',
      'Compare offers by three-year trajectory, not month-one pay.',
      'Specific verified skills move the number more than college prestige.',
      'Applications start a year before graduation.',
    ],
    faq: [
      {
        q: 'Is a Gulf job always better paid?',
        a: 'In gross terms usually, in net terms sometimes. Accommodation, transport, visa costs and family separation change the comparison, and a nursing or technician role abroad is only worth it with a recognised qualification and a contract you have read.',
      },
      {
        q: 'Do government jobs still make sense?',
        a: 'For many families in Kerala, yes: the long-run security, pension terms and leave structure are worth a lower starting salary. The honest comparison is total lifetime earnings and stability, not the first month.',
      },
      {
        q: 'Does a master’s degree raise the starting salary?',
        a: 'It raises the ceiling more than the floor, and it delays earning by two years. It is usually the right move when the target role requires it or when the undergraduate degree is too general — not as a way to postpone deciding.',
      },
    ],
    related: ['choosing-plus-two-stream-kerala', 'keam-neet-cuet-timeline-kerala'],
  },
]

export function findGuide(slug: string): Guide | undefined {
  return guides.find((guide) => guide.slug === slug)
}
