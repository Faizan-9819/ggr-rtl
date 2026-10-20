/* Copy from finalcontent/Growth-Rocket-Electricians(-NL)-Standalone.html.
   Only the billing toggle rewrites content at runtime on those pages, so their
   static markup is the real copy. Both locales carry the same keys; components
   read the active one through `useElecCopy()`. */

import type { FeatureIconName } from "../components/sections/featureIcons";
import { useLanguage } from "../i18n/LanguageProvider";
import type { Locale } from "../i18n/config";

export type OfferFeature = { label: string; icon: FeatureIconName };

export type ScenarioStep = {
  step?: string;
  lines: string[];
};

export type DesignCard = {
  art: "direct" | "local" | "modern";
  miniHeading: string[];
  title: string;
  body: string;
  tag: string;
};

/* Same icon per row in both locales, so only the labels are written out. */
const WEBSITE_ICONS: FeatureIconName[] = [
  "pages",
  "mobileSeo",
  "video",
  "forms",
  "domain",
  "hosting",
  "maintenance",
];
const HUB_ICONS: FeatureIconName[] = [
  "leads",
  "booking",
  "customers",
  "quotes",
  "invoices",
  "support",
];

function withIcons(labels: string[], icons: FeatureIconName[]): OfferFeature[] {
  return labels.map((label, index) => ({ label, icon: icons[index] }));
}

const GUIDE_HREFS = [
  "https://www.getgrowthrocket.com/blog/electrician-website-checklist",
  "https://www.getgrowthrocket.com/blog/electrician-website-build-timeline",
  "https://www.getgrowthrocket.com/blog/10-how-to-write-an-about-us-page-for-an-electrician",
];

const PRICING_LINKS = {
  bespoke:
    "mailto:sales@getgrowthrocket.com?subject=Bespoke%20electrician%20website",
  start:
    "mailto:sales@getgrowthrocket.com?subject=Get%20started%20with%20Growth Rocket",
  call: "mailto:sales@getgrowthrocket.com?subject=Book%20a%20call%20about%20Growth%20Rocket",
};

/* ---------- EN ---------- */

const en = {
  HERO: {
    kicker: "FOR ELECTRICIANS IN THE NETHERLANDS",
    heading: "A website for electricians.",
    headingAccent: "With a system for the business behind it.",
    benefits: [
      "A professional website built for electricians.",
      "Book appointments, manage enquiries, send quotes, invoices and more.",
      "Hosting, maintenance and support, all handled for you.",
    ],
    primaryCta: { label: "Get Growth Rocket", href: "#industry-pricing" },
    textLink: {
      label: "Explore electrician designs",
      href: "/design/electrician",
    },
    meta: ["Online within 7 working days*", "€69 per month or €690 per year"],
    fee: "Plus €290 one-time onboarding fee.",
    footnote:
      "* The timeframe starts once we receive all required information and materials and depends on timely approvals.",
    photoAlt:
      "Electrician kneeling at a distribution board, working on the circuit breakers with a screwdriver",
    breadcrumbLabel: "Breadcrumb",
    breadcrumbHome: "Home",
    breadcrumbCurrent: "Websites for electricians",
    jumpLabel: "On this page",
  },

  JUMP_LINKS: [
    { href: "#industry-package", label: "What’s included" },
    { href: "#industry-local", label: "Your local presence" },
    { href: "#industry-designs", label: "Website designs" },
    { href: "#industry-pricing", label: "Pricing" },
    { href: "#industry-faq", label: "Questions" },
  ],

  INTRO: {
    heading: "Out on a job?",
    /* Source breaks this across two lines inside the accent span. */
    headingAccent: ["Your business stays", "open online."],
    paragraphs: [
      "When you’re replacing a consumer unit or working on an installation, you can’t always answer the phone. Your website can explain what you do, show where you work and give customers a way to send a request.",
      "Whether you work independently or lead a small team, Growth Rocket connects your website and day-to-day business operations in one complete online business system.",
    ],
  },

  /* ---------- Offer (duo cards) ---------- */
  OFFER: {
    heading: "Your website, business tools",
    headingAccent: "and technical care. Included.",
    intro:
      "A professional website for your electrical business, Growth Rocket Hub to manage everyday work, and a team to look after the technical side.",
    website: {
      headingLead: "Your ",
      headingHighlight: "website",
      headingTail: ", made for your electrical business.",
      sub: "We design it. We build it. We look after it.",
      foot: "Built for you. Looked after for you.",
      features: withIcons(
        [
          "8–10 pages, built for your business",
          "Mobile-friendly & SEO-ready",
          "30-second business video",
          "Enquiry & contact forms",
          "Your own domain name",
          "Hosting & SSL included",
          "Maintenance & updates",
        ],
        WEBSITE_ICONS,
      ),
    },
    hub: {
      headingHighlight: "Growth Rocket Hub",
      headingTail: ", your business tools in one place.",
      sub: "From your first enquiry to your invoice.",
      foot: "Your everyday work. All in one place.",
      features: withIcons(
        [
          "Inquiry Management",
          "Online appointment booking",
          "Customer & contact records",
          "Create & send quotes",
          "Create & send invoices",
          "Help & support requests",
        ],
        HUB_ICONS,
      ),
    },
    package: {
      eyebrow: "TWO PARTS. ONE COMPLETE PACKAGE.",
      heading: "Your website + your business tools.",
      priceLead: "From",
      price: "€69",
      pricePeriod: " / month",
      cta: { label: "Explore the package", href: "/pricing" },
    },
  },

  /* ---------- Workflow scenario ---------- */
  WORKFLOW: {
    headingParts: ["Get the request.", "Manage the job.", "Send the invoice."],
    listLabel: "Example customer journey",
    stepLabel: "Step",
    start: "A homeowner needs their consumer unit replaced.",
    steps: [
      {
        step: "1",
        lines: [
          "They send you **a job request**",
          "through your website,",
          "with their details.",
        ],
      },
      {
        step: "2",
        lines: [
          "You **review the request**",
          "in your Hub and",
          "**arrange a visit.**",
        ],
      },
      {
        step: "3",
        lines: [
          "You **send a quote,**",
          "then **an invoice** once",
          "the job is done.",
        ],
      },
    ] as ScenarioStep[],
    note: "For urgent enquiries, keep your phone number easy to find. Online requests can be reviewed when you’re available.",
  },

  /* ---------- Local presence ---------- */
  LOCAL: {
    heading: "Your business. Your expertise.",
    headingAccent: "Your website.",
    intro:
      "Show customers the work you do, where you do it and why they can trust you. We shape the design and content around your electrical business.",
    checks: [
      "Your logo, colours and business story",
      "Your electrical services and specialist work",
      "The towns and areas you genuinely cover",
      "Project photographs and completed installations",
      "Your team, experience and verified qualifications",
      "Genuine customer testimonials, ratings and reviews",
      "Business introductions and video testimonials",
      "Clear contact details, enquiry forms and booking options",
    ],
    small:
      "Use your real projects, feedback and credentials to help customers choose with confidence.",
    photoAlt:
      "Electrician at work, showing the people behind an electrical business",
  },

  /* ---------- Pricing ---------- */
  PRICING: {
    headingLines: ["Your website.", "Your business system."],
    headingAccent: "All looked after.",
    intro:
      "One complete Growth Rocket package for your electrical business, with an annual or monthly subscription and a one-time onboarding fee.",
    includes: [
      "A professional website tailored to your business",
      "Growth Rocket Hub for everyday business tasks",
      "Hosting, SSL, maintenance and support",
    ],
    smallLead: "Need additional pages or custom functionality? ",
    smallLink: {
      label: "Discuss a bespoke setup",
      href: PRICING_LINKS.bespoke,
    },
    cta: {
      label: "Start with Growth Rocket",
      href: PRICING_LINKS.start,
    },
  },

  /* The two states the [data-billing] switch toggles between. */
  BILLING: {
    annual: {
      old: "€990",
      current: "€690",
      period: "/ year",
      detail: "That’s €57.50 a month, billed annually.",
      saving: "Save €138 compared with 12 monthly payments.",
    },
    monthly: {
      old: "€99",
      current: "€69",
      period: "/ month",
      detail: "Billed monthly.",
      saving: "Save €138 a year when you choose annual billing.",
    },
  },

  /* The billing switch's own labels. */
  BILLING_UI: {
    groupLabel: "Choose billing period",
    annually: "Annually",
    saveBadge: "Save 17%",
    monthly: "Monthly",
  },

  SETUP_FEE: {
    amount: "+ €290",
    label: "one-time onboarding fee",
  },

  /* ---------- Designs ---------- */
  DESIGNS: {
    heading: "Pick your electrician website.",
    headingAccent: "Make it your own.",
    intro:
      "Choose a direction, then make it yours with your branding, services and project photographs. Your connected Growth Rocket system comes with it.",
    miniNavLogo: "YOUR LOGO",
    miniNavLinks: "Services   Projects   Contact",
    miniButton: "Request a quote",
    cards: [
      {
        art: "direct",
        miniHeading: ["Electrical work.", "Done properly."],
        title: "Clear & dependable",
        body: "A direct layout for services, coverage and quote requests.",
        tag: "Design placeholder",
      },
      {
        art: "local",
        miniHeading: ["Your local", "electrical team."],
        title: "Local & approachable",
        body: "A personal introduction with room for your people and projects.",
        tag: "Design placeholder",
      },
      {
        art: "modern",
        miniHeading: ["Powering", "what’s next."],
        title: "Modern & precise",
        body: "A contemporary direction for installation and specialist work.",
        tag: "Design placeholder",
      },
    ] as DesignCard[],
    small:
      "Illustrative design directions. Final electrician design previews will be added to the collection.",
  },

  /* ---------- Launch steps ---------- */
  LAUNCH: {
    headingLead: "Online within ",
    headingAccent: "7 working days*.",
    headingTail: "Without the tech headache.",
    intro: "Four clear steps. We do the setup, you have the say.",
    steps: [
      {
        num: "01",
        title: "Tell us your story.",
        body: "Your services, your customers, your ideas. We get to know what makes your business yours.",
        owner: "YOU + US",
      },
      {
        num: "02",
        title: "We bring it to life.",
        body: "We design and build your website and set up your enquiry forms and appointments.",
        owner: "WE TAKE IT FROM HERE",
      },
      {
        num: "03",
        title: "Make it feel right.",
        body: "Take a look, tell us what you think, and we make the final adjustments together.",
        owner: "YOUR SIGN-OFF",
      },
      {
        num: "04",
        title: "You’re open online.",
        body: "Your website goes live on your own domain, tested and connected to your Growth Rocket Hub.",
        owner: "READY FOR BUSINESS",
      },
    ],
    small:
      "* The timeframe starts once we receive all required information and materials and depends on timely approvals.",
  },

  /* ---------- Call teaser ---------- */
  CALL: {
    headingLead: "Start with the complete",
    headingAccent: "Growth Rocket",
    headingTail: " package.",
    introLead:
      "Your professional website, Growth Rocket Hub, hosting, maintenance and support.",
    /* The source ends the sentence above; there is no bolded price after it. */
    introStrong: "",
    priceLabel: "FROM",
    price: "€69",
    pricePeriod: "/ month",
    cta: {
      label: "Book a call",
      href: PRICING_LINKS.call,
    },
  },

  /* ---------- FAQ ---------- */
  FAQ: {
    heading: "Questions from",
    headingAccent: "electrical businesses.",
    intro: "Clear answers before you get started.",
  },

  FAQ_ITEMS: [
    {
      question: "Is Growth Rocket just an electrician website?",
      answer:
        "Your professional website is one part of the package. You also get Growth Rocket Hub for enquiries, appointments, customer contacts, quotes and invoices, plus hosting, maintenance and support.",
    },
    {
      question: "Does this suit an independent electrician or a small team?",
      answer:
        "It is designed for freelancers and small businesses. We shape the website around your services and how customers contact you. If you need specialist workflows or integrations, discuss those with us before choosing your setup.",
    },
    {
      question: "Can I keep my existing domain and website content?",
      answer:
        "Yes. We can review your current content and discuss using your existing domain. We agree the transfer steps before the new website goes live.",
    },
    {
      question: "Can customers book electrical jobs directly?",
      answer:
        "Online appointment tools are included. Use them for the services or visits you are comfortable scheduling. For work that needs more information before a time or price can be agreed, direct customers to an enquiry instead.",
    },
    {
      question: "Can I show the towns where I work?",
      answer:
        "Yes. Your website can describe your genuine service area and the work you offer there. We use the coverage information you provide; we do not create fictional offices or claim you serve places you do not cover.",
    },
    {
      question: "Will this guarantee a first-page Google ranking?",
      answer:
        "No. The website is mobile-friendly and SEO-ready, providing a foundation for search visibility. Rankings also depend on competition, useful content and other factors. We do not guarantee positions or a specific number of leads.",
    },
    {
      question: "What will I pay to get started?",
      answer:
        "Annual billing is €690 per year plus €290 one-time onboarding: €980 for the first year before any separately agreed extras. Monthly billing is €69 per month plus the same onboarding fee. Annual billing saves €138 compared with 12 monthly payments.",
    },
    {
      question: "What happens when I need help or a change?",
      answer:
        "Hosting, SSL, maintenance, technical updates and support are included. Raise help and support requests through Growth Rocket Hub. Additional pages or bespoke functionality can be discussed separately.",
    },
  ] as ReadonlyArray<{ question: string; answer: string }>,

  /* ---------- Guide / blog ---------- */
  GUIDE: {
    heading: "Planning your",
    headingAccent: "electrician website?",
    intro:
      "Practical reading for electrical businesses: what to include, how to prepare and how to tell your story.",
    cards: [
      {
        num: "01",
        topic: "Website checklist",
        title: "The pages your electrician website needs",
        body: "Plan your services, project examples and contact information before the build starts.",
        href: GUIDE_HREFS[0],
      },
      {
        num: "02",
        topic: "Launch planning",
        title: "How long does an electrician website take?",
        body: "Understand the stages of a website project and what helps keep your launch moving.",
        href: GUIDE_HREFS[1],
      },
      {
        num: "03",
        topic: "Building trust",
        title: "Tell the story behind your electrical business",
        body: "Make your About page a useful introduction to the people and experience behind the work.",
        href: GUIDE_HREFS[2],
      },
    ],
    readLabel: "Read the guide",
  },

  /* ---------- Close ---------- */
  CLOSE: {
    heading: "Great at your trade.",
    headingAccent: "Ready for your next chapter.",
    bodyLines: [
      "Your professional website. Your connected business system.",
      "A team to keep the technical side running.",
    ],
    cta: { label: "Get Growth Rocket", href: "#industry-pricing" },
  },
};

export type ElecCopy = typeof en;

/* ---------- NL ---------- */

const nl: ElecCopy = {
  HERO: {
    /* Sentence case, as the source writes (and renders) it. */
    kicker: "Voor elektriciens in Nederland",
    heading: "Een website voor elektriciens.",
    headingAccent: "Met een systeem voor het bedrijf erachter.",
    benefits: [
      "Een professionele website voor jouw elektrotechnisch bedrijf.",
      "Plan afspraken, beheer aanvragen, verstuur offertes en facturen, en meer.",
      "Hosting, onderhoud en ondersteuning: wij regelen het voor je.",
    ],
    primaryCta: { label: "Kies Growth Rocket", href: "#industry-pricing" },
    textLink: { label: "Bekijk de ontwerpen", href: "/design/electrician" },
    meta: ["Binnen 7 werkdagen online*", "€69 per maand of €690 per jaar"],
    fee: "Plus €290 eenmalige opstartkosten.",
    footnote:
      "* De termijn begint zodra we alle benodigde informatie en materialen hebben ontvangen en is afhankelijk van tijdige goedkeuring.",
    photoAlt:
      "Elektricien geknield bij een verdeelkast, aan het werk aan de installatieautomaten met een schroevendraaier",
    breadcrumbLabel: "Broodkruimelnavigatie",
    breadcrumbHome: "Home",
    breadcrumbCurrent: "Websites voor elektriciens",
    jumpLabel: "Op deze pagina",
  },

  JUMP_LINKS: [
    { href: "#industry-package", label: "Wat je krijgt" },
    { href: "#industry-local", label: "Lokaal zichtbaar" },
    { href: "#industry-designs", label: "Websiteontwerpen" },
    { href: "#industry-pricing", label: "Prijzen" },
    { href: "#industry-faq", label: "Vragen" },
  ],

  INTRO: {
    heading: "Aan het werk bij een klant?",
    headingAccent: ["Je bedrijf blijft", "online bereikbaar."],
    paragraphs: [
      "Als je een groepenkast vervangt of aan een installatie werkt, kun je niet altijd de telefoon opnemen. Je website laat zien wat je doet en waar je werkt, en geeft klanten de mogelijkheid om een aanvraag te sturen.",
      "Of je nu zelfstandig werkt of een klein team aanstuurt: Growth Rocket verbindt je website en dagelijkse bedrijfsvoering in één compleet online businesssysteem.",
    ],
  },

  OFFER: {
    heading: "Je website, met alles om je dagelijkse werk te regelen.",
    headingAccent: "En technisch beheer, voor je geregeld.",
    intro:
      "Een professionele website voor je elektrotechnisch bedrijf, Growth Rocket Hub voor je dagelijkse werk en een team dat de techniek voor je regelt.",
    website: {
      headingLead: "Jouw ",
      headingHighlight: "website",
      headingTail: ", gemaakt voor jouw elektrotechnisch bedrijf.",
      sub: "Wij ontwerpen, bouwen en onderhouden je website.",
      foot: "Voor jou gemaakt. Voor jou onderhouden.",
      features: withIcons(
        [
          "8–10 pagina’s voor jouw bedrijf",
          "Mobielvriendelijk en klaar voor SEO",
          "Bedrijfsvideo van 30 seconden",
          "Aanvraag- en contactformulieren",
          "Je eigen domeinnaam",
          "Inclusief hosting en SSL",
          "Onderhoud en updates",
        ],
        WEBSITE_ICONS,
      ),
    },
    hub: {
      headingHighlight: "Growth Rocket Hub",
      headingTail: ", alles om je dagelijkse werk te regelen op één plek.",
      sub: "Van de eerste aanvraag tot de factuur.",
      foot: "Je dagelijkse werk. Alles op één plek.",
      features: withIcons(
        [
          "Aanvragen beheren",
          "Online afspraken boeken",
          "Klanten en contacten beheren",
          "Offertes maken en versturen",
          "Facturen maken en versturen",
          "Supportverzoeken indienen",
        ],
        HUB_ICONS,
      ),
    },
    package: {
      eyebrow: "TWEE ONDERDELEN. ÉÉN PAKKET.",
      heading: "Je website, met alles om je dagelijkse werk te regelen.",
      priceLead: "Vanaf",
      price: "€69",
      pricePeriod: " / maand",
      cta: { label: "Bekijk het pakket", href: "/pricing" },
    },
  },

  WORKFLOW: {
    headingParts: [
      "Ontvang de aanvraag.",
      "Regel de klus.",
      "Verstuur de factuur.",
    ],
    listLabel: "Voorbeeld van een klanttraject",
    stepLabel: "Stap",
    start: "Een huiseigenaar wil de groepenkast laten vervangen.",
    steps: [
      {
        step: "1",
        lines: [
          "Je ontvangt **een aanvraag**",
          "via je website,",
          "met de klantgegevens.",
        ],
      },
      {
        step: "2",
        lines: [
          "Je **bekijkt de aanvraag**",
          "in je Hub en",
          "**plant een bezoek.**",
        ],
      },
      {
        step: "3",
        lines: [
          "Je **stuurt een offerte,**",
          "gevolgd door **een factuur**",
          "na de klus.",
        ],
      },
    ],
    note: "Zorg dat je telefoonnummer goed zichtbaar is voor spoedgevallen. Online aanvragen bekijk je wanneer het jou uitkomt.",
  },

  LOCAL: {
    heading: "Jouw bedrijf. Jouw vakmanschap.",
    headingAccent: "Jouw website.",
    intro:
      "Laat klanten zien wat je doet, waar je werkt en waarom ze op je kunnen rekenen. We stemmen het ontwerp en de inhoud af op jouw bedrijf.",
    checks: [
      "Je logo, kleuren en het verhaal van je bedrijf",
      "Je diensten en specialisaties",
      "De plaatsen en regio’s waar je werkt",
      "Foto’s van je projecten en installaties",
      "Je team, ervaring en behaalde kwalificaties",
      "Echte klantervaringen, beoordelingen en reviews",
      "Bedrijfsvideo’s en klantervaringen op video",
      "Duidelijke contactgegevens, aanvraagformulieren en mogelijkheden om een afspraak te maken",
    ],
    small:
      "Laat met je eigen projecten, klantervaringen en kwalificaties zien waarom klanten voor jou kunnen kiezen.",
    photoAlt: "Elektricien aan het werk voor zijn elektrotechnisch bedrijf",
  },

  PRICING: {
    headingLines: ["Jouw website.", "Jouw complete online businesssysteem."],
    headingAccent: "Alles voor je geregeld.",
    intro:
      "Eén Growth Rocket-pakket voor je elektrotechnisch bedrijf. Je betaalt per jaar of per maand, plus eenmalige opstartkosten.",
    includes: [
      "Een professionele website op maat voor je bedrijf",
      "Growth Rocket Hub voor je dagelijkse bedrijfsvoering",
      "Hosting, SSL, onderhoud en ondersteuning",
    ],
    smallLead: "Extra pagina’s of specifieke functies nodig? ",
    smallLink: {
      label: "Bespreek de mogelijkheden voor maatwerk",
      href: PRICING_LINKS.bespoke,
    },
    cta: {
      label: "Start met Growth Rocket",
      href: PRICING_LINKS.start,
    },
  },

  BILLING: {
    annual: {
      old: "€990",
      current: "€690",
      period: "/ jaar",
      detail: "Dat is €57,50 per maand, jaarlijks gefactureerd.",
      saving: "Je bespaart €138 ten opzichte van 12 maandbetalingen.",
    },
    monthly: {
      old: "€99",
      current: "€69",
      period: "/ maand",
      detail: "Maandelijks gefactureerd.",
      saving: "Bespaar €138 per jaar als je jaarlijks betaalt.",
    },
  },

  BILLING_UI: {
    groupLabel: "Kies je betaalperiode",
    annually: "Jaarlijks",
    saveBadge: "Bespaar 17%",
    monthly: "Maandelijks",
  },

  SETUP_FEE: {
    amount: "+ €290",
    label: "eenmalige opstartkosten",
  },

  DESIGNS: {
    heading: "Kies je websiteontwerp.",
    headingAccent: "Maak het helemaal van jou.",
    intro:
      "Kies een ontwerp en maak het eigen met je huisstijl, diensten en projectfoto’s. Je krijgt er het gekoppelde Growth Rocket-systeem bij.",
    miniNavLogo: "Jouw logo",
    miniNavLinks: "Diensten   Projecten   Contact",
    miniButton: "Vraag een offerte aan",
    cards: [
      {
        art: "direct",
        miniHeading: ["Elektrotechniek.", "Vakkundig geregeld."],
        title: "Helder en betrouwbaar",
        body: "Een overzichtelijk ontwerp voor je diensten, werkgebied en offerteaanvragen.",
        tag: "Voorbeeldontwerp",
      },
      {
        art: "local",
        miniHeading: ["Jouw elektricien", "in de buurt."],
        title: "Lokaal en persoonlijk",
        body: "Een persoonlijke kennismaking met ruimte voor je team en projecten.",
        tag: "Voorbeeldontwerp",
      },
      {
        art: "modern",
        miniHeading: ["Klaar voor", "de toekomst."],
        title: "Modern en doordacht",
        body: "Een eigentijds ontwerp voor installatiewerk en specialistische diensten.",
        tag: "Voorbeeldontwerp",
      },
    ],
    small:
      "Deze ontwerpen geven een indruk van de mogelijkheden. De definitieve voorbeelden voor elektriciens volgen binnenkort.",
  },

  LAUNCH: {
    headingLead: "Binnen ",
    headingAccent: "7 werkdagen online*.",
    headingTail: "Zonder technisch gedoe.",
    intro: "Vier heldere stappen. Wij regelen het, jij bepaalt.",
    steps: [
      {
        num: "01",
        title: "Vertel ons je verhaal.",
        body: "Je diensten, je klanten, je ideeën. We leren jou en je bedrijf kennen.",
        owner: "Jij + wij",
      },
      {
        num: "02",
        title: "Wij bouwen je website.",
        body: "We ontwerpen en bouwen je website en richten je aanvraagformulieren en afspraken in.",
        owner: "Wij gaan aan de slag",
      },
      {
        num: "03",
        title: "Samen de puntjes op de i.",
        body: "Bekijk het resultaat en laat ons weten wat je ervan vindt. Samen maken we de laatste aanpassingen.",
        owner: "Jouw akkoord",
      },
      {
        num: "04",
        title: "Je website gaat live.",
        body: "Je website gaat live op je eigen domein, getest en gekoppeld aan je Growth Rocket Hub.",
        owner: "Klaar voor je klanten",
      },
    ],
    small:
      "* De termijn begint zodra we alle benodigde informatie en materialen hebben ontvangen en is afhankelijk van tijdige goedkeuring.",
  },

  CALL: {
    headingLead: "Kies het",
    headingAccent: "Growth Rocket",
    headingTail: " pakket.",
    introLead:
      "Je professionele website, Growth Rocket Hub, hosting, onderhoud en ondersteuning.",
    introStrong: "",
    priceLabel: "VANAF",
    price: "€69",
    pricePeriod: "/ maand",
    cta: {
      label: "Plan een gesprek",
      href: PRICING_LINKS.call,
    },
  },

  FAQ: {
    heading: "Vragen van",
    headingAccent: "elektrotechnische bedrijven.",
    intro: "Heldere antwoorden op je vragen.",
  },

  /* The source NL page still shows these in English, so the Dutch is our own
     translation, in the same "je" voice as the rest of the page. */
  FAQ_ITEMS: [
    {
      question: "Is Growth Rocket alleen een website voor elektriciens?",
      answer:
        "Je professionele website is één onderdeel van het pakket. Je krijgt ook Growth Rocket Hub voor aanvragen, afspraken, klantcontacten, offertes en facturen, plus hosting, onderhoud en ondersteuning.",
    },
    {
      question: "Past dit bij een zelfstandige elektricien of een klein team?",
      answer:
        "Het is gemaakt voor zzp’ers en kleine bedrijven. We stemmen de website af op je diensten en op de manier waarop klanten contact met je opnemen. Heb je specialistische werkprocessen of koppelingen nodig? Bespreek die dan met ons voordat je een pakket kiest.",
    },
    {
      question: "Kan ik mijn huidige domein en website-inhoud houden?",
      answer:
        "Ja. We kunnen je huidige content bekijken en het gebruik van je bestaande domein met je bespreken. We spreken de stappen voor de overstap af voordat je nieuwe website live gaat.",
    },
    {
      question: "Kunnen klanten elektrische klussen direct boeken?",
      answer:
        "Online afspraken plannen is inbegrepen. Gebruik het voor de diensten of bezoeken die je graag zo inplant. Voor werk waarvoor je eerst meer informatie nodig hebt voordat je een tijd of prijs kunt afspreken, verwijs je klanten naar een aanvraag.",
    },
    {
      question: "Kan ik laten zien in welke plaatsen ik werk?",
      answer:
        "Ja. Je website kan je werkelijke werkgebied beschrijven en de werkzaamheden die je daar uitvoert. We gebruiken de informatie over je werkgebied die jij aanlevert; we verzinnen geen vestigingen en beweren niet dat je plaatsen bedient waar je niet werkt.",
    },
    {
      question: "Garandeert dit een plek op de eerste pagina van Google?",
      answer:
        "Nee. De website is mobielvriendelijk en klaar voor SEO, en vormt zo een basis voor je vindbaarheid. Je positie hangt ook af van concurrentie, nuttige content en andere factoren. We garanderen geen posities of een bepaald aantal aanvragen.",
    },
    {
      question: "Wat betaal ik om te starten?",
      answer:
        "Bij jaarlijkse betaling betaal je €690 per jaar plus €290 eenmalige opstartkosten: €980 voor het eerste jaar, exclusief eventuele apart afgesproken extra’s. Bij maandelijkse betaling betaal je €69 per maand plus dezelfde opstartkosten. Met jaarlijkse betaling bespaar je €138 ten opzichte van 12 maandbetalingen.",
    },
    {
      question: "Wat gebeurt er als ik hulp of een aanpassing nodig heb?",
      answer:
        "Hosting, SSL, onderhoud, technische updates en ondersteuning zijn inbegrepen. Hulp- en supportverzoeken dien je in via Growth Rocket Hub. Extra pagina’s of maatwerkfuncties bespreken we apart.",
    },
  ],

  GUIDE: {
    heading: "Aan de slag met je",
    headingAccent: "elektricienswebsite?",
    intro:
      "Praktische tips voor je elektrotechnisch bedrijf: wat er op je website hoort, hoe je je voorbereidt en hoe je jouw verhaal vertelt.",
    cards: [
      {
        num: "01",
        topic: "Websitechecklist",
        title: "Welke pagina’s heeft je elektricienswebsite nodig?",
        body: "Bedenk vooraf hoe je je diensten, projecten en contactgegevens wilt presenteren.",
        href: GUIDE_HREFS[0],
      },
      {
        num: "02",
        topic: "Je lancering plannen",
        title: "Hoelang duurt het om je website te bouwen?",
        body: "Ontdek de stappen van een websiteproject en wat jij kunt doen om de planning op koers te houden.",
        href: GUIDE_HREFS[1],
      },
      {
        num: "03",
        topic: "Vertrouwen opbouwen",
        title: "Vertel het verhaal achter je elektrotechnisch bedrijf",
        body: "Laat op je Over ons-pagina zien wie je bent en welke ervaring je meebrengt.",
        href: GUIDE_HREFS[2],
      },
    ],
    readLabel: "Lees de tips",
  },

  CLOSE: {
    heading: "Sterk in je vak.",
    headingAccent: "Klaar voor de volgende stap.",
    bodyLines: [
      "Je professionele website. Je complete online businesssysteem.",
      "Een team dat de techniek voor je regelt.",
    ],
    cta: { label: "Kies Growth Rocket", href: "#industry-pricing" },
  },
};

export const ELEC_COPY: Record<Locale, ElecCopy> = { en, nl };

/** The copy for the page's active locale. */
export function useElecCopy(): ElecCopy {
  const { locale } = useLanguage();
  return ELEC_COPY[locale];
}
