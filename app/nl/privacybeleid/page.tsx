import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "../../components/JsonLd";
import { buildPageSchema, socialMeta } from "../../lib/seo";
import { CONTACT_INFO, phoneHref } from "@/app/lib/contact";

import LegalDocument, { legalSectionId } from "../../components/legal/LegalDocument";
export const metadata: Metadata = {
  title: "Privacybeleid — Growth Rocket",
  description:
    "Lees het privacybeleid van Growth Rocket om te begrijpen hoe wij uw persoonsgegevens verzamelen, gebruiken en beschermen.",
  ...socialMeta(
    "Privacybeleid — Growth Rocket",
    "Lees het privacybeleid van Growth Rocket om te begrijpen hoe wij uw persoonsgegevens verzamelen, gebruiken en beschermen.",
    "/nl/privacybeleid",
  ),
  alternates: {
    canonical: "https://legal.getgrowthrocket.com/nl/privacybeleid",
    languages: {
      en: "https://legal.getgrowthrocket.com/privacy-policy",
      nl: "https://legal.getgrowthrocket.com/nl/privacybeleid",
    },
  },
};

const KVK_NUMBER = "KvK-nummer - 42002389";
const VAT_NUMBER = "BTW-nummer - NL869232186B01";

type SectionProps = {
  title: string;
  children: React.ReactNode;
};

function Section({ title, children }: SectionProps) {
  return (
    <section className="flex flex-col gap-4">
      <h2 id={legalSectionId(title)} className="pt-2 font-bricolage text-[26px] leading-[1.2] font-semibold tracking-[-0.03em] text-[#0a0516]">
        {title}
      </h2>
      <div className="flex flex-col gap-3 font-sans text-[16px] leading-[1.7] text-[#625a70]">
        {children}
      </div>
    </section>
  );
}

function Ul({ items }: { items: string[] }) {
  return (
    <ul className="flex list-disc flex-col gap-1.5 pl-5 marker:text-[#5b2dce]">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

export default function NlPrivacyPolicyPage() {
  return (
    // pt-22 clears the fixed Navbar, as HomeShell does, so the dark hero
    // card sits below the bar rather than under it.
    <main className="min-h-screen bg-white pt-22">
      <JsonLd
        data={buildPageSchema(
          "/nl/privacybeleid",
          "Privacybeleid - Growth Rocket",
          "Lees het privacybeleid van Growth Rocket om te begrijpen hoe wij uw persoonsgegevens verzamelen, gebruiken en beschermen.",
        )}
      />
      <section
        className="relative mx-3.5 overflow-hidden rounded-[13px] bg-[#0a0516] pt-[72px] pb-[56px] md:pt-[96px] md:pb-[80px]"
      >
        <div className="fix relative flex flex-col items-center gap-3 text-center">
          <h1 className="font-bricolage text-[clamp(40px,5vw,64px)] leading-[1.05] font-semibold tracking-[-0.045em] text-white">
            Privacybeleid — Growth Rocket
          </h1>
        </div>
      </section>

      <LegalDocument tocHeading="Inhoudsopgave">
          <Section title="1. Inleiding">
            <p>
              Growth Rocket (&quot;wij&quot;, &quot;ons&quot;, &quot;onze&quot;)
              biedt beheerde website- en aanvraag-/boekingsoplossingen voor
              kleine bedrijven.
            </p>
            <p>Dit privacybeleid legt uit:</p>
            <Ul
              items={[
                "Welke persoonsgegevens wij verzamelen",
                "Hoe wij deze gebruiken",
                "Hoe wij deze opslaan en beschermen",
                "Uw rechten onder de toepasselijke gegevensbeschermingswetgeving (inclusief AVG/GDPR)",
              ]}
            />
            <p>
              Door gebruik te maken van onze website of diensten, gaat u akkoord
              met dit beleid.
            </p>
          </Section>

          <Section title="2. Wie Wij Zijn">
            <p>Growth Rocket wordt beheerd door:</p>
            <ul className="list-none flex flex-col gap-1.5 pl-0">
              <li className="font-semibold text-[#0a0516]">
                Parashift Technologies B.V.
              </li>
              <li>World Trade Center</li>
              <li>Prinses Margrietplantsoen 33</li>
              <li>2595 AM &apos;s-Gravenhage, Nederland</li>
              <li>{KVK_NUMBER}</li>
              <li>{VAT_NUMBER}</li>
              {CONTACT_INFO.emails.map((email) => (
                <li key={email} className="flex gap-2">
                  <span className="font-semibold text-[#0a0516]">
                    E-mail:
                  </span>
                  <a
                    href={`mailto:${email}`}
                    className="font-medium text-[#5b2dce] underline underline-offset-[4px] transition-colors hover:text-[#0a0516]"
                  >
                    {email}
                  </a>
                </li>
              ))}
              <li className="flex gap-2">
                <span className="font-semibold text-[#0a0516]">
                  Telefoon:
                </span>
                <a
                  href={phoneHref(CONTACT_INFO.phone)}
                  className="font-medium text-[#5b2dce] underline underline-offset-[4px] transition-colors hover:text-[#0a0516]"
                >
                  {CONTACT_INFO.phone}
                </a>
              </li>
            </ul>
          </Section>

          <Section title="3. Welke Gegevens Wij Verzamelen">
            <p>
              Wij verzamelen alleen de gegevens die noodzakelijk zijn voor het
              leveren van onze diensten.
            </p>
            <p className="font-semibold text-[#0a0516]">
              🔹 Informatie die u rechtstreeks verstrekt:
            </p>
            <Ul
              items={[
                "Naam",
                "Telefoonnummer",
                "E-mailadres",
                "Bedrijfsnaam",
                "Branche / type werkzaamheden",
                "Berichten of aanvraaggegevens",
              ]}
            />
            <p className="font-semibold text-[#0a0516]">
              🔹 Automatisch verzamelde informatie:
            </p>
            <Ul
              items={[
                "IP-adres",
                "Browsertype en apparaat",
                "Bezochte pagina's en interactiegegevens",
              ]}
            />
          </Section>

          <Section title="4. Hoe Wij Uw Gegevens Gebruiken">
            <p>Wij gebruiken uw gegevens om:</p>
            <Ul
              items={[
                "Te reageren op aanvragen en contactverzoeken",
                "Growth Rocket-diensten te leveren en te beheren",
                "Uw website op te zetten en te onderhouden",
                "Aanvragen en boekingen via de Hub te beheren",
                "Ondersteuning en updates te bieden",
                "Onze website en diensten te verbeteren",
              ]}
            />
            <p>Wij verkopen uw persoonsgegevens niet.</p>
          </Section>

          <Section title="5. Rechtsgrond voor Verwerking (AVG)">
            <p>Wij verwerken uw gegevens op basis van:</p>
            <ul className="flex list-disc flex-col gap-1.5 pl-5 marker:text-[#5b2dce]">
              <li>
                <span className="font-semibold text-[#0a0516]">
                  Toestemming
                </span>{" "}
                — wanneer u formulieren invult of contact met ons opneemt
              </li>
              <li>
                <span className="font-semibold text-[#0a0516]">
                  Overeenkomst
                </span>{" "}
                — om de door u gevraagde diensten te leveren
              </li>
              <li>
                <span className="font-semibold text-[#0a0516]">
                  Gerechtvaardigd belang
                </span>{" "}
                — om onze diensten te verbeteren en te exploiteren
              </li>
            </ul>
          </Section>

          <Section title="6. Hoe Wij Gegevens Opslaan en Beschermen">
            <p>
              Wij nemen passende technische en organisatorische maatregelen om
              uw gegevens te beschermen.
            </p>
            <Ul
              items={[
                "Gegevens worden veilig opgeslagen op servers in de Europese Unie (waar van toepassing)",
                "Toegang is beperkt tot bevoegd personeel",
                "Gegevens worden beschermd met gangbare beveiligingsmaatregelen",
              ]}
            />
          </Section>

          <Section title="7. Delen van Gegevens">
            <p>
              Wij delen gegevens alleen wanneer dat noodzakelijk is voor het
              leveren van onze diensten.
            </p>
            <p>Dit kan omvatten:</p>
            <Ul
              items={[
                "Hostingproviders",
                "Analysetools",
                "Ondersteunings- en communicatietools",
              ]}
            />
            <p>
              Alle externe aanbieders worden geselecteerd om te voldoen aan de
              AVG/GDPR-nalevingsnormen.
            </p>
          </Section>

          <Section title="8. Cookies en Tracking">
            <p>Wij kunnen cookies gebruiken om:</p>
            <Ul
              items={[
                "Te begrijpen hoe onze website wordt gebruikt",
                "Prestaties en gebruikerservaring te verbeteren",
              ]}
            />
            <p>
              Raadpleeg voor meer informatie ons{" "}
              <Link
                href="/nl/cookiebeleid"
                className="font-medium text-[#5b2dce] underline underline-offset-[4px] transition-colors hover:text-[#0a0516]"
              >
                Cookiebeleid
              </Link>
              .
            </p>
          </Section>

          <Section title="9. Bewaartermijn">
            <p>Wij bewaren persoonsgegevens alleen zo lang als noodzakelijk:</p>
            <Ul
              items={[
                "Voor aanvragen: totdat het verzoek is afgehandeld",
                "Voor klanten: gedurende de looptijd van de dienst en een redelijke periode daarna",
                "Voor wettelijke of administratieve doeleinden, indien vereist",
              ]}
            />
          </Section>

          <Section title="10. Uw Rechten (AVG / GDPR)">
            <p>U heeft het recht om:</p>
            <Ul
              items={[
                "Uw persoonsgegevens in te zien",
                "Onjuiste gegevens te corrigeren",
                "Verwijdering van uw gegevens te verzoeken",
                "Verwerking te beperken of bezwaar te maken",
                "Gegevensoverdraagbaarheid te verzoeken",
              ]}
            />
            <p>Neem contact met ons op om uw rechten uit te oefenen:</p>
            <ul className="list-none flex flex-col gap-1.5 pl-0">
              {CONTACT_INFO.emails.map((email) => (
                <li key={email}>
                  <a
                    href={`mailto:${email}`}
                    className="font-medium text-[#5b2dce] underline underline-offset-[4px] transition-colors hover:text-[#0a0516]"
                  >
                    {email}
                  </a>
                </li>
              ))}
            </ul>
          </Section>

          <Section title="11. Links naar Derden">
            <p>
              Onze website kan links bevatten naar externe websites. Wij zijn
              niet verantwoordelijk voor het privacybeleid van die websites.
            </p>
          </Section>

          <Section title="12. Wijzigingen in Dit Beleid">
            <p>
              Wij kunnen dit privacybeleid van tijd tot tijd bijwerken.
              Eventuele updates worden op deze pagina gepubliceerd.
            </p>
          </Section>

          <Section title="13. Contact">
            <p>
              Heeft u vragen over dit privacybeleid of uw gegevens? Neem dan
              contact met ons op:
            </p>
            <ul className="list-none flex flex-col gap-1.5 pl-0">
              <li className="flex gap-2">
                <span className="min-w-[80px] font-semibold text-[#0a0516]">
                  Bedrijf:
                </span>
                <span>Parashift Technologies B.V.</span>
              </li>
              {CONTACT_INFO.emails.map((email) => (
                <li key={email} className="flex gap-2">
                  <span className="min-w-[80px] font-semibold text-[#0a0516]">
                    E-mail:
                  </span>
                  <a
                    href={`mailto:${email}`}
                    className="font-medium text-[#5b2dce] underline underline-offset-[4px] transition-colors hover:text-[#0a0516]"
                  >
                    {email}
                  </a>
                </li>
              ))}
              <li className="flex gap-2">
                <span className="min-w-[80px] font-semibold text-[#0a0516]">
                  Telefoon:
                </span>
                <a
                  href={phoneHref(CONTACT_INFO.phone)}
                  className="font-medium text-[#5b2dce] underline underline-offset-[4px] transition-colors hover:text-[#0a0516]"
                >
                  {CONTACT_INFO.phone}
                </a>
              </li>
            </ul>
          </Section>
      </LegalDocument>
    </main>
  );
}
