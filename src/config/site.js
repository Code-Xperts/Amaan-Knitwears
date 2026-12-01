/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  AMAAN KNITWEARS — CENTRAL SITE CONFIGURATION
 * ─────────────────────────────────────────────────────────────────────────────
 *  All business content lives here. Edit this file only; no component changes
 *  are needed.
 *
 *  RULES
 *  • Anything marked  TODO(verify)  is a placeholder. Replace before launch.
 *  • Numeric statistics stay `null` until verified. A `null` value hides the
 *    number and shows the neutral caption instead. Never invent figures.
 *  • Set `enabled: false` on any service, quality check or sustainability
 *    practice the company does not actually perform.
 *  • Images: `kind: 'artwork'` = illustrative SVG; `kind: 'photo'` = real
 *    Amaan Knitwears photography. Put real photos (WebP/AVIF, ~1600px wide)
 *    in /public/images/photos/ and update `src`, `alt`, `kind`.
 *    Gallery items also take `ratio` (width/height, e.g. '4/3') to avoid layout shift.
 * ─────────────────────────────────────────────────────────────────────────────
 */

const art = (name, alt) => ({ src: `/images/art/${name}.svg`, alt, kind: 'artwork' });

/**
 * IMAGE SOURCES
 *  kind: 'stock'   = licensed stock photo (representative, NOT Amaan's facility)
 *  kind: 'own'     = Amaan Knitwears' own photography (use this once real photos are added)
 *  kind: 'artwork' = illustration
 * Credits are listed on /credits.html (generated at build) and shown on images whose licence requires it.
 */
const pexels = (id) => ({ source: 'Pexels', url: `https://www.pexels.com/photo/${id}/`, license: 'Pexels License', licenseUrl: 'https://www.pexels.com/license/' });
const photo = (name, alt, credit, { hero = false } = {}) => ({
  src: `/images/photos/${name}-1600.webp`,
  srcSet: `/images/photos/${name}-800.webp 800w, /images/photos/${name}-1600.webp 1600w${hero ? `, /images/photos/${name}-2400.webp 2400w` : ''}`,
  alt,
  kind: 'stock',
  credit,
});

const IMG = {
  yarnHanks: photo('dyed-yarn-hanks', 'Dyed yarn hanks in a spectrum of colours hanging in a dye workshop', pexels(3769010), { hero: true }),
  millFloor: photo('textile-mill-floor', 'Rows of industrial textile machines on a mill floor', pexels(18293962)),
  windingLine: photo('yarn-winding-line', 'Operator working on a yarn winding line in a textile factory', pexels(39351225)),
  factoryWorker: photo('textile-factory-worker', 'Textile factory worker operating processing machinery', pexels(31336010)),
  conesCreel: photo('yarn-cones-creel', 'Yarn cones loaded on a creel in a textile mill', pexels(6717035)),
  threadCones: photo('thread-cones-machine', 'Coloured thread cones mounted on an industrial machine', pexels(19644395)),
  spectrumCones: photo('colour-spectrum-cones', 'Wall of thread cones arranged across a colour spectrum', pexels(20190770)),
  dyedSkeins: photo('dyed-yarn-skeins', 'Dyed yarn skeins in burgundy, red, grey and blue', pexels(2062069)),
  naturalSkeins: photo('natural-yarn-skeins', 'Yarn skeins in natural grey, cream, blue and rose tones', pexels(2070676)),
  fabricRolls: photo('fabric-rolls-colours', 'Dyed fabric rolls in a range of colours', pexels(18359544)),
  stackedFabric: photo('stacked-dyed-fabric', 'Stacked folds of dyed fabric', pexels(365066)),
  indigoFabric: photo('indigo-dyed-fabric', 'Indigo-dyed fabric pieces laid out to dry', pexels(34558680)),
  softwareTeam: photo('software-team', 'Two software developers reviewing code together on a laptop', pexels(12899191)),
  cordSpools: photo('cord-spools', 'Spools of dyed cord and yarn in bright colours', pexels(15391103)),
  jetMachine: photo('jet-dyeing-machine', 'Stainless steel fabric dyeing machines in a dye house', {
    source: 'Wikimedia Commons',
    author: 'RAJIVVASUDEV',
    url: 'https://commons.wikimedia.org/wiki/File:Dyeing_machines.jpg',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    changes: 'Resized and converted to WebP',
  }),
};

export const company = {
  name: 'Amaan Knitwears',
  shortName: 'Amaan',
  tagline: 'Textile Dyeing & Processing',
  description:
    'Amaan Knitwears provides professional textile dyeing and processing solutions focused on colour consistency, quality, and reliable manufacturing partnerships.',
  footerIntro:
    'Since 2000, a textile dyeing and processing partner for garment manufacturers, textile businesses, brands and exporters, focused on consistent colour and dependable processing.',
  siteUrl: 'https://www.amaanknitwears.com', // TODO(verify): production domain (used for canonical, sitemap, OG)
  foundedYear: 2000,
};

export const contact = {
  email: 'Khan@amaanknitwears.com',
  phone: '0333 4384004',
  phoneHref: '+923334384004', // international format for tel: links
  location: 'Mustfa Abad, Kasur',
  address: {
    street: '1-Km Rohai Nala, Opposite Bismillah Housing Society II, 40 Km Feroz Pur Road',
    city: 'Mustfa Abad, Kasur',
    region: 'Punjab',
    postalCode: '',
    country: 'Pakistan',
  },
  businessHours: [
    { days: 'Monday – Saturday', hours: '9:00 AM – 6:00 PM' }, // TODO(verify)
    { days: 'Sunday', hours: 'Closed' }, // TODO(verify)
  ],
  /**
   * Google Maps embed + directions, built from the address.
   * For an exact pin: open Google Maps → find the factory → Share → "Embed a map" → paste its src here.
   */
  mapEmbedUrl: 'https://www.google.com/maps?q=1-Km%20Rohai%20Nala%2C%20Opposite%20Bismillah%20Housing%20Society%20II%2C%2040%20Km%20Feroz%20Pur%20Road%2C%20Mustafa%20Abad%2C%20Kasur%2C%20Punjab%2C%20Pakistan&output=embed',
  mapLink: 'https://www.google.com/maps/search/?api=1&query=1-Km%20Rohai%20Nala%2C%20Opposite%20Bismillah%20Housing%20Society%20II%2C%2040%20Km%20Feroz%20Pur%20Road%2C%20Mustafa%20Abad%2C%20Kasur%2C%20Punjab%2C%20Pakistan',
};

export const social = {
  linkedin: '', // TODO(verify): full LinkedIn company URL. Empty = icon hidden.
};

/** Where forms submit. Override with VITE_API_BASE at build time if the API lives elsewhere. */
export const forms = {
  apiBase: import.meta.env?.VITE_API_BASE ?? '',
  quoteEndpoint: '/api/quote',
  contactEndpoint: '/api/contact',
  maxAttachmentMB: 10,
  acceptedAttachments: '.pdf,.jpg,.jpeg,.png,.webp',
};

export const nav = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'process', label: 'Process' },
  { id: 'infrastructure', label: 'Infrastructure', also: ['machinery'] },
  { id: 'quality', label: 'Quality' },
  { id: 'it-services', label: 'IT Services' },
  { id: 'contact', label: 'Contact', also: ['quote'] },
];

export const hero = {
  eyebrow: 'Textile Dyeing & Processing Solutions',
  title: 'Where Colour Meets Precision.',
  description:
    'Delivering reliable textile dyeing and processing solutions with a commitment to colour consistency, quality, and manufacturing excellence.',
  primaryCta: { label: 'Explore Our Services', href: '#services' },
  secondaryCta: { label: 'Request a Quote', href: '#quote' },
  image: IMG.yarnHanks,
  /** Optional muted background video (MP4/WebM, short loop, under 4 MB). Skipped for reduced-motion users. */
  video: '', // e.g. '/media/dyehouse-loop.mp4'
  highlights: ['Yarn', 'Fabric', 'Fibre', 'Colour Matching'],
};

/**
 * CLIENT LOGO STRIP: hidden while `logos` is empty.
 * Add only clients who have agreed to be listed, e.g.
 *   { name: 'Client Name', src: '/images/clients/client.svg' }
 * Use monochrome SVG/PNG logos, about 160×60.
 */
export const clients = {
  title: 'Trusted by textile and apparel businesses',
  logos: [], // TODO(verify)
};

export const about = {
  eyebrow: 'About Amaan Knitwears',
  title: 'Crafting Quality Through Every Thread.',
  paragraphs: [
    'Amaan Knitwears is a textile dyeing and processing company focused on delivering consistent quality, precise colour results, and dependable manufacturing solutions.',
    'We understand the importance of every stage of textile processing, from material preparation to the final finish. Our goal is to help textile businesses achieve the quality, appearance, and reliability their products demand.',
  ],
  image: IMG.millFloor,
  cta: { label: 'Discover Our Company', href: '#why-us' },
  /** value: null hides the number until verified. */
  highlights: [
    { icon: 'CalendarClock', label: 'Years of Industry Experience', value: new Date().getFullYear() - 2000, suffix: '+', caption: 'Serving the textile industry since 2000' },
    { icon: 'Gauge', label: 'Production Capacity', value: null, suffix: '', caption: 'Planned around your volumes and timelines' },
    { icon: 'Handshake', label: 'Business Partners', value: null, suffix: '+', caption: 'Built on long-term working relationships' },
    { icon: 'BadgeCheck', label: 'Quality Standards', value: null, suffix: '', caption: 'Checked against agreed specifications' },
  ],
};

export const services = {
  eyebrow: 'What We Do',
  title: 'Professional Textile Dyeing Solutions.',
  description:
    'Specialised processing solutions designed around the quality and production requirements of textile businesses.',
  items: [
    { id: 'yarn-dyeing', enabled: true, title: 'Yarn Dyeing', description: 'Precision colouring of yarns according to customer shade and material requirements.', image: IMG.dyedSkeins },
    { id: 'fabric-dyeing', enabled: true, title: 'Fabric Dyeing', description: 'Controlled dyeing solutions for textile fabrics with a focus on uniformity and consistency.', image: IMG.fabricRolls },
    { id: 'fibre-dyeing', enabled: true, title: 'Fibre Dyeing', description: 'Colouring textile fibres for downstream manufacturing requirements.', image: IMG.cordSpools },
    { id: 'colour-matching', enabled: true, title: 'Colour Matching', description: 'Shade development and colour matching according to customer-provided references.', image: IMG.spectrumCones },
    { id: 'textile-finishing', enabled: true, title: 'Textile Finishing', description: 'Finishing processes designed to achieve the required textile appearance and characteristics.', image: IMG.stackedFabric },
    { id: 'custom-solutions', enabled: true, title: 'Custom Dyeing Solutions', description: 'Tailored processing solutions based on material, colour, and production requirements.', image: IMG.threadCones },
  ],
};

export const process = {
  eyebrow: 'How We Work',
  title: 'Precision at Every Stage.',
  description:
    'A controlled, step-by-step workflow that keeps every batch aligned with your specifications, from intake to dispatch.',
  image: IMG.jetMachine,
  steps: [
    { icon: 'PackageOpen', title: 'Material Receiving', description: 'Receiving and inspecting textile materials according to customer specifications.' },
    { icon: 'Layers', title: 'Material Preparation', description: 'Preparing materials for the selected dyeing process.' },
    { icon: 'Pipette', title: 'Shade Development', description: 'Developing and matching colours according to customer requirements.' },
    { icon: 'Droplets', title: 'Dyeing Process', description: 'Applying colour using controlled processing conditions.' },
    { icon: 'Waves', title: 'Washing & Finishing', description: 'Completing the required post-dyeing treatment and finishing processes.' },
    { icon: 'ScanSearch', title: 'Quality Inspection', description: 'Checking the final textile material against agreed quality requirements.' },
    { icon: 'Truck', title: 'Packaging & Dispatch', description: 'Preparing processed materials for delivery.' },
  ],
};

export const infrastructure = {
  eyebrow: 'Our Capabilities',
  title: 'Built for Reliable Production.',
  description:
    'Our operations are organised around controlled processing, careful handling and consistent output, so that each order moves through the facility with the same attention to detail.',
  image: IMG.factoryWorker,
  secondaryImage: IMG.conesCreel,
  /** Remove any facility the company does not have. */
  facilities: [
    { icon: 'Factory', title: 'Textile Dyeing Machinery', description: 'Processing equipment for dyeing textile materials under controlled conditions.' },
    { icon: 'FlaskConical', title: 'Colour Matching Laboratory', description: 'Shade development and lab-dip preparation against customer references.' },
    { icon: 'Warehouse', title: 'Production Facilities', description: 'Organised production areas for efficient batch processing.' },
    { icon: 'Sparkles', title: 'Finishing Equipment', description: 'Post-dyeing treatment to achieve the required hand and appearance.' },
    { icon: 'Microscope', title: 'Quality Testing', description: 'In-house checks at key stages of the processing journey.' },
    { icon: 'Forklift', title: 'Material Handling', description: 'Careful movement and storage of raw and processed materials.' },
    { icon: 'PackageCheck', title: 'Packaging & Dispatch', description: 'Secure packing and coordinated delivery of finished orders.' },
  ],
  /** value: null shows the caption instead of a number. */
  metrics: [
    { label: 'Daily Production Capacity', value: null, unit: 'kg / day', caption: 'Shared on request' },
    { label: 'Number of Machines', value: null, unit: '', caption: 'Shared on request' },
    { label: 'Facility Area', value: null, unit: 'sq ft', caption: 'Shared on request' },
    { label: 'Production Workforce', value: null, unit: '', caption: 'Shared on request' },
  ],
  cta: { label: 'Discuss Your Production Requirements', href: '#quote' },
};

/**
 * MACHINERY & EQUIPMENT
 * • enabled:false hides a machine the company does not operate.
 * • specs: leave null until verified. Only filled specs are shown.
 *     quantity  → e.g. 4
 *     capacity  → e.g. '50–600 kg per batch'
 *     make      → e.g. 'Brand / Model'
 * • Replace `image` with a real photo of the machine when available.
 */
export const machinery = {
  eyebrow: 'Machinery & Equipment',
  title: 'The Equipment Behind Every Shade.',
  description:
    'From dyeing vessels to drying, finishing and colour measurement, each stage of processing is handled on dedicated equipment.',
  note: 'Machine quantities, batch capacities and makes are shared on request, based on your order requirements.',
  categories: ['Dyeing', 'Drying & Extraction', 'Finishing', 'Laboratory'],
  specLabels: { quantity: 'Units', capacity: 'Capacity', make: 'Make / Model' },
  items: [
    {
      id: 'soft-flow', enabled: true, category: 'Dyeing',
      name: 'Soft-Flow / Jet Dyeing Machines',
      description: 'Fabric is dyed in rope form while liquor and fabric circulate together, supporting even shade development on knitted and woven fabrics.',
      image: IMG.jetMachine,
      specs: { quantity: null, capacity: null, make: null }, // TODO(verify)
    },
    {
      id: 'package', enabled: true, category: 'Dyeing',
      name: 'Yarn Package Dyeing Machines',
      description: 'Yarn wound on cones or packages is dyed in a closed pressure vessel, with dye liquor pumped through every package.',
      image: art('machine-package-dyeing', 'Illustration of a vertical package dyeing vessel loaded with yarn cones'),
      specs: { quantity: null, capacity: null, make: null }, // TODO(verify)
    },
    {
      id: 'hank', enabled: true, category: 'Dyeing',
      name: 'Hank Dyeing Machines',
      description: 'Yarn in hank form hangs on carrier arms and is dyed gently, preserving bulk and softness.',
      image: art('machine-hank-dyeing', 'Illustration of a hank dyeing cabinet with yarn hanks on carrier arms'),
      specs: { quantity: null, capacity: null, make: null }, // TODO(verify)
    },
    {
      id: 'fibre', enabled: true, category: 'Dyeing',
      name: 'Loose Fibre Dyeing Machines',
      description: 'Loose fibre is packed into perforated carriers and dyed before spinning, for blends and mélange effects.',
      image: art('machine-fibre-dyeing', 'Illustration of a loose fibre dyeing vessel with a perforated carrier'),
      specs: { quantity: null, capacity: null, make: null }, // TODO(verify)
    },
    {
      id: 'hydro', enabled: true, category: 'Drying & Extraction',
      name: 'Hydro Extractors',
      description: 'Centrifugal extraction removes excess water after dyeing and washing, preparing material for efficient drying.',
      image: art('machine-hydro-extractor', 'Illustration of a centrifugal hydro extractor'),
      specs: { quantity: null, capacity: null, make: null }, // TODO(verify)
    },
    {
      id: 'tumble', enabled: true, category: 'Drying & Extraction',
      name: 'Tumble Dryers',
      description: 'Rotating-drum drying with controlled heat and airflow, giving a soft hand and relaxed finish to fabric and yarn.',
      image: art('machine-tumble-dryer', 'Illustration of an industrial tumble dryer with fabric tumbling inside the drum'),
      specs: { quantity: null, capacity: null, make: null }, // TODO(verify)
    },
    {
      id: 'stenter', enabled: true, category: 'Finishing',
      name: 'Stenter',
      description: 'Heat setting, drying and width control as fabric travels through heated chambers on a pin or clip chain.',
      image: art('machine-stenter', 'Illustration of a stenter frame with fabric passing through heated chambers'),
      specs: { quantity: null, capacity: null, make: null }, // TODO(verify)
    },
    {
      id: 'compactor', enabled: true, category: 'Finishing',
      name: 'Compactor',
      description: 'Mechanical compaction to control shrinkage and improve dimensional stability of knitted fabrics.',
      image: art('machine-compactor', 'Illustration of a fabric compactor with heated rollers'),
      specs: { quantity: null, capacity: null, make: null }, // TODO(verify)
    },
    {
      id: 'lab-dyeing', enabled: true, category: 'Laboratory',
      name: 'Laboratory Sample Dyeing Machines',
      description: 'Small-batch beaker dyeing for lab dips and shade development before bulk production.',
      image: art('machine-lab-dyeing', 'Illustration of a laboratory sample dyeing machine with coloured beakers'),
      specs: { quantity: null, capacity: null, make: null }, // TODO(verify)
    },
    {
      id: 'spectro', enabled: true, category: 'Laboratory',
      name: 'Spectrophotometer & Light Box',
      description: 'Instrumental colour measurement and visual assessment under standard light sources for consistent shade approval.',
      image: art('machine-spectrophotometer', 'Illustration of a spectrophotometer with a reflectance curve on screen'),
      specs: { quantity: null, capacity: null, make: null }, // TODO(verify)
    },
  ],
};

export const quality = {
  eyebrow: 'Our Commitment',
  title: 'Quality Is More Than a Standard.',
  description:
    'We believe consistent quality is essential to every successful textile partnership. Our focus is on meeting agreed specifications and maintaining attention to detail throughout the processing journey.',
  image: IMG.indigoFabric,
  detailImage: IMG.windingLine,
  /** Set enabled:false for any check the company does not perform. */
  parameters: [
    { enabled: true, title: 'Colour Consistency', description: 'Shades held consistent across the order, not just the first batch.' },
    { enabled: true, title: 'Shade Accuracy', description: 'Results compared against the approved reference before bulk processing.' },
    { enabled: true, title: 'Colour Fastness', description: 'Fastness checked in line with the requirements agreed for your product.' },
    { enabled: true, title: 'Batch Consistency', description: 'Batch-to-batch comparison to keep repeat orders aligned.' },
    { enabled: true, title: 'Material Inspection', description: 'Incoming materials inspected before processing begins.' },
    { enabled: true, title: 'Process Monitoring', description: 'Key processing conditions observed throughout each run.' },
  ],
  /** Verified certifications only, e.g. { name: 'OEKO-TEX® Standard 100', note: 'Certificate no. …' }. Empty = section hidden. */
  certifications: [],
};

export const industries = {
  eyebrow: 'Industries We Serve',
  title: 'Supporting the Textile Value Chain.',
  description: 'Processing support for businesses at every stage of textile and apparel production.',
  items: [
    { icon: 'Factory', title: 'Textile Manufacturers', description: 'Dyeing and processing capacity that slots into your existing production flow.' },
    { icon: 'Shirt', title: 'Garment Manufacturers', description: 'Consistently dyed materials ready for cutting, sewing and assembly.' },
    { icon: 'Scissors', title: 'Knitwear Manufacturers', description: 'Yarn and fabric processing aligned with knitwear quality needs.' },
    { icon: 'Tag', title: 'Apparel Brands', description: 'Shade matching to brand references for coherent collections.' },
    { icon: 'Spool', title: 'Yarn Suppliers', description: 'Yarn dyeing services that extend your colour offering.' },
    { icon: 'Ship', title: 'Textile Exporters', description: 'Reliable processing and documentation to support export orders.' },
    { icon: 'Store', title: 'Fashion & Clothing Businesses', description: 'Flexible solutions for seasonal colours and custom requirements.' },
  ],
};

export const sustainability = {
  eyebrow: 'Responsible Manufacturing',
  title: 'Colouring a More Responsible Future.',
  description:
    'We recognise the importance of responsible manufacturing in the textile industry and aim to continuously improve our processes through efficient resource management and responsible operational practices.',
  image: IMG.naturalSkeins,
  /** Only keep practices the company actually follows. No unverified claims. */
  practices: [
    { enabled: true, icon: 'Droplet', title: 'Efficient Water Management', description: 'Attention to water use across dyeing and washing stages.' },
    { enabled: true, icon: 'ShieldCheck', title: 'Responsible Chemical Handling', description: 'Careful storage, handling and use of dyes and auxiliaries.' },
    { enabled: true, icon: 'Zap', title: 'Energy Efficiency', description: 'Looking for practical ways to reduce energy use in processing.' },
    { enabled: true, icon: 'Recycle', title: 'Wastewater Treatment', description: 'Managing process water responsibly before discharge.' },
    { enabled: true, icon: 'Trash2', title: 'Waste Reduction', description: 'Reducing material and packaging waste where possible.' },
    { enabled: true, icon: 'Settings2', title: 'Process Optimisation', description: 'Right-first-time focus to reduce re-processing and resource use.' },
  ],
};

export const whyUs = {
  eyebrow: 'Why Amaan Knitwears',
  title: 'More Than a Supplier. A Textile Partner.',
  items: [
    { icon: 'Target', title: 'Focus on Quality', description: 'Every order is processed with attention to the specifications you agree with us.' },
    { icon: 'Palette', title: 'Colour Consistency', description: 'Shade control from lab dip to bulk, so repeat orders stay true.' },
    { icon: 'Cog', title: 'Reliable Processing', description: 'Controlled processes and clear communication on timelines.' },
    { icon: 'Users', title: 'Customer-Focused Solutions', description: 'Processing planned around your material, colour and volume needs.' },
    { icon: 'Award', title: 'Industry Experience', description: 'Practical understanding of textile processing and buyer expectations.' },
    { icon: 'Handshake', title: 'Long-Term Partnerships', description: 'We aim to be a dependable part of your supply chain, order after order.' },
  ],
};

/**
 * IT SERVICES: software development through Code Xperts.
 * enabled:false hides any service not offered. `website` shows a "Visit Code Xperts" link when set.
 */
export const itServices = {
  id: 'software-development', // quote-form service value for IT inquiries
  eyebrow: 'IT Services · Code Xperts',
  title: 'Software Development by Code Xperts.',
  description:
    'Beyond textiles, we provide IT services through Code Xperts, our software development company. The team designs and builds digital solutions for businesses, including the textile and manufacturing sector.',
  partner: 'Code Xperts',
  website: '', // TODO(verify): Code Xperts website URL, e.g. 'https://…'. Empty = link hidden.
  image: IMG.softwareTeam,
  items: [
    { enabled: true, icon: 'Code', title: 'Custom Software Development', description: 'Tailored software built around your workflows, from requirements to deployment.' },
    { enabled: true, icon: 'Globe', title: 'Web Development', description: 'Business websites, portals and web applications that are fast, secure and easy to manage.' },
    { enabled: true, icon: 'Smartphone', title: 'Mobile App Development', description: 'iOS and Android apps for customers, field teams and internal operations.' },
    { enabled: true, icon: 'Boxes', title: 'ERP & Business Systems', description: 'Systems for inventory, production tracking, orders and reporting, including for manufacturers.' },
    { enabled: true, icon: 'PenTool', title: 'UI/UX Design', description: 'Clear, usable interface design for web and mobile products.' },
    { enabled: true, icon: 'LifeBuoy', title: 'Maintenance & Support', description: 'Ongoing updates, monitoring and technical support after launch.' },
  ],
  cta: { label: 'Discuss a Software Project' },
  /** Products built by Code Xperts. `url` shows a "Learn more" link when set. */
  products: [
    {
      enabled: true,
      name: 'Baari',
      logo: '/images/products/baari.svg',
      category: 'Queue Management Platform',
      description:
        'A real-time queue and appointment platform for clinics, doctors, hakeems, salons, auto workshops, EV charging stations and other service businesses. Customers take a token and follow the live queue from their phone, while providers run the queue from theirs.',
      features: [
        'Live token queue with call-next, recall and walk-in tokens',
        'Doctor and staff onboarding, schedules and split shifts',
        'Reports: wait times, peak-hour heatmap and CSV export',
        'Adapts its terms and workflows to each business type',
      ],
      platforms: ['Customer app', 'Provider app', 'Admin portal'],
      url: '', // TODO(verify): product website or app store link
    },
    {
      enabled: true,
      name: 'ClothSync',
      logo: '/images/products/trackly.svg',
      logoAlt: 'Trackly logo',
      category: 'RFID Linen & Laundry Tracking',
      description:
        'A multi-tenant RFID system that tracks linen and other reusable textile items between a business and its laundry, so every item can be accounted for from dispatch to return.',
      features: [
        'RFID tagging with separate asset and tag records',
        'Fixed and mobile scanners with check-in / check-out modes',
        'Laundry dispatch batches and bulk scanning',
        'Item status from "at laundry" to delayed, missing or damaged',
      ],
      platforms: ['Business panel', 'Laundry panel', 'Mobile scanner app'],
      url: '', // TODO(verify): product website link
    },
  ],
};

export const gallery = {
  eyebrow: 'Inside Amaan Knitwears',
  title: 'A Closer Look at Our Operations.',
  /** Shown while any item is not the company's own photography (kind !== 'own'). */
  representativeNote: 'Representative images shown. Photography from the Amaan Knitwears facility will be added here.',
  items: [
    { category: 'Yarn & Fibres', ...IMG.yarnHanks, ratio: '3/2' },
    { category: 'Textile Dyeing', ...IMG.jetMachine, ratio: '3/4' },
    { category: 'Manufacturing Machinery', ...IMG.threadCones, ratio: '3/2' },
    { category: 'Production Facility', ...IMG.millFloor, ratio: '4/3' },
    { category: 'Fabric Processing', ...IMG.fabricRolls, ratio: '4/3' },
    { category: 'Yarn & Fibres', ...IMG.conesCreel, ratio: '2/3' },
    { category: 'Colour Samples', ...IMG.spectrumCones, ratio: '3/2' },
    { category: 'Production Facility', ...IMG.windingLine, ratio: '3/2' },
    { category: 'Fabric Processing', ...IMG.indigoFabric, ratio: '2/3' },
  ],
};

export const quote = {
  title: "Let's Bring Your Textile Requirements to Life.",
  description:
    'Looking for a reliable textile dyeing and processing partner? Connect with our team to discuss your project, material specifications, and production requirements.',
  primaryCta: { label: 'Request a Quote', href: '#quote-form' },
  secondaryCta: { label: 'Talk to Our Team', href: '#contact' },
  materials: ['Yarn', 'Fabric', 'Fibre', 'Other'],
  responseNote: 'Our team reviews every inquiry and responds by email or phone.',
};

export const contactSection = {
  eyebrow: 'Contact',
  title: "Let's Work Together.",
  description: 'Reach our team directly, or send a message and we will get back to you.',
};

export const footer = {
  quickLinks: [
    { label: 'Home', href: '#home' },
    { label: 'About Us', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Infrastructure', href: '#infrastructure' },
    { label: 'Machinery', href: '#machinery' },
    { label: 'Quality', href: '#quality' },
    { label: 'IT Services', href: '#it-services' },
    { label: 'Contact', href: '#contact' },
  ],
  legal: [
    { label: 'Privacy Policy', href: '/privacy.html' },
    { label: 'Terms & Conditions', href: '/terms.html' },
    { label: 'Image Credits', href: '/credits.html' },
  ],
};

export const enabledServices = services.items.filter((s) => s.enabled);
