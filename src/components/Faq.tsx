const faqs = [
  {
    question: "How long does a typical project take?",
    answer:
      "Most fitted bedroom installations take 2–3 days. Fitted kitchens usually run 2–4 weeks from sign-off to final fit. We'll confirm a firm timeline after the free design visit.",
  },
  {
    question: "Do you offer a free quote?",
    answer:
      "Yes. We visit your home, survey the space, and talk through what you need — no cost, no obligation.",
  },
  {
    question: "Which areas do you cover?",
    answer:
      "We're based in West Bromwich and cover Birmingham, Dudley, Walsall, Wolverhampton, Solihull, and the wider West Midlands. Get in touch and we'll confirm if we can reach you.",
  },
  {
    question: "Is there a guarantee on the work?",
    answer:
      "Yes — our workmanship is guaranteed. Ask during your free design visit and we'll confirm the written guarantee terms for your project.",
  },
  {
    question: "Can I see examples before committing?",
    answer:
      "Yes — browse our gallery above or message us on WhatsApp. We're happy to talk through similar fitted kitchen and bedroom projects we've completed nearby.",
  },
];

export function Faq() {
  return (
    <section className="compact">
      <div className="eyebrow">Questions</div>
      <h2>Common questions</h2>
      <div className="faq-accordion">
        {faqs.map((faq) => (
          <details key={faq.question}>
            <summary>{faq.question}</summary>
            <p>{faq.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
