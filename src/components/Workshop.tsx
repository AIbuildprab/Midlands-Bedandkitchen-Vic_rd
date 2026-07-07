import Image from "next/image";

const workshopPhotos = [
  {
    image: "/images/gmaps/workshop-storefront.jpg",
    label: "Our West Bromwich workshop",
  },
  {
    image: "/images/gmaps/kitchen-grey-gloss-install.jpg",
    label: "Kitchen installation in progress",
  },
  {
    image: "/images/gmaps/wardrobe-white-led-interior.jpg",
    label: "Fitted wardrobe interior, LED lighting",
  },
];

export function Workshop() {
  return (
    <section className="workshop-section">
      <div className="workshop-inner">
        <div className="eyebrow">Made to measure</div>
        <h2>Manufactured in-house, not bought in flatpack</h2>
        <p>
          We manufacture the kitchen and bedroom furniture we fit. That means
          tighter tolerances, better finishes, and furniture that&apos;s
          actually made for your room — not a standard size squeezed into it.
        </p>
        <div className="workshop-grid">
          {workshopPhotos.map((photo) => (
            <div key={photo.label} className="photo">
              <Image
                src={photo.image}
                alt={photo.label}
                fill
                sizes="(max-width: 760px) 100vw, 33vw"
                style={{ objectFit: "cover" }}
              />
              <span className="photo-label">{photo.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
