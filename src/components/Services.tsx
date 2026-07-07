import Image from "next/image";

const services = [
  {
    tag: "01",
    title: "Fitted kitchens",
    text: "Bespoke kitchen furniture designed, manufactured, and installed — cabinetry, worktops, and integrated appliances, all made to measure.",
    image: "/images/gmaps/kitchen-navy-shaker-herringbone.jpg",
  },
  {
    tag: "02",
    title: "Fitted bedrooms & wardrobes",
    text: "Made-to-measure wardrobes, sliding doors, and full bedroom suites, built to use every inch of your room.",
    image: "/images/gmaps/wardrobes-navy-loft.jpg",
  },
  {
    tag: "03",
    title: "Joinery & custom storage",
    text: "Professional joinery installation — walk-in wardrobes, media walls, under-stair storage, and custom interior solutions.",
    image: "/images/gmaps/walk-in-wardrobe-led-glass.jpg",
  },
];

export function Services() {
  return (
    <section>
      <div className="eyebrow">What we do</div>
      <h2>Kitchens, bedrooms, and joinery — designed, made, and fitted</h2>
      <div className="grid3">
        {services.map((service) => (
          <div key={service.tag} className="card">
            <div className="card-img">
              <Image
                src={service.image}
                alt={service.title}
                fill
                sizes="(max-width: 760px) 100vw, 33vw"
                style={{ objectFit: "cover" }}
              />
            </div>
            <span className="tag">{service.tag}</span>
            <h3>{service.title}</h3>
            <p>{service.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
