export const steps = [
  [
    'Get found',
    'Search-friendly pages and Google setup help customers discover you.',
    [
      ['Google SEO', 'Clean URLs, meta tags & schema'],
      ['Maps Ready', 'Google Business Profile setup'],
      ['Fast Load', 'Pre-rendered pages built for speed'],
      ['Sitemap', 'Auto-indexed on Search Console']
    ]
  ],
  [
    'Earn trust',
    'A clean, fast design shows you are a serious business.',
    [
      ['Mobile First', 'Sharp on phones & desktops'],
      ['SSL Secure', 'HTTPS padlock & safe forms'],
      ['Clear Offer', 'Services & pricing up front'],
      ['Brand Look', 'Custom layout, no generic clutter']
    ]
  ],
  [
    'Get enquiries',
    'Clear call and form buttons turn visitors into leads.',
    [
      ['WhatsApp', 'One-tap direct chat button'],
      ['Package Pick', 'Clients choose their plan upfront'],
      ['Auto-Reply', 'Instant styled email confirmation'],
      ['Lead Alerts', 'Every enquiry hits your inbox']
    ]
  ],
  [
    'Grow',
    'You see what people respond to and put effort where it pays.',
    [
      ['Analytics', 'See which pages bring traffic'],
      ['Dashboard', 'All client leads in one place'],
      ['Scalable', 'Add pages or bookings anytime'],
      ['Support', '1–3 months post-launch care']
    ]
  ]
]

export const plans = [
  [
    'Starter',
    '₹18,000',
    'Up to 5 pages',
    [
      'Home, About, Services, Gallery, Contact',
      'Contact form and WhatsApp button',
      'Google Maps and Business Profile setup',
      'SSL, 2 revision rounds, 1 month support'
    ]
  ],
  [
    'Growth',
    '₹25,000',
    'Up to 8 pages',
    [
      'Everything in Starter',
      'Custom design, blog and lead dashboard',
      'Analytics and Search Console',
      '3 revision rounds, 2 months support'
    ]
  ],
  [
    'Scale',
    '₹35,000',
    'Up to 10 pages',
    [
      'Everything in Growth',
      '3D and scroll animation',
      'Online orders or bookings, payment setup (gateway fees extra)',
      'Keyword research, schema, 3 months support'
    ]
  ]
]

const p = (nav, title, desc, h1, points = []) => ({
  nav,
  title: title + ' | myarux',
  desc,
  h1,
  points
})

export const pages = {
  '/': p(
    'Home',
    'Website Development Agency in India',
    'Responsive, SEO-ready websites from ₹18,000 that help your business get found on Google, build trust, and turn visitors into enquiries.',
    'We create websites that grow your business'
  ),

  '/about': p(
    'About',
    'About Us',
    'myarux is a website development agency in India building fast, SEO-ready, conversion-focused websites for growing businesses.',
    'A web partner focused on your business growth',
    [
      [
        'Built for enquiries, not just looks',
        'Most agency websites look decent in a screenshot but fail to bring calls or WhatsApp messages. We design every headline, section, and button around one goal: turning visitors into paying customers.'
      ],
      [
        'Fast, modern engineering',
        'We do not hand you a bloated template that takes 6 seconds to open on 4G. Every myarux website is custom-coded, pre-rendered for Google, and tuned to load smoothly on budget smartphones.'
      ],
      [
        'Transparent Indian pricing',
        'No vague "contact us for a quote" games or hidden monthly traps. Our packages start at ₹18,000 with clear deliverables, defined revision rounds, and post-launch support written upfront.'
      ],
      [
        'Direct communication, zero middlemen',
        'You talk directly with the people designing and building your website. That means faster changes, clearer advice, and a site that actually reflects how your business works.'
      ],
      [
        'Full ownership from day one',
        'Your domain, your content, and your customer leads belong 100% to you. We set everything up cleanly so you are never locked into a single vendor.'
      ]
    ]
  ),

  '/services': p(
    'Services',
    'Website Development Services',
    'Custom web design, development, technical SEO, online stores, and booking websites built for Indian businesses.',
    'Everything you need to win customers online',
    [
      [
        'Custom business websites',
        'High-trust websites for shops, clinics, coaching centres, real estate firms, and service brands. Designed to explain your offer in seconds and drive direct calls, WhatsApp chats, and form leads.'
      ],
      [
        'Search engine optimisation (SEO)',
        'Technical SEO baked into the code—clean URLs, per-page meta tags, structured schema, XML sitemaps, and Google Search Console setup so local and national buyers can actually find you.'
      ],
      [
        'Online stores & booking systems',
        'Sell products or accept appointment bookings directly on your own domain. Includes product catalogues, cart flows, order notifications, and Razorpay or UPI payment gateway integration.'
      ],
      [
        'Website redesign & speed upgrades',
        'Already have a slow or outdated website that is losing mobile visitors? We rebuild your layout, fix broken mobile screens, tighten your copy, and preserve your existing Google rankings.'
      ],
      [
        'Lead capture & WhatsApp automation',
        'Every enquiry form is connected to instant email alerts, automatic client confirmation replies, and a central lead dashboard so you never miss a hot prospect.'
      ]
    ]
  ),

  '/web-design': p(
    'Web design',
    'Web Design and Development',
    'Custom responsive website design and development engineered for mobile speed, brand authority, and higher conversions.',
    'Design that earns trust in the first 5 seconds',
    [
      [
        'Built for Indian mobile traffic',
        'Over 80% of your visitors will open your website on a phone. We design for thumb-friendly navigation, readable fonts, and instant tap-to-call or WhatsApp actions before scaling up to laptops.'
      ],
      [
        'Sub-2-second load performance',
        'Slow websites kill enquiries before your headline even appears. We use lightweight code, compressed assets, and pre-rendered HTML so pages open fast even on patchy mobile networks.'
      ],
      [
        'Custom brand identity, not recycled templates',
        'Your colours, typography, and layout are tailored to your industry. Whether you run a premium furniture showroom or a neighbourhood clinic, your site looks established and distinct from competitors.'
      ],
      [
        'Conversion-focused page structure',
        'We place your value proposition, social proof, pricing clarity, and contact triggers in the exact order buyers expect—removing friction so more visitors actually reach out.'
      ],
      [
        'Interactive polish that feels premium',
        'Smooth scrolling, subtle reveal animations, and optional 3D visuals (in our Scale package) give your brand a modern edge without sacrificing readability or speed.'
      ],
      [
        'Clean, maintainable codebase',
        'Built with modern React and semantic HTML so adding new services, offers, or landing pages later is quick and affordable.'
      ]
    ]
  ),

  '/seo': p(
    'SEO',
    'SEO for Business Websites',
    'Technical and on-page SEO for Indian businesses: clean URLs, schema markup, Google Business Profile, and Search Console setup.',
    'Show up when customers search for what you sell',
    [
      [
        'Pre-rendered HTML for instant indexing',
        'Standard React websites often show a blank page to search crawlers. Every myarux site is pre-rendered into real HTML so Google reads your headings, services, and pricing immediately.'
      ],
      [
        'Local SEO & Google Business Profile',
        'Most service businesses win their best clients locally. We connect your website with Google Maps and your Google Business Profile so you appear in "near me" and city-specific searches.'
      ],
      [
        'Structured Schema markup',
        'We embed JSON-LD schema for your business, service packages, breadcrumbs, and FAQs—helping Google display richer, more trustworthy results for your brand.'
      ],
      [
        'On-page keyword architecture',
        'Every page gets a dedicated URL, unique title tag, meta description, and heading hierarchy written around the exact terms your customers type into Google.'
      ],
      [
        'Sitemap & Search Console submission',
        'At launch, we generate your XML sitemap, configure robots.txt, and submit your site to Google Search Console so you can track real impressions and clicks.'
      ],
      [
        'Honest, long-term strategy',
        'No fake "Rank #1 overnight" promises or spammy backlinks that get domains penalised. We build a rock-solid technical base that compounds in value month after month.'
      ]
    ]
  ),

  '/online-stores': p(
    'Online stores',
    'Online Stores and Booking Websites',
    'E-commerce and booking websites that let customers browse, order, and pay online without marketplace commissions.',
    'Turn your website into a 24/7 sales counter',
    [
      [
        'Zero marketplace commissions',
        'Stop losing 15–30% of every sale to third-party platforms. Sell directly on your own domain, keep your full margin, and own your customer database.'
      ],
      [
        'Clean, fast product & service catalogues',
        'Organise items by category, price, and variants with crisp photos and clear descriptions so buyers can find what they want in two taps.'
      ],
      [
        'WhatsApp & checkout order flows',
        'Choose what fits your buyers best: full online checkout with Razorpay/UPI (gateway fees extra) or instant WhatsApp order forwarding with pre-filled cart details.'
      ],
      [
        'Appointment & table bookings',
        'Ideal for clinics, salons, consultants, and restaurants. Let customers pick a service and preferred time slot online instead of playing phone tag.'
      ],
      [
        'Instant order notifications & dashboard',
        'Every order or booking triggers an email alert and lands in your admin view so your team can confirm and fulfil requests quickly.'
      ]
    ]
  ),

  '/process': p(
    'Process',
    'Our Website Development Process',
    'A clear 4-step workflow from discovery call to Google launch, typically completed in 2 to 4 weeks.',
    'From first conversation to live launch—without the chaos',
    [
      [
        '1. Discovery & page plan (Days 1–2)',
        'We understand your business, target customers, and competitors. Together we finalise the exact pages, features, and package price before writing a single line of code.'
      ],
      [
        '2. Design & copy direction (Days 3–7)',
        'We craft the visual layout, colour palette, and headline structure for your approval. You review it on your own phone and laptop and share feedback during your included revision rounds.'
      ],
      [
        '3. Development & SEO build (Days 8–14)',
        'We build the responsive site, wire up your contact forms, WhatsApp buttons, auto-reply emails, schema markup, and speed optimisations, then test across real mobile and desktop browsers.'
      ],
      [
        '4. Launch & Google indexing (Day 15+)',
        'We connect your domain, activate SSL security, submit your sitemap to Google Search Console, and hand over your admin access—backed by 1 to 3 months of post-launch support.'
      ]
    ]
  ),

  '/industries': p(
    'Industries',
    'Websites for Local & Growing Businesses',
    'Tailored websites for retail shops, furniture brands, clinics, coaching institutes, restaurants, and service firms across India.',
    'Websites built around how your industry actually sells',
    [
      [
        'Retail, furniture & showrooms',
        'Showcase collections with high-resolution galleries, dimensions, and instant WhatsApp quote buttons so buyers shortlist products before walking into your store.'
      ],
      [
        'Clinics, dentists & healthcare',
        'Build immediate patient confidence with doctor profiles, treatment breakdowns, clinic timings, Google Maps directions, and one-tap appointment requests.'
      ],
      [
        'Coaching institutes & educators',
        'Highlight courses, batch schedules, fee structures, and student results—paired with quick admission enquiry forms for parents and students.'
      ],
      [
        'Restaurants, cafes & cloud kitchens',
        'Mobile-friendly menus, direct table reservation links, location pins, and direct ordering links that save you aggregator commissions.'
      ],
      [
        'Contractors, interiors & B2B services',
        'Present past projects, clear service packages, and structured enquiry forms that filter out time-wasters and bring serious project leads.'
      ]
    ]
  ),

  '/why-a-website': p(
    'Why a website',
    'Why Your Business Needs a Website',
    'Why relying only on Instagram or WhatsApp costs you customers—and how a professional website pays for itself.',
    'Why Instagram and word-of-mouth are no longer enough',
    [
      [
        'People Google you before they call',
        'Even when a friend refers your business, the first thing a customer does is search your name on Google. If they find nothing—or a broken page—they quietly call your competitor instead.'
      ],
      [
        'You own your space, not an algorithm',
        'Instagram reach drops overnight whenever the algorithm changes, and accounts can be restricted without warning. Your website is a permanent asset you control 100%.'
      ],
      [
        'Instant credibility to charge fair prices',
        'A sharp, fast website signals that you are an established, reliable business. It helps you win higher-value clients who would otherwise hesitate to pay advance deposits.'
      ],
      [
        'Works 24/7 while you focus on delivery',
        'Your website answers common questions, shows your packages, and collects qualified enquiries at 11 PM on a Sunday—without you repeating the same details on 20 phone calls.'
      ],
      [
        'One or two clients cover the entire cost',
        'With packages starting at ₹18,000, a website is not an expense—it is a one-time investment that often pays for itself from the very first few enquiries it brings in.'
      ]
    ]
  ),

  '/maintenance': p(
    'Care',
    'Website Maintenance and Support',
    'Post-launch updates, security monitoring, backups, and technical fixes to keep your business website fast and reliable.',
    'Peace of mind after your website goes live',
    [
      [
        'Included post-launch support',
        'Every package includes free support after launch—1 month on Starter, 2 months on Growth, and 3 months on Scale—so any early tweaks or questions are handled quickly.'
      ],
      [
        'Content & offer updates',
        'Need to update prices, swap festival banners, add new project photos, or post a new service? Send us the details and we keep your site fresh without you touching code.'
      ],
      [
        'Backups & uptime protection',
        'Regular copies of your website code and lead database ensure your business data stays safe and can be restored quickly if anything ever goes wrong.'
      ],
      [
        'Security & form reliability',
        'We keep dependencies patched, SSL certificates active, and your contact form / email delivery tested so you never silently lose customer enquiries.'
      ],
      [
        'Flexible ongoing care',
        'Once your free support window ends, you can opt for a simple pay-as-you-go update or a light annual care plan—only pay for what you actually use.'
      ]
    ]
  ),

  '/packages': p(
    'Packages',
    'Website Packages and Pricing in India',
    'Clear website development packages at ₹18,000, ₹25,000, and ₹35,000 with responsive design, SEO, and post-launch support.',
    'Clear packages with zero hidden surprises'
  ),

  '/faq': p(
    'FAQ',
    'Frequently Asked Questions',
    'Honest answers about website pricing, timelines, domain costs, SEO, revisions, and support at myarux.',
    'Clear answers before we start',
    [
      [
        'Is the domain and hosting included in the package price?',
        'Domain charges are extra (typically ₹800–₹1,200/year for a .in or .com domain) and are registered directly in your name so you have 100% ownership. We help you choose and set up the most cost-effective hosting for your package.'
      ],
      [
        'How long does it take to build my website?',
        'A Starter website usually launches in 7–12 days, Growth in 2–3 weeks, and Scale in 3–4 weeks—depending on how quickly you share your business details and approve designs.'
      ],
      [
        'Will my website rank on Google?',
        'Every site is built with strong technical SEO (pre-rendered HTML, meta tags, schema, sitemap, and Search Console setup). Your brand name typically appears within 1–2 weeks; competitive keywords grow over 2–4 months with consistent content and local reviews.'
      ],
      [
        'How do payments work?',
        'We keep it simple and safe: 50% advance to start the project and lock your slot, and the remaining 50% only after you review and approve the finished website before final launch.'
      ],
      [
        'What if I do not have photos or written text ready?',
        'No problem. We help structure and write clear, persuasive copy based on a short call with you, and can use clean stock imagery or guide you on taking simple phone photos of your business.'
      ],
      [
        'Can I upgrade or add more pages later?',
        'Yes. You can start with the ₹18,000 Starter package today and add extra pages, a blog, or online payments later as your business grows.'
      ],
      [
        'Will my website work properly on mobile phones?',
        'Yes. Every page is designed mobile-first and tested on both Android and iPhone screens before launch.'
      ]
    ]
  ),

  '/contact': p(
    'Contact',
    'Contact Us',
    'Send your website enquiry to myarux. Tell us your package and goals and get a response within 24 hours.',
    'Tell us about your business'
  )
}