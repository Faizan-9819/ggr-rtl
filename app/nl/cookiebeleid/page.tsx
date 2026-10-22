import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "../../components/JsonLd";
import { buildPageSchema, socialMeta } from "../../lib/seo";
import { CONTACT_INFO, phoneHref } from "@/app/lib/contact";

import LegalDocument, { legalSectionId } from "../../components/legal/LegalDocument";
export const metadata: Metadata = {
  title: "Cookiebeleid — Growth Rocket",
  description:
    "Ontdek hoe Growth Rocket cookies en vergelijkbare trackingtechnologieën gebruikt op onze website.",
  ...socialMeta(
    "Cookiebeleid — Growth Rocket",
    "Ontdek hoe Growth Rocket cookies en vergelijkbare trackingtechnologieën gebruikt op onze website.",
    "/nl/cookiebeleid",
  ),
  alternates: {
    canonical: "https://legal.getgrowthrocket.com/nl/cookiebeleid",
    languages: {
      en: "https://legal.getgrowthrocket.com/cookie-policy",
      nl: "https://legal.getgrowthrocket.com/nl/cookiebeleid",
    },
  },
};

type SectionProps = { title: string; children: React.ReactNode };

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

function CookieType({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-2 rounded-[13px] border border-[#ded8e7] bg-[#f5f3ff] px-5 py-4">
      <p className="font-sans text-[15px] font-semibold text-[#5b2dce]">
        {title}
      </p>
      <div className="flex flex-col gap-2 font-sans text-[15px] leading-[1.7] text-[#625a70]">
        {children}
      </div>
    </div>
  );
}

export default function NlCookiePolicyPage() {
  return (
    // pt-22 clears the fixed Navbar, as HomeShell does, so the dark hero
    // card sits below the bar rather than under it.
    <main className="min-h-screen bg-white pt-22">
      <JsonLd
        data={buildPageSchema(
          "/nl/cookiebeleid",
          "Cookiebeleid - Growth Rocket",
          "Ontdek hoe Growth Rocket cookies en vergelijkbare trackingtechnologieën gebruikt op onze website.",
        )}
      />
      <section
        className="relative mx-3.5 overflow-hidden rounded-[13px] bg-[#0a0516] pt-[72px] pb-[56px] md:pt-[96px] md:pb-[80px]"
      >
        <div className="fix relative flex flex-col items-center gap-3 text-center">
          <h1 className="font-bricolage text-[clamp(40px,5vw,64px)] leading-[1.05] font-semibold tracking-[-0.045em] text-white">
            Cookiebeleid — Growth Rocket
          </h1>
        </div>
      </section>

      <LegalDocument tocHeading="Inhoudsopgave">
          <Section title="1. Inleiding">
            <p>
              Dit cookiebeleid legt uit hoe Growth Rocket (&quot;wij&quot;,
              &quot;ons&quot;, &quot;onze&quot;) cookies en vergelijkbare
              trackingtechnologieën gebruikt wanneer u onze website bezoekt.
            </p>
            <p>
              Door onze website te blijven gebruiken, gaat u akkoord met het
              gebruik van cookies zoals beschreven in dit beleid, tenzij u deze
              uitschakelt in uw browser of via onze cookie-instellingen.
            </p>
          </Section>

          <Section title="2. Wat Zijn Cookies">
            <p>
              Cookies zijn kleine tekstbestanden die op uw apparaat worden
              opgeslagen wanneer u een website bezoekt. Ze helpen websites
              correct te functioneren en verbeteren de gebruikerservaring.
            </p>
            <p>Cookies kunnen zijn:</p>
            <Ul
              items={[
                "Sessiecookies (worden verwijderd wanneer u uw browser sluit)",
                "Permanente cookies (worden voor een bepaalde periode opgeslagen)",
              ]}
            />
          </Section>

          <Section title="3. Waarom Wij Cookies Gebruiken">
            <p>Wij gebruiken cookies om:</p>
            <Ul
              items={[
                "Ervoor te zorgen dat de website correct functioneert",
                "De websiteprestaties en gebruikerservaring te verbeteren",
                "Te begrijpen hoe bezoekers onze website gebruiken",
                "Verkeer en gebruikspatronen te meten",
                "Marketing en advertenties te ondersteunen (indien ingeschakeld)",
              ]}
            />
          </Section>

          <Section title="4. Soorten Cookies Die Wij Gebruiken">
            <div className="flex flex-col gap-3">
              <CookieType title="Strikt Noodzakelijke Cookies">
                <p>
                  Deze cookies zijn essentieel voor de werking van de website.
                  Ze maken mogelijk:
                </p>
                <Ul
                  items={[
                    "Paginanavigatie",
                    "Veilige toegang tot formulieren en functies",
                    "Basiswebsitefunctionaliteit",
                  ]}
                />
                <p className="font-medium text-[#0a0516]">
                  U kunt deze cookies niet uitschakelen.
                </p>
              </CookieType>

              <CookieType title="Prestatie- en Analysecookies">
                <p>
                  Deze cookies helpen ons te begrijpen hoe bezoekers onze
                  website gebruiken. Wij kunnen gebruik maken van tools zoals:
                </p>
                <Ul
                  items={["Google Analytics (of vergelijkbare analysetools)"]}
                />
                <p>Ze helpen ons bij te houden:</p>
                <Ul
                  items={[
                    "Bezochte pagina's",
                    "Tijd besteed op de site",
                    "Gebruikersinteracties",
                  ]}
                />
                <p>
                  Alle gegevens worden waar mogelijk in geaggregeerde en
                  geanonimiseerde vorm gebruikt.
                </p>
              </CookieType>

              <CookieType title="Functionele Cookies">
                <p>Deze cookies bieden verbeterde functionaliteit, zoals:</p>
                <Ul
                  items={[
                    "Gebruikersvoorkeuren onthouden",
                    "Formulierinteracties verbeteren",
                  ]}
                />
              </CookieType>

              <CookieType title="Marketing- en Trackingcookies (Optioneel)">
                <p>Deze cookies kunnen worden gebruikt voor:</p>
                <Ul
                  items={[
                    "Retargeting advertenties",
                    "Campagneprestaties meten",
                    "Gebruikersgedrag op platforms begrijpen",
                  ]}
                />
                <p>Voorbeelden zijn:</p>
                <Ul
                  items={[
                    "Meta Pixel (Facebook/Instagram advertenties)",
                    "Google Ads tracking",
                  ]}
                />
                <p className="font-medium text-[#0a0516]">
                  Deze worden alleen geactiveerd met toestemming van de
                  gebruiker.
                </p>
              </CookieType>
            </div>
          </Section>

          <Section title="5. Cookies van Derden">
            <p>
              Sommige cookies kunnen worden geplaatst door externe diensten die
              wij gebruiken, waaronder:
            </p>
            <Ul
              items={[
                "Hostingproviders",
                "Analysetools",
                "Advertentieplatforms",
                "Ingesloten content (bijv. video's of externe widgets)",
              ]}
            />
            <p>
              Wij beheren deze cookies niet rechtstreeks. Raadpleeg hun
              respectievelijke privacybeleid.
            </p>
          </Section>

          <Section title="6. Cookietoestemming">
            <p>
              Wanneer u onze website voor het eerst bezoekt, ziet u een
              cookiebanner waarmee u:
            </p>
            <Ul
              items={[
                "Alle cookies kunt accepteren",
                "Niet-essentiële cookies kunt weigeren",
                "Voorkeuren kunt beheren",
              ]}
            />
            <p>U kunt uw voorkeuren op elk moment wijzigen.</p>
          </Section>

          <Section title="7. Cookies Beheren of Uitschakelen">
            <p>U kunt cookies beheren via uw browserinstellingen:</p>
            <Ul
              items={[
                "Alle cookies blokkeren",
                "Bestaande cookies verwijderen",
                "Meldingen ontvangen voordat cookies worden opgeslagen",
              ]}
            />
            <p>
              Let op: het uitschakelen van cookies kan de websitewerking
              beïnvloeden.
            </p>
          </Section>

          <Section title="8. Gegevensbescherming (AVG / GDPR)">
            <p>
              Persoonsgegevens verzameld via cookies worden verwerkt in
              overeenstemming met ons{" "}
              <Link
                href="/nl/privacybeleid"
                className="font-medium text-[#5b2dce] underline underline-offset-[4px] transition-colors hover:text-[#0a0516]"
              >
                Privacybeleid
              </Link>
              . Wij zorgen voor:
            </p>
            <Ul
              items={[
                "Minimale gegevensverzameling",
                "Veilige verwerking",
                "Naleving van EU AVG / GDPR-regelgeving",
              ]}
            />
          </Section>

          <Section title="9. Updates van Dit Beleid">
            <p>
              Wij kunnen dit cookiebeleid van tijd tot tijd bijwerken vanwege:
            </p>
            <Ul
              items={[
                "Technologische veranderingen",
                "Wettelijke vereisten",
                "Updates van onze diensten",
              ]}
            />
            <p>De meest recente versie is altijd beschikbaar op deze pagina.</p>
          </Section>

          <Section title="10. Contact">
            <p>
              Heeft u vragen over dit cookiebeleid? Neem dan contact met ons op:
            </p>
            <ul className="list-none flex flex-col gap-1.5 pl-0">
              <li className="font-semibold text-[#0a0516]">
                Growth Rocket / Parashift Technologies B.V.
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
