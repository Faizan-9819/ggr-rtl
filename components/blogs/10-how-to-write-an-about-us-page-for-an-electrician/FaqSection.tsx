const FAQS = [
  {
    q: "How long should an electrician's About Us page be?",
    a: "Aim for 400–700 words of body copy, plus team photos and a certifications block. Long enough to cover the six trust signals, short enough that nothing gets skipped.",
  },
  {
    q: "Should I include my prices on the About page?",
    a: "Not full pricing, but a sentence on how you handle pricing helps. Something like “We give a fixed quote before any work starts” addresses the most common customer concern without committing you to numbers.",
  },
  {
    q: "Do I need a professional photographer?",
    a: "For team and founder photos, yes — or at least someone with a decent camera and natural light. Phone photos work if they are well-lit and clearly show the person's face. Avoid stock photos entirely.",
  },
  {
    q: "What if I work alone?",
    a: "A solo electrician's About page is often stronger than a team page, because the customer knows exactly who is showing up. Lead with your name, photo, years of experience, and the type of work you focus on.",
  },
  {
    q: "Should I list customer reviews on the About page?",
    a: "A small number (two or three) can work well at the bottom of the page. Full review sections belong on a separate page or homepage so the About page stays focused on you and your team.",
  },
  {
    q: "How often should I update the About page?",
    a: "Review it once a year. Update team photos when staff changes, add new certifications when you earn them, and refresh the founder note if your focus has shifted.",
  },
];

export default function FaqSection() {
  return (
    <section id="faq" className="mt-26 scroll-mt-24">
      <h2 className="max-w-180 text-balance font-poppins text-[26px] font-bold leading-[1.25] tracking-[-0.15px] text-[var(--color-violet-42)] sm:text-[30px]">
        Frequently asked questions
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
