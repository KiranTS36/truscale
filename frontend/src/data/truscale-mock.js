// TruScale Mock Data - Mavan structure with Epicslope visual rhythm

const portraitImages = [
  "https://images.unsplash.com/photo-1563279004-a1dfc38cba96?crop=entropy&cs=srgb&fm=jpg&q=85",
  "https://images.unsplash.com/photo-1779398261543-f67049f90415?crop=entropy&cs=srgb&fm=jpg&q=85",
  "https://images.unsplash.com/photo-1556761175-b413da4baf72?crop=entropy&cs=srgb&fm=jpg&q=85",
  "https://images.unsplash.com/photo-1541746972996-4e0b0f43e02a?crop=entropy&cs=srgb&fm=jpg&q=85"
];

const officeImages = [
  "https://images.unsplash.com/photo-1771652827413-03405ab1b8fb?crop=entropy&cs=srgb&fm=jpg&q=85",
  "https://images.unsplash.com/photo-1785170392017-bf995656f67e?crop=entropy&cs=srgb&fm=jpg&q=85",
  "https://images.unsplash.com/photo-1522071820081-009f0129c71c?crop=entropy&cs=srgb&fm=jpg&q=85"
];

export const heroData = {
  badge: "Growth Marketing",
  title: "Growth without the guesswork.",
  subtitle: "We're the growth team you wish you had in-house.",
  description: "Strategy. Creative. Media. Analytics. One accountable team.",
  cta: "Work with us",
  secondaryCta: "See our services",
  image: officeImages[0]
};

export const problemData = {
  kicker: "The problem",
  title: "Most brands struggle to scale profitably.",
  subtitle: "Growth gets expensive when strategy, creative, media, and measurement are split across too many hands.",
  items: [
    {
      title: "Agencies overpromise, underdeliver",
      description: "Beautiful decks. Mediocre results."
    },
    {
      title: "Freelancers can't own the full picture",
      description: "Great at their craft. Limited by scope."
    },
    {
      title: "In-house teams are expensive and slow to build",
      description: "Six months to hire. Six figures to pay."
    }
  ]
};

export const positioningData = {
  kicker: "Positioning",
  title: "Not an agency. Not freelancers.",
  subtitle: "A fractional growth team that operates like your best in-house hire.",
  points: [
    "Experienced operators, not account managers",
    "Weekly output, not monthly reports",
    "Full ownership, not siloed specialists"
  ],
  comparison: {
    legacy: ["Handoffs", "Vanity metrics", "Slow feedback loops"],
    truscale: ["One owner", "Revenue metrics", "Weekly shipping"]
  }
};

export const whoWeAreData = {
  kicker: "Who we are",
  title: "Built by operators who've been in your shoes.",
  description: "We've scaled brands from scratch. We know what works because we've done it inside high-growth teams.",
  image: officeImages[2],
  principles: ["Owner mindset", "Fast feedback", "Clean execution"]
};

export const whatWeDoData = {
  kicker: "What we do",
  title: "End-to-end growth. Owned by one team.",
  subtitle: "The work that usually sits between strategy and execution is exactly where we operate.",
  items: [
    {
      title: "Paid acquisition that scales",
      description: "Meta, Google, TikTok, and LinkedIn managed around payback."
    },
    {
      title: "Creative that performs",
      description: "Ad concepts, statics, video, UGC, and copy built to test fast."
    },
    {
      title: "Landing pages that convert",
      description: "Message-matched pages, CRO, experimentation, and iteration."
    },
    {
      title: "Email & SMS that drive LTV",
      description: "Flows, campaigns, segmentation, and retention automation."
    },
    {
      title: "Analytics you can trust",
      description: "Tracking, attribution, dashboards, and reporting discipline."
    }
  ]
};

export const howWeDoData = {
  kicker: "How we work",
  title: "A simple loop. Repeated relentlessly.",
  steps: [
    {
      number: "01",
      title: "Audit",
      description: "We analyze your funnel, find the leaks, and prioritize the fixes."
    },
    {
      number: "02",
      title: "Decide",
      description: "Clear plan. Clear priorities. Clear milestones."
    },
    {
      number: "03",
      title: "Deploy",
      description: "We ship weekly, test fast, and scale what works."
    },
    {
      number: "04",
      title: "Compound",
      description: "Continuous improvement across creative, media, and conversion."
    }
  ]
};

export const servicesData = [
  {
    id: "paid-media",
    eyebrow: "Acquisition",
    title: "Paid Media",
    summary: "Full-funnel media buying built around CAC, ROAS, and payback — not platform vanity metrics.",
    items: ["Meta", "Google", "TikTok", "LinkedIn"],
    outcome: "CAC / ROAS / Payback",
    image: officeImages[0]
  },
  {
    id: "creative-content",
    eyebrow: "Creative",
    title: "Creative & Content",
    summary: "A steady pipeline of testable concepts, statics, video, UGC, and copy designed to earn attention.",
    items: ["Static ads", "Video", "UGC", "Copy"],
    outcome: "CTR / CVR / Thumbstop",
    image: officeImages[2]
  },
  {
    id: "landing-pages",
    eyebrow: "Conversion",
    title: "Landing Pages",
    summary: "Message-matched pages and rapid experiments that turn more of your existing traffic into revenue.",
    items: ["Design", "Development", "A/B testing", "CRO"],
    outcome: "CVR / AOV / Revenue",
    image: officeImages[1]
  },
  {
    id: "email-sms",
    eyebrow: "Retention",
    title: "Email & SMS",
    summary: "Lifecycle flows and campaigns that increase repeat purchase, LTV, and owned-channel revenue.",
    items: ["Flows", "Campaigns", "Segments", "Automation"],
    outcome: "LTV / Repeat rate",
    image: officeImages[2]
  },
  {
    id: "analytics",
    eyebrow: "Measurement",
    title: "Analytics",
    summary: "Clean tracking, decision-ready dashboards, and attribution inputs your team can actually trust.",
    items: ["Tracking", "Dashboards", "Attribution", "Reporting"],
    outcome: "Confidence / Speed",
    image: officeImages[0]
  }
];

export const teamData = {
  filters: ["All", "Leadership", "Advisory"],
  members: [
    {
      id: "kiran-rathore",
      name: "Kiran Rathore",
      role: "Founder",
      category: "Leadership",
      background: "Ex-Growth, FableStreet",
      image: portraitImages[0],
      bio: "Kiran has built and led growth systems across D2C, performance media, creative testing, and retention. He works closest to the revenue number and keeps strategy tied to weekly execution.",
      highlights: ["Scaled D2C growth programs", "Built creative testing systems", "Owned full-funnel P&L thinking"],
      expertFrom: ["FableStreet", "D2C", "Growth"]
    },
    {
      id: "abr-bharadwaj",
      name: "ABR Bharadwaj",
      role: "Partner",
      category: "Leadership",
      background: "Ex-Growth, MamaEarth",
      image: portraitImages[1],
      bio: "ABR brings deep operating experience across acquisition, funnel diagnosis, and high-velocity experimentation. He focuses on turning fragmented marketing efforts into one accountable growth engine.",
      highlights: ["Growth leadership at scale", "Performance media systems", "Experiment-led operating rhythm"],
      expertFrom: ["MamaEarth", "Acquisition", "Retention"]
    },
    {
      id: "mayank-jain",
      name: "Mayank Jain",
      role: "Advisor",
      category: "Advisory",
      background: "Ex-CMO, Snapdeal",
      image: portraitImages[2],
      bio: "Mayank advises on brand, category growth, and leadership decision-making shaped by years of operating at scale. He helps the team pressure-test strategy from a CMO lens.",
      highlights: ["CMO-level growth strategy", "Marketplace scale experience", "Brand and performance alignment"],
      expertFrom: ["Snapdeal", "Brand", "Strategy"]
    },
    {
      id: "mohit-sethi",
      name: "Mohit Sethi",
      role: "Advisor",
      category: "Advisory",
      background: "Ex-VP, OLX",
      image: portraitImages[3],
      bio: "Mohit advises on growth operating models, monetization, and scaling teams through ambiguity. His lens is practical: fewer slides, sharper choices, faster loops.",
      highlights: ["VP-level operating experience", "Marketplace and consumer scale", "Monetization and growth strategy"],
      expertFrom: ["OLX", "Scale", "Monetization"]
    }
  ]
};

export const resultsData = [
  { category: "D2C Fashion", metric: "5.5x", description: "Revenue growth in 6 months", detail: "Creative + media reset" },
  { category: "Health & Wellness", metric: "3.8x", description: "ROAS improvement", detail: "Offer and funnel rebuild" },
  { category: "Pet Care", metric: "5x", description: "Scale in 5 months", detail: "Paid social expansion" },
  { category: "Agri-Tech", metric: "7.2", description: "Average ROAS", detail: "Full-funnel optimization" },
  { category: "E-commerce", metric: "20x", description: "Organic traffic growth", detail: "Content and CRO system" },
  { category: "D2C Jewellery", metric: "₹40Cr", description: "ARR scaled", detail: "Compounding growth loop" }
];

export const testimonialsData = [
  {
    quote: "They don't feel like vendors. They feel like our growth team.",
    author: "Founder",
    role: "D2C Brand",
    company: "Portfolio client"
  },
  {
    quote: "Finally, a team that ships as fast as we do.",
    author: "CEO",
    role: "B2B SaaS",
    company: "Growth-stage company"
  },
  {
    quote: "Best decision we made this year.",
    author: "Co-founder",
    role: "Health Tech",
    company: "Consumer brand"
  }
];

export const clientLogos = [
  "Zavya", "Propelld", "Trisu", "Somer Sault",
  "Guugly Wuugly", "Cranberry", "Moe Puppy", "Shoet",
  "Material Kart", "Karta", "Axten"
];

export const statsData = [
  { value: "20+", label: "Brands" },
  { value: "15x", label: "Best Growth" },
  { value: "₹400Cr+", label: "Ad Spend" },
  { value: "10+ yrs", label: "Avg Experience" }
];
