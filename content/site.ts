/* ============================================================================
   HOMSIFY — SITE CONTENT
   ----------------------------------------------------------------------------
   THIS IS THE ONLY FILE YOU NEED TO EDIT for text, services, projects,
   phone numbers, cities, photos and testimonials.

   Rules:
   - Only change text between the "quotation marks".
   - Never delete a comma, a bracket, or a curly brace.
   - Photos: drop the file into  public/images/  then write the filename here,
     e.g.  image: "/images/kitchen-london.jpg"
   ========================================================================== */

/** Helper: builds a Pexels CDN URL. Replace these with your own photos
 *  as soon as you have them — real job sites always outperform stock. */
export const px = (id: number, w = 1600) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;

export const company = {
  name: "Homsify",
  tagline: "Property Maintenance & Renovation Contractor In Ontario",
  phone: "226-386-4012",
  phoneHref: "tel:+12263864012",
  email: "info@homsify.ca",
  hours: "Open 24/7",
  basedIn: "Ontario, Canada",
  credentials: [
    "Fully insured",
    "WSIB covered",
    "Free on-site estimates",
    "Written fixed quotes",
    "Residential · Commercial · Public sector",
    "Open 24/7",
  ],
};

export const hero = {
  eyebrow: "Property maintenance & renovation · Ontario",
  // The word wrapped in <em> renders in gold
  titleHtml: "Professional Property Maintenance & Renovation Services in Ontario",
  subtitle:
    "Homsify is an Ontario property maintenance and renovation contractor that manages every trade under one project manager, one fixed-price written quote and one invoice. We serve homeowners, landlords, businesses and public-sector clients, from a leaking tap to a full home renovation.",
  ctaPrimary: { label: "Get a Free Renovation Quote", href: "#quote" },
  ctaSecondary: { label: "Explore Our Services", href: "#services" },
  slides: [
    { src: px(36153946, 1900), alt: "Homsify contractors checking a wall with a level during an Ontario renovation project" },
    { src: px(8470030, 1900), alt: "New construction walkthrough with the property owner" },
    { src: px(5691550, 1900), alt: "Homsify contractors checking a wall with a level during an Ontario renovation project" },
    { src: px(8487725, 1900), alt: "Homsify crew member on a renovation site" },
  ],
  stats: [
    { value: "23", label: "In-House Trades and Services" },
    { value: "24/7", label: "Availability for Urgent Repairs" },
    { value: "Free", label: "On-Site Estimates, No Obligation" },
    { value: "2 yr", label: "Written Workmanship Warranty" },
  ],
};

/* ---------------------------------------------------------------------------
   SERVICES
   `season` drives the "Right now" band. Month numbers: 1 = Jan … 12 = Dec.
   Use "all" for year-round services.
   --------------------------------------------------------------------------- */

export type Service = {
  code: string;
  slug: string;
  name: string;
  short: string;
  season: number[] | "all";
};

export const serviceGroups: { id: string; title: string; note: string; services: Service[] }[] = [
  {
    id: "build",
    title: "Build & renovate",
    note: "Permit-ready work, managed end to end",
    services: [
      { code: "HM-01", slug: "home-renovations", name: "Home Renovation Contractor", short: "Complete home renovations in Ontario, managed start to finish by one project manager on a single schedule.", season: "all" },
      { code: "HM-02", slug: "kitchen-remodeling", name: "Kitchen Remodeling & Custom Cabinets", short: "Custom cabinetry, countertops, islands and full kitchen remodels built to a fixed price.", season: "all" },
      { code: "HM-03", slug: "bathroom-renovations", name: "Bathroom Renovations", short: "Tile, tubs, walk-in showers, vanities and accessibility upgrades for safer, modern bathrooms.", season: "all" },
      { code: "HM-04", slug: "basement-finishing", name: "Basement Finishing & Legal Secondary Suites", short: "Framing, insulation, egress windows and code-compliant basement apartments that add living space and rental income.", season: "all" },
      { code: "HM-05", slug: "new-construction", name: "New Home Construction& Additions", short: "Ground-up builds, garages, home additions and second-storey expansions delivered on schedule.", season: [4, 5, 6, 7, 8, 9, 10] },
      { code: "HM-06", slug: "drywall-plaster", name: "Drywall Installation & Plaster Repair", short: "Boarding, taping, mudding, texture matching and seamless patch repair for smooth, paint-ready walls.", season: "all" },
    ],
  },
  {
    id: "interiors",
    title: "Interiors & finishes",
    note: "The work people live with every day",
    services: [
      { code: "HM-07", slug: "painting", name: "Interior & Exterior Painting Services", short: "Spray and brush painting, colour consultation and cabinet refinishing for homes and commercial spaces.", season: "all" },
      { code: "HM-08", slug: "Flooring installation", name: "Flooring Installation", short: "Hardwood, engineered, luxury vinyl, tile, laminate and carpet installed by professional flooring crew.", season: "all" },
      { code: "HM-09", slug: "bathtub-reglazing", name: "Bathtub Reglazing & Tile Refinishing", short: "Refinish tubs, tile and sinks in one day for a fraction of the cost of replacement.", season: "all" },
      { code: "HM-10", slug: "windows-doors", name: "Window & Door Installation and Repair", short: "Supply and installation, weather sealing, hardware and glass repair to cut drafts and energy bills", season: "all" },
      { code: "HM-11", slug: "electrical", name: "Electrical Services & EV Charger Installation", short: "Light fixtures, panel upgrades, EV chargers and code-compliance corrections by qualified electricians..", season: "all" },
      { code: "HM-12", slug: "plumbing", name: "Plumbing Repair & Installation", short: "Fixtures, rough-ins, leak repair, backflow and drain service for homes and commercial buildings.", season: "all" },
      { code: "HM-13", slug: "handyman-repairs", name: "Handyman Services & Punch-List Repairs", short: "Small repairs, punch lists and the odd jobs other contractors will not book.", season: "all" },
    ],
  },
  {
    id: "grounds",
    title: "Grounds & exterior",
    note: "Season-driven, scheduled in advance",
    services: [
      { code: "HM-14", slug: "landscaping", name: "Landscaping, Lawn Care & Garden Maintenance", short: "Landscape design, planting, sod, mulch, garden beds and seasonal cleanups for curb appeal.", season: [4, 5, 6, 7, 8, 9, 10, 11] },
      { code: "HM-15", slug: "asphalt-repair", name: "Asphalt Paving & Driveway Repair", short: "Patching, crack filling, sealcoating, resurfacing and line painting for driveways and parking lots.", season: [5, 6, 7, 8, 9] },
      { code: "HM-16", slug: "roofing-siding", name: "Roofing & Siding Repair", short: "Shingle repair and replacement, soffit, fascia and siding work that protects your property from the weather.", season: [4, 5, 6, 7, 8, 9, 10] },
      { code: "HM-17", slug: "pressure-washing", name: "Pressure Washing for Homes & Storefronts", short: "Siding, driveways, decks, walkways and commercial storefronts cleaned and restored.", season: [4, 5, 6, 7, 8, 9, 10] },
      { code: "HM-18", slug: "snow-removal", name: "Snow Plowing & Ice Management", short: "Seasonal contracts for plowing, shovelling, salting and snow hauling at homes and commercial sites.", season: [11, 12, 1, 2, 3] },
    ],
  },
  {
    id: "care",
    title: "Care & logistics",
    note: "Keeping properties turning over",
    services: [
      { code: "HM-19", slug: "cleaning", name: "Commercial & Residential Cleaning Services", short: "Recurring janitorial, deep cleaning and move-out cleaning with reliable scheduling.", season: "all" },
      { code: "HM-20", slug: "post-construction-cleanup", name: "Post-Construction Cleaning", short: "Dust removal, debris hauling and final hand-over cleaning so the finished space is move-in ready.", season: "all" },
      { code: "HM-21", slug: "junk-removal", name: "Junk Removal & Property Clear-Outs", short: "From single items to full property clear-outs, sorted, responsibly disposed of and diverted from landfill.", season: "all" },
      { code: "HM-22", slug: "moving-labour", name: "Moving & Labour Services", short: "Local moves, loading crews, in-building shifts and storage runs by trained labour teams.", season: "all" },
      { code: "HM-23", slug: "property-turnover", name: "Property Turnover & Make-Ready Services", short: "Between-tenant repairs, paint, cleaning and inspection completed in one visit to cut vacancy time.", season: "all" },
    ],
  },
];

export const allServices: Service[] = serviceGroups.flatMap((g) => g.services);

/* --------------------------------------------------------------------------- */

export const about = {
  eyebrow: "About Homsify",
  title: "Why Choose Homsify for Renovation and Construction Services?",
  body:
    "Homsify is an Ontario general contractor and property maintenance company that replaces five separate trades with one accountable team. You get a single project manager, a written fixed-price quote and crews we employ ourselves, so the standard stays the same on a downtown condo, a retail plaza or a municipal building.",
  image: px(8470047, 1100),
  imageAlt: "Homsify project manager and contractor inspecting a freshly renovated interior in Ontario",
  badge: { value: "23", label: "Services under one roof" },
  points: [
    "Dedicated project manager from quote to final walkthrough",
    "Fixed-price written quotes that hold, with no surprise add-ons",
    "Fully insured, WSIB-covered in-house crews",
    "2-year written workmanship warranty on completed work",
  ],
};

export const sectors = [
  {
    slug: "residential",
    title: "Residential",
    image: px(7218568, 900),
    body: "Homeowners, landlords and property managers get one number to call for everything from a leaking tap to a full home renovation",
    points: ["Home renovations & additions", "Seasonal lawn care & landscaping", "Tenant turnover packages", "Repairs & handyman services"],
  },
  {
    slug: "commercial",
    title: "Commercial",
    image: px(8293640, 900),
    body: "Scheduled maintenance and after-hours work for retail, office, industrial and multi-unit sites, planned so it never disrupts your operations.",
    points: ["Scheduled maintenance contracts", "Parking lot & asphalt programs", "Tenant fit-outs", "Janitorial & waste removal"],
  },
  {
    slug: "public-sector",
    title: "Public sector",
    image: px(8470030, 900),
    body: "Procurement-ready documentation and tender support for municipalities, schools, healthcare facilities and non-profits. Fully insured and WSIB covered.",
    points: ["RFP & tender submissions", "Screened crews", "Accessibility retrofits", "Facility maintenance"],
  },
];

export const process = [
  { n: "01", title: "Tell Us About Your Property", body: "Send your address, property type and the work you need. A project manager reads every request personally, so you never deal with an auto-responder." },
  { n: "02", title: "Free Site Visit & Fixed-Price Quote", body: "We visit, measure and return an itemized written quote with a fixed price and a start date. Estimates are free with no obligation." },
  { n: "03", title: "Scheduled, Insured Crews", body: "One project manager coordinates a schedule with real dates and the crews we employ. Site protection and waste disposal are included in scope." },
  { n: "04", title: "Final Walkthrough & 2-Year Warranty", body: "We walk the finished work with you, close the punch list before invoicing, and back it with a 2-year written workmanship warranty." },
];

export const projects = [
  { title: "Century Home Full Renovation in London, Ontario", body:"Whole-home renovation of a heritage property, managed by one project manager.", sector: "Residential", location: "London", image: px(3615725, 1000) },
  { title: "Retail Plaza Parking Lot & Asphalt Repair in Chatham-Kent", body:"Crack filling, resurfacing and line painting for a commercial plaza", sector: "Commercial", location: "Chatham-Kent", image: px(8470046, 1000) },
  { title: "Community Centre Accessibility Retrofit in Sarnia", body:"Accessibility upgrades completed for a public facility to procurement standards.", sector: "Public sector", location: "Sarnia", image: px(8470795, 1000) },
  { title: "Kitchen & Main Floor Remodel in Kitchener", body:"Full kitchen and main-floor remodel finished on a fixed price and schedule.", sector: "Residential", location: "Kitchener", image: px(4567374, 1000) },
  { title: "12-Unit Property Turnover & Repaint in Windsor", body:"Between-tenant repairs, paint and cleaning across 12 units to cut vacancy time.", sector: "Commercial", location: "Windsor", image: px(5691679, 1000) },
  { title: "Seasonal Grounds Care & Snow Removal Contract in London", body:"Year-round grounds maintenance and winter snow plowing for a commercial site.", sector: "Commercial", location: "London", image: px(5691693, 1000) },
];

/** The five largest cities in the region, London included. */
export const cities = [
  { name: "London", note: "Head office" },
  { name: "Windsor", note: "Essex County" },
  { name: "Kitchener", note: "Waterloo Region" },
  { name: "Sarnia", note: "Lambton County" },
  { name: "Chatham-Kent", note: "Southwest" },
];

export const testimonials = [
  { quote: "We stopped juggling six contractors. Homsify handled the roof, the parking lot and the interior repaint on one schedule and one invoice.", name: "Marc Delaney", role: "Property manager, retail portfolio" },
  { quote: "The quote was fixed, itemised, and it held. That almost never happens on a century home.", name: "Priya Raman", role: "Homeowner, London" },
  { quote: "Documentation was procurement-ready on the first submission, and their crews were screened before they set foot on site.", name: "J. Whitfield", role: "Facilities lead, municipal client" },
];
export const faqs = [
  {
    q: "What does Homsify do?",
    a: "Homsify is an Ontario property maintenance and renovation contractor. We handle 23 services, including kitchen and bathroom renovations, basement finishing, painting, flooring, plumbing, electrical, roofing, landscaping and snow removal, all under one project manager, one fixed-price quote and one invoice."
  },
  {
    q: "Does Homsify give free estimates?",
    a: "Yes. Homsify provides free on-site estimates with no obligation. We visit the property, measure the work and return an itemized, fixed-price written quote with a start date. A project manager replies to every request within one business day, usually the same day."
  },
  {
    q: "Is Homsify insured and WSIB covered?",
    a: "Yes. Homsify is fully insured, and our crews are WSIB covered across residential, commercial and public-sector projects. This protects property owners from liability if an accident or damage occurs on site."
  },
  {
    q: "Does Homsify offer a warranty on its work?",
    a: "Yes. Every completed project is backed by a 2-year written workmanship warranty. We also walk the finished work with you and close the punch list before we invoice."
  },
  {
    q: "Which areas in Ontario does Homsify serve?",
    a: "Homsify serves southwestern Ontario, including London, Windsor, Kitchener, Sarnia and Chatham-Kent, and takes on commercial and public-sector projects across the province. Call 226-386-4012 to confirm service in your city."
  },
  {
    q: "Can Homsify handle multiple trades on one project?",
    a: "Yes. This is what Homsify is built for. Instead of hiring separate plumbers, electricians, painters and flooring installers, you get one project manager, one schedule and one invoice for every trade on the job."
  },
  {
    q: "Does Homsify work with commercial and public-sector clients?",
    a: "Yes. Homsify provides scheduled maintenance, tenant fit-outs and parking lot programs for commercial sites, plus RFP and tender support with procurement-ready documentation for municipalities, schools, healthcare facilities and non-profits."
  },
  {
    q: "Is Homsify available for emergency or urgent repairs?",
    a: "Homsify is available 24/7. Call 226-386-4012 for urgent repairs such as leaks or electrical issues."
  },
  {
    q: "How much does a renovation cost in Ontario?",
    a: "Cost depends on the size, materials and trades involved. Homsify gives a free, itemized, fixed-price written quote after a site visit, so you know the full cost before work starts and the price holds. Request a free quote to get an exact number for your property."
  }
];
export const quoteForm = {
  eyebrow: "Free Quote",
  title: "Get a Free Quote for Renovation and Maintenance in Ontario",
  lede:
    "Request a free, no-obligation, fixed-price quote from Homsify. Tell us about your property once, and a project manager will review your request and reply within one business day, usually the same day. No call centre, no auto-responder.",
  propertyTypes: ["Residential", "Commercial", "Public sector / institutional", "Multi-residential"],
  budgets: ["Under $2,500", "$2,500 – $10,000", "$10,000 – $50,000", "$50,000 – $250,000", "$250,000+", "Not sure yet"],
  timelines: ["Urgent — as soon as possible", "Within 2 weeks", "Within 1–3 months", "3+ months", "Planning / budgeting"],
  successMessage:
    "Request received. A confirmation is on its way to your inbox and a project manager will contact you within one business day.",
  errorMessage:
    "That didn't send. Call or text 226-386-4012, or email info@homsify.ca, and we'll take the details directly.",
};

export const seo = {
  title: "Homsify — Property Maintenance, Renovation & Services | Ontario",
  description:
    "One contractor for every property need in Ontario. Renovations, painting, flooring, bathtub reglazing, landscaping, snow removal, asphalt, cleaning, junk removal and moving. Residential, commercial and public sector. Free quotes.",
  url: "https://homsify.ca",
};
