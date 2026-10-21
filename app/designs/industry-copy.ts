import type { Locale } from "../i18n/config";

/**
 * Per-industry copy for the filtered designs listings (/designs/<industry>,
 * /nl/ontwerpen/<branche>): the page's meta title and description, and the
 * hero intro that replaces the generic one. Without these all nine industries
 * (in both languages) shared one title, description and opening paragraph,
 * which search engines report as duplicate pages.
 *
 * Keyed by `Template.category`, like INDUSTRY_SLUGS. Kept free of
 * templates-data so the hero (a client bundle) can import it.
 */
export type IndustryCopy = {
  title: string;
  description: string;
  intro: string;
};

export const INDUSTRY_COPY: Record<string, Record<Locale, IndustryCopy>> = {
  Cleaning: {
    en: {
      title: "Cleaning Company Website Designs | Growth Rocket",
      description:
        "Website designs for cleaning companies: show your services, take quote requests and bookings online, and manage them in Growth Rocket Hub. From €69/month.",
      intro:
        "Explore our website designs for cleaning companies. Show homeowners and businesses what you clean and where, and let them request a quote or book online, with every request landing in your Hub.",
    },
    nl: {
      title: "Websiteontwerpen voor schoonmaakbedrijven | Growth Rocket",
      description:
        "Websiteontwerpen voor schoonmaakbedrijven: laat je diensten zien, ontvang offerteaanvragen en boekingen online en beheer alles in Growth Rocket Hub. Vanaf €69 p/m.",
      intro:
        "Ontdek onze websiteontwerpen voor schoonmaakbedrijven. Laat particulieren en bedrijven zien wat je schoonmaakt en waar, en laat ze online een offerte aanvragen of boeken. Elke aanvraag komt binnen in je Hub.",
    },
  },
  dentist: {
    en: {
      title: "Dental Practice Website Designs | Growth Rocket",
      description:
        "Website designs for dental practices: present your treatments and team, let patients request appointments online and manage them in one Hub. From €69/month.",
      intro:
        "Explore our website designs for dental practices. Introduce your treatments and your team, reassure new patients, and let them request an appointment online, managed from your Growth Rocket Hub.",
    },
    nl: {
      title: "Websiteontwerpen voor tandartsen | Growth Rocket",
      description:
        "Websiteontwerpen voor tandartspraktijken: presenteer je behandelingen en team, laat patiënten online een afspraak aanvragen en beheer alles in één Hub. Vanaf €69 p/m.",
      intro:
        "Ontdek onze websiteontwerpen voor tandartspraktijken. Stel je behandelingen en je team voor, stel nieuwe patiënten gerust en laat ze online een afspraak aanvragen, beheerd vanuit je Growth Rocket Hub.",
    },
  },
  electrician: {
    en: {
      title: "Electrician Website Designs | Growth Rocket",
      description:
        "Website designs for electricians: list your services and service area, collect job enquiries, and send quotes and invoices from Growth Rocket Hub. From €69/month.",
      intro:
        "Explore our website designs for electricians. Show the work you take on and the area you cover, collect job enquiries online, and send quotes and invoices from your Growth Rocket Hub.",
    },
    nl: {
      title: "Websiteontwerpen voor elektriciens | Growth Rocket",
      description:
        "Websiteontwerpen voor elektriciens: toon je diensten en werkgebied, ontvang klusaanvragen en verstuur offertes en facturen vanuit Growth Rocket Hub. Vanaf €69 p/m.",
      intro:
        "Ontdek onze websiteontwerpen voor elektriciens. Laat zien welke klussen je doet en in welk gebied je werkt, ontvang aanvragen online en verstuur offertes en facturen vanuit je Growth Rocket Hub.",
    },
  },
  logistics: {
    en: {
      title: "Logistics Company Website Designs | Growth Rocket",
      description:
        "Website designs for logistics and transport companies: explain your services, capture quote requests and keep customer contacts in Growth Rocket Hub. From €69/month.",
      intro:
        "Explore our website designs for logistics and transport companies. Explain what you move and where, give clients a clear way to request a quote, and keep every contact together in your Hub.",
    },
    nl: {
      title: "Websiteontwerpen voor logistieke bedrijven | Growth Rocket",
      description:
        "Websiteontwerpen voor logistieke en transportbedrijven: leg je diensten uit, ontvang offerteaanvragen en bewaar klantgegevens in Growth Rocket Hub. Vanaf €69 p/m.",
      intro:
        "Ontdek onze websiteontwerpen voor logistieke en transportbedrijven. Leg uit wat je vervoert en waarheen, geef klanten een duidelijke manier om een offerte aan te vragen en bewaar elk contact in je Hub.",
    },
  },
  physiotherapy: {
    en: {
      title: "Physiotherapy Website Designs | Growth Rocket",
      description:
        "Website designs for physiotherapy practices: introduce treatments and therapists, let patients book appointments online and manage them in one Hub. From €69/month.",
      intro:
        "Explore our website designs for physiotherapy practices. Introduce your treatments and therapists, answer patients’ first questions, and let them book an appointment online, managed from your Hub.",
    },
    nl: {
      title: "Websiteontwerpen voor fysiotherapeuten | Growth Rocket",
      description:
        "Websiteontwerpen voor fysiotherapiepraktijken: stel behandelingen en therapeuten voor, laat patiënten online afspraken maken en beheer ze in één Hub. Vanaf €69 p/m.",
      intro:
        "Ontdek onze websiteontwerpen voor fysiotherapiepraktijken. Stel je behandelingen en therapeuten voor, beantwoord de eerste vragen van patiënten en laat ze online een afspraak maken, beheerd vanuit je Hub.",
    },
  },
  plumber: {
    en: {
      title: "Plumber Website Designs | Growth Rocket",
      description:
        "Website designs for plumbers and heating engineers: show your services and call-out area, receive repair enquiries and send quotes from one Hub. From €69/month.",
      intro:
        "Explore our website designs for plumbers and heating engineers. Show your services and the area you cover, make it easy to report a leak or book a repair, and quote the job from your Hub.",
    },
    nl: {
      title: "Websiteontwerpen voor loodgieters | Growth Rocket",
      description:
        "Websiteontwerpen voor loodgieters en cv-monteurs: toon je diensten en werkgebied, ontvang reparatieaanvragen en verstuur offertes vanuit één Hub. Vanaf €69 p/m.",
      intro:
        "Ontdek onze websiteontwerpen voor loodgieters en cv-monteurs. Laat je diensten en werkgebied zien, maak het makkelijk om een lekkage te melden of een reparatie te boeken en stuur de offerte vanuit je Hub.",
    },
  },
  "real-estate": {
    en: {
      title: "Real Estate Agent Website Designs | Growth Rocket",
      description:
        "Website designs for real estate agents: showcase your services and local knowledge, capture viewing and valuation enquiries, and follow up in one Hub. From €69/month.",
      intro:
        "Explore our website designs for real estate agents. Showcase your services and local knowledge, capture viewing and valuation enquiries, and follow up with every buyer and seller from your Hub.",
    },
    nl: {
      title: "Websiteontwerpen voor makelaars | Growth Rocket",
      description:
        "Websiteontwerpen voor makelaars: toon je diensten en kennis van de regio, ontvang aanvragen voor bezichtigingen en taxaties en volg ze op in één Hub. Vanaf €69 p/m.",
      intro:
        "Ontdek onze websiteontwerpen voor makelaars. Laat je diensten en kennis van de regio zien, ontvang aanvragen voor bezichtigingen en taxaties en volg elke koper en verkoper op vanuit je Hub.",
    },
  },
  salon: {
    en: {
      title: "Hair Salon Website Designs | Growth Rocket",
      description:
        "Website designs for hair salons and barbers: present your treatments and prices, let clients book online and keep their details in one Hub. From €69/month.",
      intro:
        "Explore our website designs for hair salons and barbers. Present your treatments, prices and style, let clients book their next appointment online, and keep their details together in your Hub.",
    },
    nl: {
      title: "Websiteontwerpen voor kapsalons | Growth Rocket",
      description:
        "Websiteontwerpen voor kapsalons en barbiers: toon behandelingen en prijzen, laat klanten online afspraken maken en bewaar hun gegevens in één Hub. Vanaf €69 p/m.",
      intro:
        "Ontdek onze websiteontwerpen voor kapsalons en barbiers. Toon je behandelingen, prijzen en stijl, laat klanten online hun volgende afspraak maken en bewaar hun gegevens samen in je Hub.",
    },
  },
  solar: {
    en: {
      title: "Solar Installer Website Designs | Growth Rocket",
      description:
        "Website designs for solar panel installers: explain your installations, collect quote requests and manage enquiries, quotes and invoices in one Hub. From €69/month.",
      intro:
        "Explore our website designs for solar panel installers. Explain how an installation works and what it costs, collect quote requests online, and manage every enquiry, quote and invoice from your Hub.",
    },
    nl: {
      title: "Websiteontwerpen voor zonnepanelenbedrijven | Growth Rocket",
      description:
        "Websiteontwerpen voor zonnepaneleninstallateurs: leg je installaties uit, ontvang offerteaanvragen en beheer aanvragen, offertes en facturen in één Hub. Vanaf €69 p/m.",
      intro:
        "Ontdek onze websiteontwerpen voor zonnepaneleninstallateurs. Leg uit hoe een installatie werkt en wat die kost, ontvang offerteaanvragen online en beheer elke aanvraag, offerte en factuur vanuit je Hub.",
    },
  },
};

export function getIndustryCopy(
  category: string,
  locale: Locale,
): IndustryCopy | undefined {
  return INDUSTRY_COPY[category]?.[locale];
}
