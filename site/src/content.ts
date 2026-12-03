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
  // Existing lead endpoint (Google Apps Script writing to the ClaryFi sheet).
  leadEndpoint:
    'https://script.google.com/macros/s/AKfycbyiVLjizQO1y7sXVNmp6KLy7QuRXEqcOihhNBdCZDg-02udFLUia68ArtCwLkSmZKUyyA/exec',
}

export const nav = {
  links: [
    { label: 'How it works', href: '/#how-it-works' },
    { label: 'What you get', href: '/#blueprint' },
    { label: 'Pricing', href: '/#pricing' },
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
        { label: 'Kottayam', href: '/career-guidance-kottayam' },
        { label: 'Kollam', href: '/career-guidance-kollam' },
        { label: 'Trivandrum', href: '/career-guidance-trivandrum' },
      ],
    },
    {
      title: 'Company',
      links: [
        { label: 'About ClaryFi', href: '/#about' },
        { label: 'How it works', href: '/#how-it-works' },
        { label: 'FAQs', href: '/#faq' },
        { label: 'Contact', href: '/#book' },
        { label: 'Privacy policy', href: '/privacy' },
        { label: 'Terms & conditions', href: '/terms' },
      ],
    },
  ],
  legal: `© ${new Date().getFullYear()} ClaryFi. Online career guidance and career counselling in Kerala.`,
  disclaimer:
    'ClaryFi provides career guidance and roadmap insights based on professional understanding and current market knowledge. We are consultants, not a placement agency. We do not guarantee employment, salary levels, admissions or any specific outcome.',
}
