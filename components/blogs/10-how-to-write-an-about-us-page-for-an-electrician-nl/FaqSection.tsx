import InlineLink from "./InlineLink";

const FAQS = [
  {
    q: "Hoe lang hoort de over-ons-pagina van een elektricien te zijn?",
    a: (
      <>
        Mik op 400 tot 700 woorden lopende tekst, plus teamfoto&rsquo;s en een certificeringenblok. Lang genoeg om
        de zes <InlineLink href="/blog/vertrouwenssignalen-elektricienwebsite/">vertrouwenssignalen</InlineLink> te
        dekken, kort genoeg dat niets wordt overgeslagen.
      </>
    ),
  },
  {
    q: "Moet ik prijzen op de over-ons-pagina zetten?",
    a: "Geen volledige prijzen, maar één zin over hoe je met prijzen omgaat helpt wel. Iets als “je krijgt een vaste offerte vóór we beginnen” beantwoordt de meest voorkomende klantzorg zonder je aan bedragen vast te leggen.",
  },
  {
    q: "Heb ik een professionele fotograaf nodig?",
    a: "Voor team- en oprichtersfoto's is dat het mooist — of in elk geval iemand met een goede camera en daglicht. Telefoonfoto's werken prima als ze goed belicht zijn en het gezicht duidelijk tonen. Stockfoto's laat je helemaal achterwege.",
  },
  {
    q: "Wat als ik alleen werk?",
    a: "De over-ons-pagina van een zzp'er is vaak juist stérker dan een teampagina, omdat de klant precies weet wie er voor de deur staat. Open met je naam, je foto, je ervaringsjaren en het soort werk waar je je op richt.",
  },
  {
    q: "Moet ik klantreviews op de over-ons-pagina zetten?",
    a: "Een klein aantal (twee of drie) werkt goed onderaan de pagina. Volledige reviewsecties horen op een aparte pagina of de homepage, zodat de over-ons-pagina over jou en je team blijft gaan.",
  },
  {
    q: "Hoe vaak moet ik de over-ons-pagina bijwerken?",
    a: "Loop hem één keer per jaar na. Vernieuw teamfoto's bij personeelswisselingen, voeg nieuwe certificeringen toe zodra je ze haalt, en fris de oprichtersnoot op als je focus is verschoven.",
  },
];

export default function FaqSection() {
  return (
    <section id="faq" className="mt-26 scroll-mt-24">
      <h2 className="max-w-180 text-balance font-poppins text-[26px] font-bold leading-[1.25] tracking-[-0.15px] text-[var(--color-violet-42)] sm:text-[30px]">
        Veelgestelde vragen
      </h2>
      <div className="mt-6 max-w-180 border-t border-[#EEF0F4]">
        {FAQS.map((item) => (
          <details key={item.q} className="group border-b border-[#EEF0F4]">
            <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 py-5 font-sans text-[17px] font-semibold text-[#1F2937]">
              <span>{item.q}</span>
              <span
                aria-hidden="true"
                className="flex-none text-[22px] leading-none text-[#6F4CF5] transition-transform duration-150 group-open:rotate-45"
              >
                +
              </span>
            </summary>
            <p className="m-0 pb-5.5 font-sans text-base leading-[26px] text-[#6B7280]">{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
