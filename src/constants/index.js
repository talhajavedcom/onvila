export const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'FAQs', href: '/faqs' },
  { label: 'Contact', href: '/contact' },
];

// Used in Footer column 1 — anchor links to sections on /services
export const SERVICE_LINKS = [
  { label: 'Security Services & K9', href: '/services#security' },
  { label: 'Commercial & Office Cleaning', href: '/services#commercial' },
  { label: 'End-of-Tenancy Cleaning', href: '/services#end-of-tenancy' },
  { label: 'Deep Cleaning', href: '/services#deep-clean' },
  { label: 'Post-Construction Cleaning', href: '/services#post-construction' },
];

export const SERVICES = [
  {
    id: 'security',
    title: 'Security Services & K9',
    description:
      'Professional manned guarding, mobile patrols, event security, and K9 security support for commercial sites, private premises, and high-risk locations across Ilford, Essex, and East London.',
    href: '/services#security',
    image: '/images/service-security.jpg',
    sicCode: '80100',
  },
  {
    id: 'commercial',
    title: 'Commercial & Office Cleaning',
    description: 'Reliable, scheduled cleaning for offices, retail spaces, and commercial buildings across Ilford and Essex — DBS-checked, insured, eco-friendly.',
    href: '/services#commercial',
    image: '/images/service-commercial.jpg',
    sicCode: '81210',
  },
  {
    id: 'end-of-tenancy',
    title: 'End-of-Tenancy Cleaning',
    description: 'Professional end-of-tenancy cleans for landlords, tenants, and letting agents in Ilford and East London — bringing properties back to full standard.',
    href: '/services#end-of-tenancy',
    image: '/images/service-tenancy.jpg',
    sicCode: '81210',
  },
  {
    id: 'deep-clean',
    title: 'Deep Cleaning',
    description: "Intensive top-to-bottom deep cleans for residential and commercial properties — covering every surface standard cleaning doesn't reach.",
    href: '/services#deep-clean',
    image: '/images/service-deep.jpg',
    sicCode: '81210',
  },
  {
    id: 'post-construction',
    title: 'Post-Construction Cleaning',
    description: 'Specialist cleaning after building or renovation works — removing dust, debris, and construction residue so your property is pristine and ready to use.',
    href: '/services#post-construction',
    image: '/images/service-construction.jpg',
    sicCode: '81210',
  },
];

export const SERVICE_FEATURES = {
  security: [
    'Manned guarding for sites, offices, and private premises',
    'K9 security support for deterrence and rapid response',
    'Visible patrol presence for events and high-risk locations',
    'Professional, reliable coverage tailored to your schedule',
  ],
  commercial: ['Daily, weekly, or monthly contract schedules', 'Flexible around your opening hours', 'Eco-friendly, non-toxic cleaning products', 'DBS-checked, fully insured operatives'],
  'end-of-tenancy': ['Full property clean to landlord/agent standard', 'Appliances, bathrooms, windows all included', 'Available at short notice', 'Letting agent and landlord approved'],
  'deep-clean': ['Full top-to-bottom intensive clean', 'Grout, tiles, oven, and appliances deep cleaned', 'Carpets, upholstery, and hard floors treated', 'Ideal for pre-market, post-event, or periodic hygiene'],
  'post-construction': ['Dust, debris, and residue removal', 'Window and frame cleaning post-build', 'Floor scrubbing and coating removal', 'Ready-to-occupy finish guaranteed'],
};

export const FEATURES = [
  {
    id: 'ilford',
    title: 'Ilford & East London',
    description: 'Based in IG3, Ilford — we serve Essex and East London with fast, reliable cleaning scheduling.',
    icon: 'map',
  },
  {
    id: 'dbs',
    title: 'DBS-Checked & Insured',
    description: 'Every operative is DBS checked and covered by full public and employer liability insurance.',
    icon: 'shield',
  },
  {
    id: 'eco',
    title: 'Eco-Friendly Products',
    description: 'We prioritise environmentally responsible, non-toxic cleaning products on every job.',
    icon: 'leaf',
  },
];

export const FAQ_CATEGORIES = [
  {
    category: 'General Questions',
    items: [
      {
        q: 'What areas do you cover?',
        a: 'We are based in Ilford IG3 and cover Goodmayes, Chadwell Heath, Barking, Dagenham, East Ham, and surrounding East London and Essex areas.',
      },
      {
        q: 'Are your staff DBS checked?',
        a: 'Yes. All Onvila operatives are DBS checked and covered by full public and employer liability insurance before any job.',
      },
      {
        q: 'Do you use eco-friendly products?',
        a: 'Yes. We use professional-grade, environmentally responsible cleaning products. Let us know if you have sensitivities or specific product preferences.',
      },
      {
        q: 'How do I get a quote?',
        a: "Click any 'Get a Quote' button, describe your cleaning or security requirement, and we respond within 24 hours.",
      },
    ],
  },
  {
    category: 'Security Services',
    items: [
      {
        q: 'Do you provide K9 security services?',
        a: 'Yes. We can arrange security services with K9 support for sites, premises, and situations that require a stronger visible deterrent.',
      },
      {
        q: 'What types of security work do you cover?',
        a: 'We offer manned guarding, patrol-based support, and K9 security services for commercial premises, private property, and events across Ilford, Essex, and East London.',
      },
    ],
  },
  {
    category: 'Commercial Cleaning',
    items: [
      {
        q: 'Do you offer regular contract cleaning?',
        a: 'Yes. Daily, weekly, and monthly contracts available — tailored to your premises and hours.',
      },
      {
        q: 'Can you work outside business hours?',
        a: 'Absolutely. Early morning, evening, and weekend scheduling available at no extra complication.',
      },
    ],
  },
  {
    category: 'End-of-Tenancy & Deep Cleaning',
    items: [
      {
        q: 'What does an end-of-tenancy clean include?',
        a: 'All rooms, kitchen appliances inside and out, bathroom sanitisation, windows (internal), skirting boards, and floors — to landlord/agent standard.',
      },
      {
        q: 'Can you do an end-of-tenancy clean at short notice?',
        a: 'Yes. Contact us directly by phone for urgent bookings and we will do our best to accommodate.',
      },
      {
        q: 'How long does a deep clean take?',
        a: 'Residential deep cleans typically take 4–8 hours depending on size. We will give an accurate estimate in your quote.',
      },
    ],
  },
  {
    category: 'Post-Construction Cleaning',
    items: [
      {
        q: 'What does post-construction cleaning cover?',
        a: 'Removing dust, debris, mortar, adhesive, paint, and construction residue from all surfaces, windows, frames, and floors — leaving the property ready to occupy.',
      },
      {
        q: 'When should I book a post-construction clean?',
        a: 'After all trades have finished and before any furniture is moved in. We coordinate with your project timeline.',
      },
    ],
  },
];

export const CONTACT_INFO = {
  phone: '07940773134',
  email: 'alvarezbeatriuvila@gmail.com',
  address: 'Flat 10 25a Goodmayes Rd, Ilford, Essex, England, IG3 9FH',
};

export const FOOTER_COL_1 = [
  { label: 'Security Services & K9', href: '/services#security' },
  { label: 'Commercial & Office Cleaning', href: '/services#commercial' },
  { label: 'End-of-Tenancy Cleaning', href: '/services#end-of-tenancy' },
  { label: 'Deep Cleaning', href: '/services#deep-clean' },
  { label: 'Post-Construction Cleaning', href: '/services#post-construction' },
];

export const FOOTER_COL_2 = [
  { label: 'About Us', href: '/about' },
  { label: 'FAQs', href: '/faqs' },
  { label: 'Contact', href: '/contact' },
  { label: 'Privacy Policy', href: '/privacy-policy' },
];

export const SIC_CODES = [
  { code: '80100', label: 'Private security activities' },
  { code: '81210', label: 'General cleaning of buildings' },
];

export const FORM_SERVICE_OPTIONS = [
  { value: 'Security Services & K9', label: 'Security Services & K9' },
  { value: 'Commercial & Office Cleaning', label: 'Commercial & Office Cleaning' },
  { value: 'End-of-Tenancy Cleaning', label: 'End-of-Tenancy Cleaning' },
  { value: 'Deep Cleaning', label: 'Deep Cleaning' },
  { value: 'Post-Construction Cleaning', label: 'Post-Construction Cleaning' },
  { value: 'Other', label: 'Other / Not Sure' },
];
