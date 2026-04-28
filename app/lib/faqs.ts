// import type { Translation } from "../i18n/config";

// export type FaqAnswer = {
//   paragraphs: Translation[];
//   bullets?: Translation[];
// };

// export type FaqEntry = {
//   question: Translation;
//   answer: FaqAnswer;
// };

// export const FAQS: FaqEntry[] = [
//   {
//     question: {
//       en: "What is Growth Rocket?",
//       nl: "Wat is Growth Rocket?",
//     },
//     answer: {
//       paragraphs: [
//         {
//           en: "Growth Rocket is a simple, managed website solution for small businesses.",
//           nl: "Growth Rocket is een eenvoudige, beheerde website-oplossing voor kleine bedrijven.",
//         },
//         {
//           en: "We build your website, host it, and maintain it — and help you capture enquiries and bookings, all managed in one place.",
//           nl: "Wij maken je website, hosten deze en onderhouden alles — en helpen je om aanvragen en boekingen te ontvangen, allemaal beheerd op één plek.",
//         },
//       ],
//     },
//   },
//   {
//     question: {
//       en: "Do I really need a website if I already have a Google Business profile?",
//       nl: "Heb ik een website nodig als ik al een Google Bedrijfsprofiel heb?",
//     },
//     answer: {
//       paragraphs: [
//         {
//           en: "A Google Business profile helps people find you. A website helps them understand your services and contact you with confidence.",
//           nl: "Een Google Bedrijfsprofiel helpt mensen je te vinden. Een website helpt klanten je diensten te begrijpen en contact met je op te nemen met vertrouwen.",
//         },
//         {
//           en: "Both work best together — one drives visibility, the other builds trust and helps convert enquiries.",
//           nl: "Beide werken het beste samen — de één zorgt voor zichtbaarheid, de ander voor vertrouwen en aanvragen.",
//         },
//       ],
//     },
//   },
//   {
//     question: {
//       en: "What do I get with Growth Rocket?",
//       nl: "Wat krijg ik met Growth Rocket?",
//     },
//     answer: {
//       paragraphs: [{ en: "You get:", nl: "Je krijgt:" }],
//       bullets: [
//   { en: "A professional website", nl: "Een professionele website" },
//   { en: "Hosting and security", nl: "Hosting en beveiliging" },
//   { en: "Enquiry and booking setup", nl: "Een systeem voor aanvragen en boekingen" },
//   { en: "Ongoing updates and support", nl: "Doorlopende updates en ondersteuning" },
//   { en: "A simple system (Growth Rocket Hub) to manage everything in one place", nl: "Eén overzichtelijke plek om alles te beheren" },
// ],
//     },
//   },
//   {
//     question: {
//   en: "How long does it take to get my website live?",
//   nl: "Hoe snel staat mijn website online?",
// },
// answer: {
//   paragraphs: [
//     {
//       en: "Most websites are ready within a few days once we receive your details.",
//       nl: "De meeste websites staan binnen enkele dagen online zodra we je gegevens hebben ontvangen.",
//     },
//     {
//       en: "We handle everything, so you don’t need to manage the process yourself.",
//       nl: "Wij regelen alles, dus je hoeft zelf niets technisch te doen.",
//     },
//   ],
// },
//   },
//   {
//     question: {
//   en: "Do I need to manage the website myself?",
//   nl: "Moet ik mijn website zelf beheren?",
// },
// answer: {
//   paragraphs: [
//     { en: "No.", nl: "Nee." },
//     {
//       en: "We handle setup, updates, and maintenance for you. If you need changes, you can simply request them.",
//       nl: "Wij verzorgen de installatie, updates en het onderhoud. Als je iets wilt aanpassen, kun je dat eenvoudig aan ons doorgeven.",
//     },
//   ],
// },
//   },
//   {
//     question: {
//   en: "Will this help me get more customers?",
//   nl: "Helpt dit mij om meer klanten te krijgen?",
// },
// answer: {
//   paragraphs: [
//     {
//       en: "Growth Rocket makes it easier for customers to find your business, understand your services, and contact you.",
//       nl: "Growth Rocket maakt het makkelijker voor klanten om je bedrijf te vinden, je diensten te begrijpen en contact met je op te nemen.",
//     },
//     {
//       en: "The actual results depend on your location, demand, and how your business operates.",
//       nl: "Het resultaat hangt af van je locatie, vraag in de markt en hoe je bedrijf werkt.",
//     },
//   ],
// },
//   },
//   {
//     question: {
//       en: "How do enquiries and bookings work?",
//       nl: "How do enquiries and bookings work?",
//     },
//     answer: {
//       paragraphs: [
//         {
//           en: "Your website includes simple ways for customers to contact you — such as forms, calls, or messaging.",
//           nl: "Your website includes simple ways for customers to contact you — such as forms, calls, or messaging.",
//         },
//         {
//           en: "All enquiries are organised in one place so you can track and respond easily.",
//           nl: "All enquiries are organised in one place so you can track and respond easily.",
//         },
//       ],
//     },
//   },
//   {
//     question: {
//       en: "What is the Growth Rocket Hub?",
//       nl: "What is the Growth Rocket Hub?",
//     },
//     answer: {
//       paragraphs: [
//         {
//           en: "Growth Rocket Hub is your dashboard where you can view enquiries, manage your business details, and keep everything organised in one place.",
//           nl: "Growth Rocket Hub is your dashboard where you can view enquiries, manage your business details, and keep everything organised in one place.",
//         },
//       ],
//     },
//   },
//   {
//     question: {
//       en: "How much does it cost?",
//       nl: "How much does it cost?",
//     },
//     answer: {
//       paragraphs: [
//         {
//           en: "Growth Rocket is offered at a **fixed yearly price**.",
//           nl: "Growth Rocket is offered at a **fixed yearly price**.",
//         },
//         {
//           en: "This includes your website, hosting, and ongoing support — with no hidden charges.",
//           nl: "This includes your website, hosting, and ongoing support — with no hidden charges.",
//         },
//       ],
//     },
//   },
//   {
//     question: {
//       en: "Will my price change after the first year?",
//       nl: "Will my price change after the first year?",
//     },
//     answer: {
//       paragraphs: [
//         { en: "No.", nl: "No." },
//         {
//           en: "As long as you continue with the same plan, **your renewal price remains the same as what you paid initially**.",
//           nl: "As long as you continue with the same plan, **your renewal price remains the same as what you paid initially**.",
//         },
//       ],
//     },
//   },
//   {
//     question: {
//       en: "Is there a long-term contract?",
//       nl: "Is there a long-term contract?",
//     },
//     answer: {
//       paragraphs: [
//         {
//           en: "We offer yearly plans.",
//           nl: "We offer yearly plans.",
//         },
//         {
//           en: "If you’re looking for longer-term options, our team can guide you through **multi-year plans** as well.",
//           nl: "If you’re looking for longer-term options, our team can guide you through **multi-year plans** as well.",
//         },
//       ],
//     },
//   },
//   {
//     question: {
//       en: "Can I choose a design or template?",
//       nl: "Can I choose a design or template?",
//     },
//     answer: {
//       paragraphs: [
//         { en: "Yes.", nl: "Yes." },
//         {
//           en: "We have a range of professional layouts for different industries. Based on your business, we’ll suggest suitable options for you to choose from.",
//           nl: "We have a range of professional layouts for different industries. Based on your business, we’ll suggest suitable options for you to choose from.",
//         },
//       ],
//     },
//   },
//   {
//     question: {
//       en: "What if I don’t see a template for my industry?",
//       nl: "What if I don’t see a template for my industry?",
//     },
//     answer: {
//       paragraphs: [
//         {
//           en: "That’s not a problem.",
//           nl: "That’s not a problem.",
//         },
//         {
//           en: "We’ve worked across many industries and can adapt existing layouts to fit your business.",
//           nl: "We’ve worked across many industries and can adapt existing layouts to fit your business.",
//         },
//       ],
//     },
//   },
//   {
//     question: {
//       en: "Is there a refund policy?",
//       nl: "Is there a refund policy?",
//     },
//     answer: {
//       paragraphs: [
//         {
//           en: "Since the service is set up on a **yearly basis**, there are **no mid-term refunds**.",
//           nl: "Since the service is set up on a **yearly basis**, there are **no mid-term refunds**.",
//         },
//         {
//           en: "You can choose not to continue from the next year.",
//           nl: "You can choose not to continue from the next year.",
//         },
//       ],
//     },
//   },
//   {
//     question: {
//       en: "How do I get started?",
//       nl: "How do I get started?",
//     },
//     answer: {
//       paragraphs: [
//         {
//           en: "You can fill out a quick form or reach out on WhatsApp.",
//           nl: "You can fill out a quick form or reach out on WhatsApp.",
//         },
//         {
//           en: "We’ll guide you through the next steps and can even show you a preview of your website.",
//           nl: "We’ll guide you through the next steps and can even show you a preview of your website.",
//         },
//       ],
//     },
//   },
// ];

// function stripBold(text: string) {
//   return text.replace(/\*\*(.+?)\*\*/g, "$1");
// }

// export function answerToPlainText({ paragraphs, bullets }: FaqAnswer, locale: "en" | "nl" = "en") {
//   const lines = paragraphs.map(p => p[locale] ?? p.en);
//   if (bullets) lines.push(...bullets.map((b) => `- ${b[locale] ?? b.en}`));
//   return stripBold(lines.join(" "));
// }

// export function buildFaqJsonLd(entries: FaqEntry[] = FAQS, locale: "en" | "nl" = "en") {
//   return {
//     "@context": "https://schema.org",
//     "@type": "FAQPage",
//     mainEntity: entries.map((e) => ({
//       "@type": "Question",
//       name: e.question[locale] ?? e.question.en,
//       acceptedAnswer: {
//         "@type": "Answer",
//         text: answerToPlainText(e.answer, locale),
//       },
//     })),
//   };
// }


// ==========================================================
// ==========================================================
import type { Translation } from "../i18n/config";

export type FaqAnswer = {
  paragraphs: Translation[];
  bullets?: Translation[];
};

export type FaqEntry = {
  question: Translation;
  answer: FaqAnswer;
};

export const FAQS: FaqEntry[] = [
  {
    question: {
      en: "What is Growth Rocket?",
      nl: "Wat is Growth Rocket?",
    },
    answer: {
      paragraphs: [
        {
          en: "Growth Rocket is a simple, managed website solution for small businesses.",
          nl: "Growth Rocket is een eenvoudige, beheerde website-oplossing voor kleine bedrijven.",
        },
        {
          en: "We build your website, host it, and maintain it — and help you capture enquiries and bookings, all managed in one place.",
          nl: "Wij maken je website, hosten deze en onderhouden alles — en helpen je om aanvragen en boekingen te ontvangen, allemaal beheerd op één plek.",
        },
      ],
    },
  },
  {
    question: {
      en: "Do I really need a website if I already have a Google Business profile?",
      nl: "Heb ik een website nodig als ik al een Google Bedrijfsprofiel heb?",
    },
    answer: {
      paragraphs: [
        {
          en: "A Google Business profile helps people find you. A website helps them understand your services and contact you with confidence.",
          nl: "Een Google Bedrijfsprofiel helpt mensen je te vinden. Een website helpt klanten je diensten te begrijpen en contact met je op te nemen met vertrouwen.",
        },
        {
          en: "Both work best together — one drives visibility, the other builds trust and helps convert enquiries.",
          nl: "Beide werken het beste samen — de één zorgt voor zichtbaarheid, de ander voor vertrouwen en aanvragen.",
        },
      ],
    },
  },
  {
    question: {
      en: "What do I get with Growth Rocket?",
      nl: "Wat krijg ik met Growth Rocket?",
    },
    answer: {
      paragraphs: [{ en: "You get:", nl: "Je krijgt:" }],
      bullets: [
        { en: "A professional website", nl: "Een professionele website" },
        { en: "Hosting and security", nl: "Hosting en beveiliging" },
        { en: "Enquiry and booking setup", nl: "Een systeem voor aanvragen en boekingen" },
        { en: "Ongoing updates and support", nl: "Doorlopende updates en ondersteuning" },
        { en: "A simple system (Growth Rocket Hub) to manage everything in one place", nl: "Eén overzichtelijke plek om alles te beheren" },
      ],
    },
  },
  {
    question: {
      en: "How long does it take to get my website live?",
      nl: "Hoe snel staat mijn website online?",
    },
    answer: {
      paragraphs: [
        {
          en: "Most websites are ready within a few days once we receive your details.",
          nl: "De meeste websites staan binnen enkele dagen online zodra we je gegevens hebben ontvangen.",
        },
        {
          en: "We handle everything, so you don’t need to manage the process yourself.",
          nl: "Wij regelen alles, dus je hoeft zelf niets technisch te doen.",
        },
      ],
    },
  },
  {
    question: {
      en: "Do I need to manage the website myself?",
      nl: "Moet ik mijn website zelf beheren?",
    },
    answer: {
      paragraphs: [
        { en: "No.", nl: "Nee." },
        {
          en: "We handle setup, updates, and maintenance for you. If you need changes, you can simply request them.",
          nl: "Wij verzorgen de installatie, updates en het onderhoud. Als je iets wilt aanpassen, kun je dat eenvoudig aan ons doorgeven.",
        },
      ],
    },
  },
  {
    question: {
      en: "Will this help me get more customers?",
      nl: "Helpt dit mij om meer klanten te krijgen?",
    },
    answer: {
      paragraphs: [
        {
          en: "Growth Rocket makes it easier for customers to find your business, understand your services, and contact you.",
          nl: "Growth Rocket maakt het makkelijker voor klanten om je bedrijf te vinden, je diensten te begrijpen en contact met je op te nemen.",
        },
        {
          en: "The actual results depend on your location, demand, and how your business operates.",
          nl: "Het resultaat hangt af van je locatie, vraag in de markt en hoe je bedrijf werkt.",
        },
      ],
    },
  },
  {
    question: {
      en: "How do enquiries and bookings work?",
      nl: "Hoe werken aanvragen en boekingen?",
    },
    answer: {
      paragraphs: [
        {
          en: "Your website includes simple ways for customers to contact you — such as forms, calls, or messaging.",
          nl: "Je website bevat eenvoudige manieren voor klanten om contact op te nemen — zoals formulieren, bellen of berichten sturen.",
        },
        {
          en: "All enquiries and bookings are organised in one place so you can manage them easily.",
          nl: "Alle aanvragen en boekingen worden overzichtelijk op één plek verzameld, zodat je ze makkelijk kunt beheren.",
        },
      ],
    },
  },
  {
    question: {
      en: "What is the Growth Rocket Hub?",
      nl: "Wat is de Growth Rocket Hub?",
    },
    answer: {
      paragraphs: [
        {
          en: "Growth Rocket Hub is your dashboard where you can view enquiries, manage your business details, and keep everything organised in one place.",
          nl: "De Growth Rocket Hub is je dashboard waar je alle aanvragen en boekingen kunt bekijken, je bedrijfsgegevens kunt beheren en alles overzichtelijk kunt bijhouden.",
        },
      ],
    },
  },
  {
    question: {
      en: "How much does it cost?",
      nl: "Wat kost Growth Rocket?",
    },
    answer: {
      paragraphs: [
        {
          en: "Growth Rocket is offered at a fixed yearly price.",
          nl: "Growth Rocket werkt met een vaste prijs per jaar.",
        },
        {
          en: "This includes your website, hosting, and ongoing support — with no hidden charges.",
          nl: "Dit is inclusief je website, hosting en ondersteuning — zonder verborgen kosten.",
        },
      ],
    },
  },
  {
    question: {
      en: "Will my price change after the first year?",
      nl: "Verandert de prijs na het eerste jaar?",
    },
    answer: {
      paragraphs: [
        { en: "No.", nl: "Nee." },
        {
          en: "As long as you continue with the same plan, your renewal price remains the same.",
          nl: "Zolang je hetzelfde pakket blijft gebruiken, blijft de prijs hetzelfde als in het eerste jaar.",
        },
      ],
    },
  },
  {
    question: {
      en: "Is there a long-term contract?",
      nl: "Is er een langlopend contract?",
    },
    answer: {
      paragraphs: [
        {
          en: "We offer yearly plans.",
          nl: "We werken met jaarabonnementen.",
        },
        {
          en: "If you’re looking for longer-term options, our team can guide you through multi-year plans.",
          nl: "Als je langere afspraken wilt maken, kan ons team je informeren over opties voor meerdere jaren.",
        },
      ],
    },
  },
  {
    question: {
      en: "Can I choose a design or template?",
      nl: "Kan ik een ontwerp of template kiezen?",
    },
    answer: {
      paragraphs: [
        { en: "Yes.", nl: "Ja." },
        {
          en: "We have a range of professional layouts for different industries.",
          nl: "We hebben verschillende professionele layouts voor diverse branches.",
        },
        {
          en: "Based on your business, we’ll suggest suitable options for you to choose from.",
          nl: "Op basis van je bedrijf adviseren we passende opties waar je uit kunt kiezen.",
        },
      ],
    },
  },
  {
    question: {
      en: "What if I don’t see a template for my industry?",
      nl: "Wat als er geen template is voor mijn branche?",
    },
    answer: {
      paragraphs: [
        {
          en: "That’s not a problem.",
          nl: "Dat is geen probleem.",
        },
        {
          en: "We can adapt existing layouts to fit your business.",
          nl: "We hebben ervaring met verschillende soorten bedrijven en kunnen bestaande layouts aanpassen aan jouw situatie.",
        },
      ],
    },
  },
  {
    question: {
      en: "Is there a refund policy?",
      nl: "Is er een terugbetalingsbeleid?",
    },
    answer: {
      paragraphs: [
        {
          en: "Since the service is set up on a yearly basis, there are no mid-term refunds.",
          nl: "Omdat de dienst op jaarbasis wordt aangeboden, zijn er geen tussentijdse terugbetalingen mogelijk.",
        },
        {
          en: "You can choose not to continue from the next year.",
          nl: "Je kunt er wel voor kiezen om het volgende jaar niet te verlengen.",
        },
      ],
    },
  },
  {
    question: {
      en: "How do I get started?",
      nl: "Hoe kan ik beginnen?",
    },
    answer: {
      paragraphs: [
        {
          en: "You can fill out a quick form or reach out on WhatsApp.",
          nl: "Je kunt een korte aanvraag indienen via het formulier of contact opnemen via WhatsApp.",
        },
        {
          en: "We’ll guide you step by step and can even show you a preview of your website.",
          nl: "We begeleiden je stap voor stap en kunnen ook een preview van je website laten zien.",
        },
      ],
    },
  },
];

function stripBold(text: string) {
  return text.replace(/\*\*(.+?)\*\*/g, "$1");
}

export function answerToPlainText(
  { paragraphs, bullets }: FaqAnswer,
  locale: "en" | "nl" = "en"
) {
  const lines = paragraphs.map((p) => p[locale] ?? p.en);
  if (bullets) lines.push(...bullets.map((b) => `- ${b[locale] ?? b.en}`));
  return stripBold(lines.join(" "));
}

export function buildFaqJsonLd(
  entries: FaqEntry[] = FAQS,
  locale: "en" | "nl" = "en"
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: entries.map((e) => ({
      "@type": "Question",
      name: e.question[locale] ?? e.question.en,
      acceptedAnswer: {
        "@type": "Answer",
        text: answerToPlainText(e.answer, locale),
      },
    })),
  };
}