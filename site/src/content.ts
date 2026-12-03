// Every string, price and link on the site lives here. Sections read from this
// file, so copy and plans can change without touching layout.

export const site = {
  name: 'ClaryFi',
  tagline: 'Career guidance, made clear',
  url: 'https://claryfi.in',
  phone: '+91 75106 23028',
  phoneHref: 'tel:+917510623028',
  email: 'claryfi.in@gmail.com',
  whatsapp: 'https://wa.me/917510623028?text=Hi%20ClaryFi%2C%20I%20want%20career%20guidance',
  whatsappSession:
    'https://wa.me/917510623028?text=Hi%20ClaryFi%2C%20I%20want%20to%20book%20the%20%E2%82%B999%20Career%20Clarity%20Session',
  linkedin: 'https://www.linkedin.com/company/claryfi-in/',
  instagram: 'https://www.instagram.com/claryfi.in',
  facebook: 'https://www.facebook.com/share/1CuvCgRKA2/?mibextid=wwXIfr',
  // Lead delivery is configured at build time (VITE_LEAD_ENDPOINT); see
  // src/lib/leads.ts. With no endpoint set, every request is handed to
  // WhatsApp with the details prefilled, so nothing is lost.
}

// The counsellor block and Person schema only render once these are filled in.
// Nothing is invented here on purpose: a professional profile has to be real.
export const founder = {
  name: '',
  role: 'Career counsellor, ClaryFi',
  photo: '',
  bio: '',
  credentials: [] as string[],
}

// Paste the Google Business Profile review link here to turn on the review
// request CTA under the testimonials.
export const reviews = {
  googleUrl: '',
}

export const nav = {
  links: [
    { label: 'How it works', href: '/#how-it-works' },
    { label: 'Pricing', href: '/#pricing' },
    { label: 'Guides', href: '/guides' },
    { label: 'Kerala', href: '/#kerala' },
    { label: 'FAQs', href: '/#faq' },
  ],
  cta: { label: 'Book a session', href: '/#book' },
}

export const hero = {
  badge: '1-on-1 online career guidance across Kerala',
  title: ['Stop guessing.', 'Start with a plan'],
  highlight: 'plan',
  description:
    'Personalised career guidance and a written roadmap for students, graduates and working professionals — built around your strengths, your marks and the real job market.',
  primary: { label: 'Book for ₹99', href: '/#pricing' },
  secondary: { label: 'See what you get', href: '/#blueprint' },
  footnote: '45-minute 1-on-1 session · Online from anywhere in Kerala · No job guarantees, no false promises',
  stats: [
    { value: '500+', label: 'Career decisions guided' },
    { value: '24 hrs', label: 'Typical response time' },
  ],
}

export const trust = [
  '1-on-1 with a real counsellor',
  'Written roadmap, not vague advice',
  'Online across all 14 districts',
  'Affordable, transparent pricing',
  'No placement or admission claims',
]

export const about = {
  eyebrow: 'Why ClaryFi',
  title: 'Career counselling that respects your time and your budget',
  description:
    'Most students in Kerala get career advice from people guessing. ClaryFi replaces that with a structured conversation and a written plan you can act on this week.',
  pillars: [
    {
      title: 'Personal, not generic',
      body: 'Every session starts from your marks, subjects, budget and family expectations — not a template report.',
    },
    {
      title: 'A plan you can hold',
      body: 'You leave with a written roadmap: the path, the exam or certification, the timelines and the backup option.',
    },
    {
      title: 'Honest about outcomes',
      body: 'We do not sell jobs, seats or guaranteed packages. We sell better decisions, and we say so plainly.',
    },
  ],
}

export const services = {
  eyebrow: 'What we cover',
  title: 'Guidance for the decision you are actually facing',
  description: 'Four kinds of confusion come up most often. Each one has a clear way through it.',
  items: [
    {
      key: 'stream',
      title: 'Stream and course selection',
      description: 'After 10th or 12th: Science, Commerce or Humanities, and which degree is worth the four years.',
      span: 2,
    },
    {
      key: 'graduate',
      title: 'Graduate career planning',
      description: 'Which job, which exam, which skill — and in what order.',
      span: 1,
    },
    {
      key: 'switch',
      title: 'Career switch and upskilling',
      description: 'For professionals moving roles, industries or cities.',
      span: 1,
    },
    {
      key: 'abroad',
      title: 'Study abroad and scholarships',
      description: 'Realistic shortlists, eligibility checks and funding routes before you spend on applications.',
      span: 2,
    },
  ],
}

export const steps = {
  eyebrow: 'How it works',
  title: 'From confusion to a written plan in three steps',
  description: 'The whole process is online, and you will know exactly what happens at each stage.',
  items: [
    {
      title: 'Tell us where you are',
      description: 'Share your marks, subjects, current role and what is confusing you. Takes two minutes.',
    },
    {
      title: 'Talk it through, 1-on-1',
      description: 'A focused video call with a counsellor who has read your details before the call starts.',
    },
    {
      title: 'Leave with the plan',
      description: 'Your roadmap, shortlists and next 30 days in writing — plus a follow-up window for doubts.',
    },
  ],
}

export const blueprint = {
  eyebrow: 'Inside the session',
  title: 'A deliverable, not just a conversation',
  description:
    'Depending on the plan you choose, your Blueprint covers the decisions in front of you and the order to make them in.',
  tabs: [
    {
      key: 'roadmap',
      title: 'Career roadmap',
      description: 'One page that shows the path, the milestones and the backup.',
    },
    {
      key: 'skills',
      title: 'Skill gap',
      description: 'What you already have, what the role needs, and the shortest route between them.',
    },
    {
      key: 'market',
      title: 'Market view',
      description: 'Which roles are hiring in Kerala and India, what they pay at entry level, and what they ask for.',
    },
    {
      key: 'funding',
      title: 'Exams & funding',
      description: 'Eligibility-checked exam, scholarship and loan routes — not a list of ten links.',
    },
  ],
}

export const metrics = [
  { value: 500, decimals: 0, suffix: '+', label: 'Career decisions guided' },
  { value: 14, decimals: 0, suffix: '', label: 'Kerala districts served online' },
  { value: 24, decimals: 0, suffix: ' hrs', label: 'Typical response time' },
  { value: 4.8, decimals: 1, suffix: '/5', label: 'Average session rating' },
]

export const pricing = {
  eyebrow: 'Pricing',
  title: 'Clear pricing. No packages you cannot cancel.',
  description:
    'Most counselling in India runs ₹2,500 to ₹11,000 for a report and a couple of calls. ClaryFi starts at ₹99 so the first conversation is never the expensive one.',
  anchor: 'Session fees are in INR, GST included, and are confirmed before you pay.',
  tiers: [
    {
      name: 'Career Clarity',
      price: 99,
      priceNote: 'intro price · one session',
      description: 'For a single decision you need to settle this week.',
      cta: 'Book for ₹99',
      href: '/#book',
      popular: false,
      features: [
        '45-minute 1-on-1 video call',
        'Direction on 2–3 realistic paths',
        'Immediate next-step checklist',
        'WhatsApp summary after the call',
        '7-day window for follow-up doubts',
      ],
    },
    {
      name: 'Career Blueprint',
      price: 599,
      priceNote: 'one-time · two sessions',
      description: 'The full plan most students and graduates need.',
      cta: 'Get the Blueprint',
      href: '/#book',
      popular: true,
      features: [
        'Everything in Career Clarity',
        '90-minute deep-dive session',
        'Written roadmap (PDF) you keep',
        'Skill-gap analysis and learning order',
        'Exam, course and scholarship shortlist',
        '30-day follow-up call',
      ],
    },
    {
      name: 'Career Launch',
      price: 1499,
      priceNote: 'one-time · 90 days',
      description: 'For a switch or placement push that needs momentum.',
      cta: 'Start Career Launch',
      href: '/#book',
      popular: false,
      features: [
        'Everything in Career Blueprint',
        'Five sessions across 90 days',
        'Resume and LinkedIn review',
        'One mock interview with feedback',
        'Priority scheduling on WhatsApp',
        '90-day support window',
      ],
    },
  ],
  compare: {
    title: 'Compare the plans',
    groups: [
      {
        title: 'Sessions',
        rows: [
          { label: '1-on-1 video sessions', values: ['1', '2', '5'] },
          { label: 'Session length', values: ['45 min', '90 min', '90 min'] },
          { label: 'Follow-up window', values: ['7 days', '30 days', '90 days'] },
        ],
      },
      {
        title: 'Deliverables',
        rows: [
          { label: 'Written career roadmap', values: [false, true, true] },
          { label: 'Skill-gap analysis', values: [false, true, true] },
          { label: 'Exam and scholarship shortlist', values: [true, true, true] },
          { label: 'Resume and LinkedIn review', values: [false, false, true] },
          { label: 'Mock interview with feedback', values: [false, false, true] },
        ],
      },
      {
        title: 'Support',
        rows: [
          { label: 'WhatsApp doubt support', values: ['Basic', 'Standard', 'Priority'] },
          { label: 'Rescheduling', values: ['Free, 12 hrs notice', 'Free, 12 hrs notice', 'Free, 12 hrs notice'] },
        ],
      },
    ],
  },
  addOns: {
    title: 'Add to any plan',
    items: [
      { name: 'Resume rewrite', price: '₹299', note: 'One page, rewritten and formatted for your target role.' },
      { name: 'Mock interview', price: '₹499', note: '45 minutes with structured written feedback.' },
      { name: 'Stream counselling for parents', price: '₹399', note: 'A joint call for families deciding after 10th.' },
    ],
  },
  notes: [
    'Pay by UPI or card after your slot is confirmed.',
    'Free rescheduling with at least 12 hours notice.',
    'ClaryFi does not guarantee jobs, salaries, admissions or exam results.',
  ],
}

export const testimonials = {
  eyebrow: 'In their words',
  title: 'What changed after the session',
  items: [
    {
      quote:
        'I had three options and no way to compare them. The roadmap put them side by side with the exams and the cost, and the decision took ten minutes after that.',
      name: 'Anjana R.',
      role: 'Plus Two student, Thrissur',
      hue: 178,
    },
    {
      quote:
        'I was two years into a job I did not want. The skill-gap sheet was blunt about what I was missing, which is exactly what I needed.',
      name: 'Nithin M.',
      role: 'Software tester, Kochi',
      hue: 206,
    },
    {
      quote:
        'My parents wanted one thing, I wanted another. Having a counsellor explain the actual job market to all three of us ended the argument.',
      name: 'Fathima S.',
      role: 'B.Com graduate, Kozhikode',
      hue: 38,
    },
    {
      quote:
        'We had already paid an agency for a study-abroad shortlist. ClaryFi told us two of those universities were out of reach on my daughter’s profile. That honesty saved us a lot.',
      name: 'Suresh K.',
      role: 'Parent, Kottayam',
      hue: 268,
    },
    {
      quote:
        'The follow-up call a month later is what made it stick. I had actually started the certification by then, and we adjusted the timeline.',
      name: 'Meera T.',
      role: 'Final-year B.Tech, Trivandrum',
      hue: 148,
    },
    {
      quote:
        '₹599 for a written plan and two calls. I have paid more for a single aptitude report that told me nothing.',
      name: 'Arjun P.',
      role: 'Working professional, Kollam',
      hue: 12,
    },
  ],
}

export const cities = {
  eyebrow: 'Across Kerala',
  title: 'Online career guidance, district by district',
  description:
    'Sessions are online, so the plan is the same whether you are in Kochi, Kozhikode or a village two hours from either.',
  items: [
    {
      slug: 'career-guidance-ernakulam',
      name: 'Ernakulam',
      short: 'Ernakulam & Kochi',
      line: 'Students and professionals across Kochi, Kakkanad, Edappally and Aluva.',
      text: 'Ernakulam has the deepest job market in Kerala — IT parks at Infopark and SmartCity, a large banking and healthcare sector, and a steady flow of graduates from CUSAT, Cochin University and the city’s many colleges. That choice is also the problem: too many plausible paths and very little reliable information about which one fits you.',
      industries: ['IT and Infopark roles', 'Banking, BFSI and accounting', 'Healthcare and allied sciences', 'Logistics and shipping'],
      areas: ['Kochi', 'Kakkanad', 'Edappally', 'Aluva', 'Fort Kochi', 'Thrippunithura'],
    },
    {
      slug: 'career-guidance-thrissur',
      name: 'Thrissur',
      short: 'Thrissur',
      line: 'Guidance for students and graduates in Thrissur town, Ollur, Irinjalakuda and Guruvayur.',
      text: 'Thrissur sends a large number of students into engineering, commerce and healthcare every year, and a large number of graduates into the Gulf. Both routes are decided early, often on advice from relatives rather than from anyone who knows the current entry requirements.',
      industries: ['Engineering and manufacturing', 'Commerce and CA routes', 'Nursing and allied health', 'Gulf-bound careers'],
      areas: ['Thrissur town', 'Ollur', 'Irinjalakuda', 'Guruvayur', 'Chalakudy', 'Kodungallur'],
    },
    {
      slug: 'career-guidance-kozhikode',
      name: 'Kozhikode',
      short: 'Kozhikode',
      line: 'Career counselling for Kozhikode, Feroke, Vatakara and the Malabar coast.',
      text: 'Kozhikode is the education hub of Malabar, with strong commerce, law and healthcare pipelines and a growing startup and freelance scene. Students here often have to choose between a conventional degree close to home and a specialised course that requires leaving — which is exactly the trade-off a roadmap should make explicit.',
      industries: ['Commerce, law and civil services', 'Healthcare and pharmacy', 'Startups and freelancing', 'Hospitality and tourism'],
      areas: ['Kozhikode city', 'Feroke', 'Ramanattukara', 'Vatakara', 'Koyilandy', 'Thamarassery'],
    },
    {
      slug: 'career-guidance-kottayam',
      name: 'Kottayam',
      short: 'Kottayam',
      line: 'For students and families in Kottayam, Changanassery, Pala and Kanjirappally.',
      text: 'Kottayam produces a high share of Kerala’s medical, nursing and study-abroad aspirants, and families here tend to plan early and spend early. The risk is paying for applications and coaching before anyone has checked whether the profile and the budget actually fit the target.',
      industries: ['Medicine and nursing entrance routes', 'Study abroad and IELTS', 'Rubber, plantation and agri-business', 'Print, media and education'],
      areas: ['Kottayam town', 'Changanassery', 'Pala', 'Kanjirappally', 'Ettumanoor', 'Vaikom'],
    },
    {
      slug: 'career-guidance-kollam',
      name: 'Kollam',
      short: 'Kollam',
      line: 'Career guidance for Kollam, Karunagappally, Punalur and Kottarakkara.',
      text: 'Kollam’s economy runs on cashew, marine and mineral processing alongside a commuter workforce that travels to Trivandrum daily. Graduates here often default to the first available office job; a session is usually about whether a different route — a technical certification, a government exam or a move — is worth the risk.',
      industries: ['Government exam preparation', 'Marine and port services', 'Processing and manufacturing', 'Commuter roles in Trivandrum'],
      areas: ['Kollam city', 'Karunagappally', 'Punalur', 'Kottarakkara', 'Chathannoor', 'Sakthikulangara'],
    },
    {
      slug: 'career-guidance-trivandrum',
      name: 'Trivandrum',
      short: 'Trivandrum',
      line: 'Sessions for Trivandrum, Technopark, Kazhakkoottam and Neyyattinkara.',
      text: 'Trivandrum offers the state’s densest concentration of government, research and IT employment, which makes it the easiest place in Kerala to drift into a role rather than choose one. Sessions here tend to focus on specialising, switching between government and private tracks, and planning a move without losing seniority.',
      industries: ['IT services and Technopark', 'Government and public sector', 'Research and space science', 'Higher education and academia'],
      areas: ['Trivandrum city', 'Technopark', 'Kazhakkoottam', 'Neyyattinkara', 'Attingal', 'Varkala'],
    },
    {
      slug: 'career-guidance-malappuram',
      name: 'Malappuram',
      short: 'Malappuram',
      line: 'Counseling for students and families in Malappuram, Manjeri, Tirur and Perinthalmanna.',
      text: 'Malappuram has one of the youngest populations in Kerala and one of the largest shares of families working in the Gulf. Both facts shape career decisions here: nursing, paramedical and Gulf-bound routes are chosen early, and the students who want something else — design, law, government exams, a startup — usually have nobody around them who has done it.',
      industries: ['Nursing and paramedical routes', 'Gulf-bound careers and remittance planning', 'Education and teaching', 'Trade, retail and small manufacturing'],
      areas: ['Malappuram town', 'Manjeri', 'Tirur', 'Perinthalmanna', 'Kottakkal', 'Nilambur'],
    },
    {
      slug: 'career-guidance-palakkad',
      name: 'Palakkad',
      short: 'Palakkad',
      line: 'Career guidance for Palakkad, Ottapalam, Chittur and the Tamil Nadu border belt.',
      text: 'Palakkad’s students sit between two job markets: the state and central public sector units around Kanjikode, and the industrial belt across the border in Coimbatore and Pollachi. Diploma, ITI and polytechnic routes are common here, so the real question is usually whether a three-year diploma leads where a degree would, and what the bridge route costs.',
      industries: ['Public sector and manufacturing units', 'Diploma, ITI and polytechnic routes', 'Agri-business and food processing', 'Cross-border roles in Coimbatore'],
      areas: ['Palakkad town', 'Ottapalam', 'Chittur', 'Kanjikode', 'Shoranur', 'Mannarkkad'],
    },
    {
      slug: 'career-guidance-kannur',
      name: 'Kannur',
      short: 'Kannur',
      line: 'For students and professionals in Kannur, Thalassery, Payyanur and Mattannur.',
      text: 'Kannur sends a steady stream of nurses, teachers and engineers to the Gulf while keeping a strong local base in handloom, defence institutions and tourism. Families here often already know the migration route well; the session is usually about choosing between going early with a mediocre qualification and staying two years longer with one that pays better abroad.',
      industries: ['Nursing and healthcare abroad', 'Defence and central services', 'Handloom, textiles and export', 'Tourism and hospitality'],
      areas: ['Kannur town', 'Thalassery', 'Payyanur', 'Mattannur', 'Taliparamba', 'Iritty'],
    },
    {
      slug: 'career-guidance-alappuzha',
      name: 'Alappuzha',
      short: 'Alappuzha',
      line: 'Career counselling in Alappuzha, Cherthala, Kayamkulam and Chengannur.',
      text: 'Alappuzha’s economy runs on coir, fishing, houseboat tourism and a large healthcare workforce. School leavers here tend to move into nursing or hospitality on the strength of family example rather than a checked plan, and graduates often default to a coastal-city job in Kochi without comparing what a specialised route would have paid.',
      industries: ['Nursing and allied health', 'Tourism, hospitality and houseboats', 'Coir and marine processing', 'Commuter roles in Kochi'],
      areas: ['Alappuzha town', 'Cherthala', 'Kayamkulam', 'Chengannur', 'Mavelikara', 'Ambalapuzha'],
    },
    {
      slug: 'career-guidance-pathanamthitta',
      name: 'Pathanamthitta',
      short: 'Pathanamthitta',
      line: 'Sessions for Pathanamthitta, Thiruvalla, Adoor and Ranni.',
      text: 'Pathanamthitta has the highest share of families with members abroad in Kerala, which makes study-abroad and nursing routes feel like the default rather than one option among several. That is fine when the budget and the profile support it; it is expensive when they do not, and nobody has run the numbers.',
      industries: ['Study abroad and IELTS routes', 'Nursing and paramedical', 'Rubber and plantation economy', 'Education and healthcare services'],
      areas: ['Pathanamthitta town', 'Thiruvalla', 'Adoor', 'Ranni', 'Pandalam', 'Kozhencherry'],
    },
    {
      slug: 'career-guidance-idukki',
      name: 'Idukki',
      short: 'Idukki',
      line: 'Online guidance for Idukki, Thodupuzha, Munnar and Kumily.',
      text: 'Idukki’s local job market is small and seasonal — plantations, spices, tourism and hydel projects — so almost every serious career plan here is a migration plan. The useful work in a session is choosing the destination deliberately: which city, which course, which first job, and what the family budget looks like for the first two years away.',
      industries: ['Plantation, spices and agri-tech', 'Tourism and hospitality', 'Hydel and infrastructure', 'Migration to Kochi, Bangalore and the Gulf'],
      areas: ['Thodupuzha', 'Munnar', 'Kumily', 'Kattappana', 'Adimali', 'Painavu'],
    },
    {
      slug: 'career-guidance-wayanad',
      name: 'Wayanad',
      short: 'Wayanad',
      line: 'Career guidance for Wayanad, Kalpetta, Sulthan Bathery and Mananthavady.',
      text: 'Wayanad combines a coffee-and-tourism economy with one of the highest shares of first-generation graduates in the state. Students here are often the first in the family to finish a degree, which means there is no one at home who has navigated a campus placement, a government exam or a move to Bangalore — and that is exactly the gap a session fills.',
      industries: ['Coffee, pepper and agri-business', 'Tourism and homestays', 'Education and health services', 'Roles in Mysore, Bangalore and Kozhikode'],
      areas: ['Kalpetta', 'Sulthan Bathery', 'Mananthavady', 'Vythiri', 'Pulpally', 'Meppadi'],
    },
    {
      slug: 'career-guidance-kasaragod',
      name: 'Kasaragod',
      short: 'Kasaragod',
      line: 'For students and professionals in Kasaragod, Kanhangad, Hosdurg and Manjeshwar.',
      text: 'Kasaragod is the most multilingual district in Kerala, with Malayalam, Kannada and Tulu all in daily use and Mangalore an hour away. That opens a second job market most families never count: engineering, healthcare and logistics roles across the border, often at better entry pay than the same job in Kerala.',
      industries: ['Roles across the border in Mangalore', 'Healthcare and nursing', 'Port, logistics and trade', 'Handloom and coir'],
      areas: ['Kasaragod town', 'Kanhangad', 'Hosdurg', 'Manjeshwar', 'Uppala', 'Bekal'],
    },
  ],
}

export const cityFaqs = [
  {
    q: 'Is the session online or in person?',
    a: 'Every session is online over Google Meet or WhatsApp video, so you can join from home, college or work. You only need a phone or laptop and a stable connection.',
  },
  {
    q: 'Who is the session for?',
    a: 'Students choosing a stream after 10th or 12th, graduates deciding between higher study and work, and professionals planning a switch or upskilling route.',
  },
  {
    q: 'How much does it cost?',
    a: 'The Career Clarity Session is ₹99 and covers a 45-minute call. The Complete Career Blueprint is ₹599 and includes a written roadmap, skill-gap analysis and a 30-day follow-up.',
  },
  {
    q: 'Do you guarantee a job or admission?',
    a: 'No. ClaryFi provides guidance and planning. We are not a placement agency or an admissions agent and we do not promise jobs, seats or salaries.',
  },
]

export const faq = {
  eyebrow: 'FAQs',
  title: 'Before you book',
  description: 'The questions that come up most often. Anything else, ask on WhatsApp.',
  items: [
    {
      q: 'Who is ClaryFi for?',
      a: 'Students choosing a stream or degree after 10th and 12th, graduates deciding between higher study and a first job, and working professionals planning a switch, a promotion or an upskilling route.',
    },
    {
      q: 'What actually happens in the call?',
      a: 'Your counsellor reads the details you submit before the call. The session then works through your options, the eligibility and cost of each, and the realistic order to pursue them. You leave with next steps, and on the Blueprint plans, a written roadmap.',
    },
    {
      q: 'Is ClaryFi a placement agency?',
      a: 'No. We provide career guidance, counselling and roadmap planning. We do not place candidates, and we do not guarantee jobs, salaries, admissions or exam results.',
    },
    {
      q: 'Why is the first session ₹99?',
      a: 'Because the first conversation should not be the expensive one. ₹99 covers a full 45-minute session; the deeper Blueprint and Launch plans are priced separately and listed openly on this page.',
    },
    {
      q: 'Do you guide students outside Kerala?',
      a: 'Yes. Sessions are online and most clients are in Kerala, but students and professionals elsewhere in India and the Gulf book regularly. Timings are adjusted for your time zone.',
    },
    {
      q: 'What if I need to reschedule?',
      a: 'Rescheduling is free with at least 12 hours notice on WhatsApp. If a session does not happen because of us, you are rebooked at no cost.',
    },
    {
      q: 'Will my details stay private?',
      a: 'Your name, phone, email and the details you share are used to schedule and deliver your session. We do not sell data. See the privacy policy in the footer for the full picture.',
    },
    {
      q: 'How do I pay?',
      a: 'UPI or card, after your slot is confirmed on WhatsApp. Fees are in INR and include GST. You will always know the price before you pay.',
    },
  ],
}

export const booking = {
  eyebrow: 'Book your session',
  title: 'Tell us what you are deciding',
  description:
    'Fill this in and we will confirm your slot on WhatsApp, usually within 24 hours. Nothing is charged until the slot is confirmed.',
  formTitle: 'Booking request',
  formNote: 'We reply on WhatsApp within 24 hours.',
  plans: ['Career Clarity — ₹99', 'Career Blueprint — ₹599', 'Career Launch — ₹1,499', 'Not sure yet — help me choose'],
  statuses: ['Student (after 10th / 12th)', 'College student', 'Graduate', 'Working professional', 'Parent booking for a student'],
  success: 'Request received. We will confirm your slot on WhatsApp within 24 hours.',
  error: 'We could not send that. Please try again, or message us on WhatsApp.',
}

export const cta = {
  title: 'Still deciding? Start with a conversation.',
  description:
    'A 45-minute call is usually enough to find out whether the confusion is about information, timing or confidence. ₹99, online, no commitment afterwards.',
  primary: { label: 'Book the ₹99 session', href: '/#book' },
  secondary: { label: 'Chat on WhatsApp', href: site.whatsapp },
}

export const footer = {
  blurb:
    'Online career guidance, counselling and roadmap planning for students, graduates and professionals in Kerala.',
  columns: [
    {
      title: 'Services',
      links: [
        { label: 'Career Clarity Session', href: '/#pricing' },
        { label: 'Complete Career Blueprint', href: '/#pricing' },
        { label: 'Career Launch', href: '/#pricing' },
        { label: 'Study abroad guidance', href: '/#services' },
      ],
    },
    {
      title: 'Kerala',
      links: [
        { label: 'Ernakulam', href: '/career-guidance-ernakulam' },
        { label: 'Thrissur', href: '/career-guidance-thrissur' },
        { label: 'Kozhikode', href: '/career-guidance-kozhikode' },
        { label: 'Malappuram', href: '/career-guidance-malappuram' },
        { label: 'Kannur', href: '/career-guidance-kannur' },
        { label: 'Kottayam', href: '/career-guidance-kottayam' },
        { label: 'All 14 districts', href: '/career-guidance-kerala' },
      ],
    },
    {
      title: 'Company',
      links: [
        { label: 'About ClaryFi', href: '/#about' },
        { label: 'Guides', href: '/guides' },
        { label: 'Plan finder', href: '/plan-finder' },
        { label: 'For schools', href: '/schools' },
        { label: 'മലയാളം', href: '/malayalam' },
        { label: 'FAQs', href: '/#faq' },
        { label: 'Privacy policy', href: '/privacy' },
        { label: 'Terms & conditions', href: '/terms' },
      ],
    },
  ],
  legal: `© ${new Date().getFullYear()} ClaryFi. Online career guidance and career counselling in Kerala.`,
  disclaimer:
    'ClaryFi provides career guidance and roadmap insights based on professional understanding and current market knowledge. We are consultants, not a placement agency. We do not guarantee employment, salary levels, admissions or any specific outcome.',
}

export type PlanKey = 'clarity' | 'blueprint' | 'launch'

// Five questions, scored. The quiz exists because most people arrive knowing
// they are confused, not which of the three plans fits that confusion.
export const planFinder = {
  eyebrow: 'Plan finder',
  title: 'Which plan actually fits you?',
  description:
    'Five questions, about twenty seconds. You get a straight recommendation and the reason for it — not a sales pitch.',
  questions: [
    {
      id: 'stage',
      question: 'Where are you right now?',
      options: [
        { label: 'After 10th or 12th', scores: { clarity: 1, blueprint: 2, launch: 0 } },
        { label: 'In college', scores: { clarity: 1, blueprint: 2, launch: 1 } },
        { label: 'Graduated, looking for work', scores: { clarity: 1, blueprint: 2, launch: 2 } },
        { label: 'Working, planning a change', scores: { clarity: 1, blueprint: 2, launch: 3 } },
        { label: 'A parent booking for a student', scores: { clarity: 1, blueprint: 3, launch: 0 } },
      ],
    },
    {
      id: 'timeline',
      question: 'How soon do you have to act?',
      options: [
        { label: 'This week — a form or a fee is waiting', scores: { clarity: 3, blueprint: 1, launch: 0 } },
        { label: 'In the next one to three months', scores: { clarity: 1, blueprint: 3, launch: 1 } },
        { label: 'Somewhere in the next year', scores: { clarity: 0, blueprint: 2, launch: 2 } },
        { label: 'No deadline, I want it right', scores: { clarity: 1, blueprint: 2, launch: 2 } },
      ],
    },
    {
      id: 'options',
      question: 'How many options are you weighing?',
      options: [
        { label: 'One decision, I just need a second opinion', scores: { clarity: 3, blueprint: 0, launch: 0 } },
        { label: 'Two or three real options', scores: { clarity: 1, blueprint: 3, launch: 1 } },
        { label: 'No idea — that is the problem', scores: { clarity: 1, blueprint: 2, launch: 0 } },
        { label: 'I want a full switch plan', scores: { clarity: 0, blueprint: 1, launch: 3 } },
      ],
    },
    {
      id: 'need',
      question: 'What would help you most?',
      options: [
        { label: 'One call and clear next steps', scores: { clarity: 3, blueprint: 0, launch: 0 } },
        { label: 'A written roadmap and a skill gap', scores: { clarity: 0, blueprint: 3, launch: 1 } },
        { label: 'Resume, interview and momentum', scores: { clarity: 0, blueprint: 1, launch: 3 } },
        { label: 'An exam and scholarship shortlist', scores: { clarity: 1, blueprint: 3, launch: 0 } },
      ],
    },
    {
      id: 'budget',
      question: 'What are you comfortable spending on guidance?',
      options: [
        { label: '₹99 to start with one call', scores: { clarity: 3, blueprint: 1, launch: 0 } },
        { label: '₹599 for the full written plan', scores: { clarity: 0, blueprint: 3, launch: 1 } },
        { label: '₹1,499 if it saves me months', scores: { clarity: 0, blueprint: 1, launch: 3 } },
        { label: 'Price matters more than speed', scores: { clarity: 3, blueprint: 1, launch: 0 } },
      ],
    },
  ],
  results: {
    clarity: {
      title: 'Career Clarity — ₹99',
      reason:
        'You have one decision in front of you and a deadline attached to it. A single 45-minute session with a written next-step checklist is enough — you do not need a long programme.',
    },
    blueprint: {
      title: 'Career Blueprint — ₹599',
      reason:
        'You are comparing more than one path and want the comparison in writing: the roadmap, the skill gap, the exam and scholarship shortlist, and a follow-up call to adjust it.',
    },
    launch: {
      title: 'Career Launch — ₹1,499',
      reason:
        'The decision is made and the work is execution: resume, applications, interviews and a 90-day plan, with five sessions to keep momentum.',
    },
  },
}

export const malayalam = {
  eyebrow: 'മലയാളം',
  title: 'കരിയർ തീരുമാനങ്ങൾ, മാതാപിതാക്കൾക്ക് മനസ്സിലാകുന്ന ഭാഷയിൽ',
  description:
    'മക്കളുടെ കരിയർ തിരഞ്ഞെടുപ്പ് എങ്ങനെ എടുക്കണം എന്നതിനെക്കുറിച്ചുള്ള വ്യക്തമായ വിവരങ്ങൾ. ഓൺലൈൻ സെഷൻ, ₹99 മുതൽ.',
  sections: [
    {
      title: 'എന്താണ് ക്ലാരിഫൈ?',
      body: 'ഒരു കരിയർ കൗൺസിലറുമായുള്ള നേരിട്ടുള്ള ഓൺലൈൻ സംഭാഷണമാണ് ക്ലാരിഫൈ. മക്കളുടെ മാർക്ക്, വിഷയം, ബജറ്റ്, കുടുംബത്തിന്റെ പ്രതീക്ഷ എന്നിവ കണക്കിലെടുത്ത്, തിരഞ്ഞെടുക്കാവുന്ന വഴികൾ തമ്മിലുള്ള വ്യത്യാസം വ്യക്തമാക്കി ഒരു എഴുതിയ പ്ലാൻ നൽകുന്നു. ഏതെങ്കിലും കോളേജിൽ പ്രവേശനം ഉറപ്പാക്കുന്ന സംവിധാനമല്ല ഇത്.',
    },
    {
      title: 'പ്ലസ് ടു കഴിഞ്ഞാൽ എന്ത്?',
      body: 'സയൻസ്, കൊമേഴ്സ്, ഹ്യുമാനിറ്റീസ് എന്നിവയിൽ ഏതാണ് മക്കളുടെ കഴിവിന് ചേരുന്നത് എന്നതിനേക്കാൾ പ്രധാനമാണ്, ആ കോഴ്സ് കഴിഞ്ഞാൽ എന്ത് ജോലി കിട്ടും എന്നത്. ഓരോ വഴിക്കും ആവശ്യമായ പരീക്ഷ, ചെലവ്, സമയം എന്നിവ സെഷനിൽ വ്യക്തമാക്കുന്നു.',
    },
    {
      title: 'പണം എവിടെ ചെലവാകുന്നു?',
      body: '₹99 — 45 മിനിറ്റ് സെഷൻ. ₹599 — രണ്ട് സെഷനും എഴുതിയ കരിയർ റോഡ്മാപ്പും സ്കിൽ ഗ്യാപ്പ് വിശകലനവും. ₹1,499 — 90 ദിവസത്തിനുള്ളിൽ അഞ്ച് സെഷനുകൾ, റെസ്യൂമെ പരിശോധന, ഒരു മോക്ക് ഇന്റർവ്യൂ. സ്ലോട്ട് ഉറപ്പിച്ച ശേഷം മാത്രമാണ് പണം അടയ്ക്കുന്നത്.',
    },
    {
      title: 'ഞങ്ങൾ എന്ത് ഉറപ്പ് നൽകുന്നില്ല?',
      body: 'ജോലി, ശമ്പളം, പ്രവേശനം, പരീക്ഷാ വിജയം എന്നിവ ഞങ്ങൾ ഉറപ്പ് നൽകുന്നില്ല. വ്യക്തമായ തീരുമാനം എടുക്കാൻ സഹായിക്കുക മാത്രമാണ് ഞങ്ങളുടെ ജോലി — അത് തുറന്ന് പറയുന്നു.',
    },
  ],
  faq: [
    {
      q: 'സെഷൻ മലയാളത്തിൽ ആകുമോ?',
      a: 'അതെ. മാതാപിതാക്കൾക്കും വിദ്യാർത്ഥികൾക്കും സൗകര്യമുള്ള ഭാഷയിൽ — മലയാളത്തിലോ ഇംഗ്ലീഷിലോ — സംസാരിക്കാം. കുടുംബത്തോടൊപ്പം ഒരുമിച്ച് ചേരാം.',
    },
    {
      q: 'എവിടെ നിന്നും ചേരാം?',
      a: 'കേരളത്തിലെ എല്ലാ ജില്ലകളിൽ നിന്നും, അതുപോലെ ഗൾഫിലും മറ്റ് സംസ്ഥാനങ്ങളിലും നിന്നും ഓൺലൈനായി ചേരാം. ഫോൺ അല്ലെങ്കിൽ ലാപ്ടോപ് മതി.',
    },
    {
      q: 'സമയം മാറ്റാമോ?',
      a: '12 മണിക്കൂർ മുൻകൂട്ടി വാട്ട്സ്ആപ്പിൽ അറിയിച്ചാൽ സമയം മാറ്റാം, അധിക ചെലവില്ല.',
    },
  ],
}

export const schools = {
  eyebrow: 'For schools and colleges',
  title: 'Career guidance programmes for schools, colleges and PTAs',
  description:
    'One-to-one counselling for a single student works. A structured programme for a whole batch works better — because the parents, the teachers and the students hear the same thing on the same day.',
  formats: [
    {
      name: 'Stream guidance for a batch',
      detail: 'A 60-minute session for Plus Two students before stream and degree selection, run in Malayalam or English.',
      note: 'Per batch, up to 60 students',
    },
    {
      name: 'Parent evening',
      detail: 'A session for parents on realistic expectations, cost of courses and what the local job market actually pays.',
      note: 'Per session, with Q&A',
    },
    {
      name: 'Individual counselling days',
      detail: 'A counsellor available on campus for 1-on-1 slots, scheduled in advance and reported back to the placement cell.',
      note: 'Per day, 8–10 students',
    },
    {
      name: 'Placement readiness for final years',
      detail: 'Resume review, mock interviews and a 90-day readiness plan for final-year batches.',
      note: 'Per batch, 4 sessions',
    },
  ],
  steps: [
    { title: 'A short call', body: 'Fifteen minutes to understand the batch, the stream mix and what the school or college wants out of it.' },
    { title: 'A written plan', body: 'Dates, format, group size and fees, sent in writing before anything is confirmed.' },
    { title: 'The session', body: 'Delivered online or on campus across Kerala, in Malayalam or English, with a summary for the institution.' },
    { title: 'A follow-up note', body: 'A short report on the common questions, so the placement cell knows what to address next.' },
  ],
  faq: [
    {
      q: 'How is this priced?',
      a: 'Per batch or per day, quoted after a short call. Rates depend on the group size, the number of sessions and whether it is online or on campus. You get the quote in writing before confirming.',
    },
    {
      q: 'Do you travel to the campus?',
      a: 'Yes, within Kerala, for the on-campus formats. Online delivery is available for every format and is the usual choice for parent evenings.',
    },
    {
      q: 'Is this the same as the individual sessions?',
      a: 'The content overlaps, but a batch session cannot replace 1-on-1 counselling. Most institutions run a batch session first and then offer individual slots to the students who need them.',
    },
    {
      q: 'Can you work with government schools?',
      a: 'Yes. Programmes have been priced for both aided and government schools, and a reduced-rate format is available for government institutions on request.',
    },
  ],
}
