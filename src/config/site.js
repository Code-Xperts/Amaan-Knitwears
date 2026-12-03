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

/** Amaan Knitwears' own facility photos (from the Google Business profile). `w` = width of the large file. */
const own = (name, alt, w) => ({
  src: `/images/gallery/${name}-1600.webp`,
  srcSet: `/images/gallery/${name}-800.webp 800w, /images/gallery/${name}-1600.webp ${w}w`,
  alt,
  kind: 'own',
});

const OWN = {
  productionFloor: own('production-floor', 'Dyed knitted fabric on trolleys across the Amaan Knitwears production floor', 1200),
  dyeingMachines: own('dyeing-machines', 'Fabric dyeing machines with dyed knitted fabric at Amaan Knitwears', 1200),
  finishingLine: own('finishing-line', 'Dark knitted fabric running through a finishing machine', 1600),
  stenter: own('stenter-machine', 'Operator beside the stenter machine at Amaan Knitwears', 1600),
  compactor: own('compactor-machine', 'Knitted fabric feeding into a compactor machine', 1600),
  stripedFinishing: own('striped-fabric-finishing', 'Striped knitted fabric passing through a finishing machine', 923),
  fabricBatching: own('fabric-batching', 'Grey and black knitted fabric being batched after processing', 1200),
  fabricStock: own('fabric-stock', 'Processed knitted fabric stacked on the production floor', 923),
  exterior: own('factory-exterior', 'Exterior of the Amaan Knitwears factory building', 1200),
};

const IMG = {
  colourfulFabric: photo('colourful-fabric-stack', 'Stack of fabrics in a range of bright colours', pexels(30243795)),
  washerExtractor: photo('industrial-washer-extractor', 'Industrial washer-extractor drum loaded with coloured fabric', pexels(8774444)),
  tumbleDryers: photo('industrial-tumble-dryers', 'Row of industrial tumble dryers', pexels(8774376)),
  labBeakers: photo('lab-dye-beakers', 'Laboratory beakers holding coloured dye solutions', pexels(8325706)),
  shadeCards: photo('fabric-shade-cards', 'Fabric shade cards and colour swatches for shade matching', pexels(276267)),
  factoryWorker: photo('textile-factory-worker', 'Textile factory worker operating processing machinery', pexels(31336010)),
  fabricRolls: photo('fabric-rolls-colours', 'Dyed fabric rolls in a range of colours', pexels(18359544)),
  stackedFabric: photo('stacked-dyed-fabric', 'Stacked folds of dyed fabric', pexels(365066)),
  indigoFabric: photo('indigo-dyed-fabric', 'Indigo-dyed fabric pieces laid out to dry', pexels(34558680)),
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
  tagline: 'Knitwear Fabric Dyeing, Washing & Finishing',
  description:
    'Amaan Knitwears provides knitwear fabric dyeing, washing and finishing focused on colour consistency, quality, and reliable manufacturing partnerships.',
  footerIntro:
    'Since 2000, a knitwear fabric dyeing, washing and finishing partner for garment manufacturers, knitwear businesses, brands and exporters, focused on consistent colour and dependable processing.',
  siteUrl: 'https://www.amaanknitwears.com', // TODO(verify): production domain (used for canonical, sitemap, OG)
  foundedYear: 2000,
};

export const contact = {
  email: 'afzal@amaanknitwears.com',
  phone: '0321 9384006',
  phoneHref: '+923219384006', // international format for tel: links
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
  mapEmbedUrl: 'https://maps.google.com/maps?q=31.2363717,74.4327502&z=16&output=embed', // exact pin from the Google Business profile
  mapLink: 'https://www.google.com/maps?cid=6336089930431018544', // opens the AMAAN KNITWEARS Google Maps listing
};

export const social = {
  linkedin: '', // TODO(verify): full LinkedIn company URL. Empty = icon hidden.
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
  eyebrow: 'Knitwear Fabric Dyeing, Washing & Finishing',
  title: 'Where Colour Meets Precision.',
  description:
    'Delivering reliable knitwear fabric dyeing, washing and finishing with a commitment to colour consistency, quality, and manufacturing excellence.',
  primaryCta: { label: 'Explore Our Services', href: '#services' },
  secondaryCta: { label: 'Request a Quote', href: '#quote' },
  image: IMG.colourfulFabric,
  /** Optional muted background video (MP4/WebM, short loop, under 4 MB). Skipped for reduced-motion users. */
  video: '', // e.g. '/media/dyehouse-loop.mp4'
  highlights: ['Knitwear Fabric Dyeing', 'Washing', 'Finishing'],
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
    'Amaan Knitwears is a knitwear fabric dyeing, washing and finishing company focused on delivering consistent quality, precise colour results, and dependable manufacturing solutions.',
    'We understand the importance of every stage of fabric processing, from preparation and dyeing to washing and the final finish. Our goal is to help knitwear businesses achieve the quality, appearance, and reliability their products demand.',
  ],
  image: OWN.productionFloor,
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
  title: 'Knitwear Fabric Dyeing, Washing & Finishing.',
  description:
    'Specialised fabric processing designed around the quality and production requirements of knitwear businesses.',
  items: [
    { id: 'fabric-dyeing', enabled: true, title: 'Knitwear Fabric Dyeing', description: 'Controlled dyeing of knitted fabrics to customer shades, with a focus on uniformity and batch-to-batch consistency.', image: IMG.jetMachine },
    { id: 'fabric-washing', enabled: true, title: 'Washing', description: 'Post-dyeing washing to remove unfixed dye and chemicals, improving fastness and preparing fabric for finishing.', image: IMG.indigoFabric },
    { id: 'fabric-finishing', enabled: true, title: 'Finishing', description: 'Drying, compacting and finishing processes that give knitted fabric the required hand, width and dimensional stability.', image: IMG.stackedFabric },
  ],
};

export const process = {
  eyebrow: 'How We Work',
  title: 'Precision at Every Stage.',
  description:
    'A controlled, step-by-step workflow that keeps every batch aligned with your specifications, from intake to dispatch.',
  image: IMG.factoryWorker,
  steps: [
    { icon: 'PackageOpen', title: 'Material Receiving', description: 'Receiving and inspecting knitted fabric according to customer specifications.' },
    { icon: 'Layers', title: 'Material Preparation', description: 'Preparing fabric for the selected dyeing process.' },
    { icon: 'Pipette', title: 'Shade Development', description: 'Developing and matching colours according to customer requirements.' },
    { icon: 'Droplets', title: 'Dyeing Process', description: 'Applying colour using controlled processing conditions.' },
    { icon: 'Waves', title: 'Washing & Finishing', description: 'Completing the required post-dyeing treatment and finishing processes.' },
    { icon: 'ScanSearch', title: 'Quality Inspection', description: 'Checking the finished fabric against agreed quality requirements.' },
    { icon: 'Truck', title: 'Packaging & Dispatch', description: 'Preparing processed fabric for delivery.' },
  ],
};

export const infrastructure = {
  eyebrow: 'Our Capabilities',
  title: 'Built for Reliable Production.',
  description:
    'Our operations are organised around controlled processing, careful handling and consistent output, so that each order moves through the facility with the same attention to detail.',
  image: OWN.dyeingMachines,
  secondaryImage: OWN.finishingLine,
  /** Remove any facility the company does not have. */
  facilities: [
    { icon: 'Factory', title: 'Textile Dyeing Machinery', description: 'Processing equipment for dyeing knitted fabric under controlled conditions.' },
    { icon: 'FlaskConical', title: 'Colour Matching Laboratory', description: 'Shade development and lab-dip preparation against customer references.' },
    { icon: 'Warehouse', title: 'Production Facilities', description: 'Organised production areas for efficient batch processing.' },
    { icon: 'Sparkles', title: 'Finishing Equipment', description: 'Post-dyeing treatment to achieve the required hand and appearance.' },
    { icon: 'Microscope', title: 'Quality Testing', description: 'In-house checks at key stages of the processing journey.' },
    { icon: 'Forklift', title: 'Material Handling', description: 'Careful movement and storage of greige and processed fabric.' },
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
      description: 'Fabric is dyed in rope form while liquor and fabric circulate together, supporting even shade development on knitted fabrics.',
      image: OWN.dyeingMachines,
      specs: { quantity: null, capacity: null, make: null }, // TODO(verify)
    },
    {
      id: 'hydro', enabled: true, category: 'Drying & Extraction',
      name: 'Hydro Extractors',
      description: 'Centrifugal extraction removes excess water after dyeing and washing, preparing material for efficient drying.',
      image: IMG.washerExtractor,
      specs: { quantity: null, capacity: null, make: null }, // TODO(verify)
    },
    {
      id: 'tumble', enabled: true, category: 'Drying & Extraction',
      name: 'Tumble Dryers',
      description: 'Rotating-drum drying with controlled heat and airflow, giving a soft hand and relaxed finish to knitted fabric.',
      image: IMG.tumbleDryers,
      specs: { quantity: null, capacity: null, make: null }, // TODO(verify)
    },
    {
      id: 'stenter', enabled: true, category: 'Finishing',
      name: 'Stenter',
      description: 'Heat setting, drying and width control as fabric travels through heated chambers on a pin or clip chain.',
      image: OWN.stenter,
      specs: { quantity: null, capacity: null, make: null }, // TODO(verify)
    },
    {
      id: 'compactor', enabled: true, category: 'Finishing',
      name: 'Compactor',
      description: 'Mechanical compaction to control shrinkage and improve dimensional stability of knitted fabrics.',
      image: OWN.compactor,
      specs: { quantity: null, capacity: null, make: null }, // TODO(verify)
    },
    {
      id: 'lab-dyeing', enabled: true, category: 'Laboratory',
      name: 'Laboratory Sample Dyeing Machines',
      description: 'Small-batch beaker dyeing for lab dips and shade development before bulk production.',
      image: IMG.labBeakers,
      specs: { quantity: null, capacity: null, make: null }, // TODO(verify)
    },
    {
      id: 'spectro', enabled: true, category: 'Laboratory',
      name: 'Spectrophotometer & Light Box',
      description: 'Instrumental colour measurement and visual assessment under standard light sources for consistent shade approval.',
      image: IMG.shadeCards,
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
  detailImage: IMG.fabricRolls,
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
    { icon: 'Factory', title: 'Textile Manufacturers', description: 'Fabric dyeing, washing and finishing capacity that slots into your existing production flow.' },
    { icon: 'Shirt', title: 'Garment Manufacturers', description: 'Consistently dyed fabric ready for cutting, sewing and assembly.' },
    { icon: 'Scissors', title: 'Knitwear Manufacturers', description: 'Knitted fabric dyeing, washing and finishing aligned with knitwear quality needs.' },
    { icon: 'Tag', title: 'Apparel Brands', description: 'Shade matching to brand references for coherent collections.' },
    { icon: 'Ship', title: 'Textile Exporters', description: 'Reliable processing and documentation to support export orders.' },
    { icon: 'Store', title: 'Fashion & Clothing Businesses', description: 'Flexible solutions for seasonal colours and custom requirements.' },
  ],
};

export const sustainability = {
  eyebrow: 'Responsible Manufacturing',
  title: 'Colouring a More Responsible Future.',
  description:
    'We recognise the importance of responsible manufacturing in the textile industry and aim to continuously improve our processes through efficient resource management and responsible operational practices.',
  image: IMG.indigoFabric,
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
    { icon: 'Users', title: 'Customer-Focused Solutions', description: 'Processing planned around your fabric, colour and volume needs.' },
    { icon: 'Award', title: 'Industry Experience', description: 'Practical understanding of knitwear processing and buyer expectations.' },
    { icon: 'Handshake', title: 'Long-Term Partnerships', description: 'We aim to be a dependable part of your supply chain, order after order.' },
  ],
};

/**
 * IT SERVICES: Amaan Knitwears' software development department.
 * enabled:false hides any service not offered. `website` shows a "Visit website" link when set.
 */
export const itServices = {
  id: 'software-development', // quote-form service value for IT inquiries
  eyebrow: 'IT Services',
  title: 'Software Development Department',
  description:
    'Beyond textiles, we provide IT services through software development. The team designs and builds digital solutions for businesses, including the textile and manufacturing sector.',
  developer: 'Amaan Knitwears', // shown as "Products designed and developed by …"
  website: '', // optional website URL. Empty = link hidden.
  image: { src: '/images/it/code-xperts-1600.webp', srcSet: '/images/it/code-xperts-800.webp 800w, /images/it/code-xperts-1600.webp 1600w', alt: 'Code Xperts logo', kind: 'own' },
  items: [
    { enabled: true, icon: 'Code', title: 'Custom Software Development', description: 'Tailored software built around your workflows, from requirements to deployment.' },
    { enabled: true, icon: 'Globe', title: 'Web Development', description: 'Business websites, portals and web applications that are fast, secure and easy to manage.' },
    { enabled: true, icon: 'Smartphone', title: 'Mobile App Development', description: 'iOS and Android apps for customers, field teams and internal operations.' },
    { enabled: true, icon: 'Boxes', title: 'ERP & Business Systems', description: 'Systems for inventory, production tracking, orders and reporting, including for manufacturers.' },
    { enabled: true, icon: 'PenTool', title: 'UI/UX Design', description: 'Clear, usable interface design for web and mobile products.' },
    { enabled: true, icon: 'LifeBuoy', title: 'Maintenance & Support', description: 'Ongoing updates, monitoring and technical support after launch.' },
  ],
  cta: { label: 'Discuss a Software Project' },
  /** Products built by the software development department. `url` shows a "Learn more" link when set. */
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
  /**
   * Facility photos. The section stays hidden while this list is empty.
   * Add each photo as: { category: 'Dyeing', src: '/images/gallery/name-1600.webp', alt: 'What the photo shows', kind: 'own', ratio: '4/3' }
   */
  items: [
    { category: 'Production Floor', ...OWN.productionFloor, ratio: '5/6' },
    { category: 'Finishing', ...OWN.stenter, ratio: '1600/904' },
    { category: 'Dyeing', ...OWN.dyeingMachines, ratio: '5/6' },
    { category: 'Finishing', ...OWN.compactor, ratio: '1600/904' },
    { category: 'Finishing', ...OWN.stripedFinishing, ratio: '2/3' },
    { category: 'Fabric', ...OWN.fabricBatching, ratio: '5/6' },
    { category: 'Finishing', ...OWN.finishingLine, ratio: '1600/904' },
    { category: 'Fabric', ...OWN.fabricStock, ratio: '2/3' },
    { category: 'Our Facility', ...OWN.exterior, ratio: '5/6' },
  ],
};

export const quote = {
  title: "Let's Bring Your Textile and Software Requirements to Life.",
  description:
    'Looking for a reliable textile dyeing and processing partner? Or a software solution you need? Connect with our team to discuss your project, material specifications, and production requirements.',
  primaryCta: { label: 'Request a Quote', href: '#quote-form' },
  secondaryCta: { label: 'Talk to Our Team', href: '#contact' },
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
