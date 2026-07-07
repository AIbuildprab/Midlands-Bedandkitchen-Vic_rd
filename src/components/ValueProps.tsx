const valueProps = [
  {
    icon: "01",
    title: "Made to measure",
    text: "Every kitchen and bedroom is manufactured to your exact measurements — never off-the-shelf.",
  },
  {
    icon: "02",
    title: "Free design visit",
    text: "We come to you, survey the space properly, and quote with no obligation.",
  },
  {
    icon: "03",
    title: "Professional installation",
    text: "Qualified joiners handle the full fit — cabinetry, worktops, and finishing details.",
  },
  {
    icon: "04",
    title: "Local expertise",
    text: "Based in West Bromwich, serving Birmingham and the wider West Midlands.",
  },
];

export function ValueProps() {
  return (
    <div className="value-props">
      {valueProps.map((prop) => (
        <div key={prop.icon} className="value-prop">
          <div className="vp-icon">{prop.icon}</div>
          <h3>{prop.title}</h3>
          <p>{prop.text}</p>
        </div>
      ))}
    </div>
  );
}
