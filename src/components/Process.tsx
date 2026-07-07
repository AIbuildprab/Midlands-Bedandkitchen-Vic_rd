const steps = [
  {
    num: "01 / survey",
    title: "Consult",
    text: "We visit your home, survey the space, and talk through what you need.",
  },
  {
    num: "02 / design",
    title: "Design",
    text: "A clear, made-to-measure design and quote before anything is built.",
  },
  {
    num: "03 / manufacture",
    title: "Manufacture",
    text: "Your furniture is manufactured to your exact measurements.",
  },
  {
    num: "04 / install",
    title: "Install",
    text: "Our joiners fit everything cleanly, on schedule, with no surprises.",
  },
];

export function Process() {
  return (
    <section>
      <div className="eyebrow">How it works</div>
      <h2>From first visit to finished fit</h2>
      <div className="steps">
        {steps.map((step) => (
          <div key={step.num} className="step">
            <div className="num">{step.num}</div>
            <h3>{step.title}</h3>
            <p>{step.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
