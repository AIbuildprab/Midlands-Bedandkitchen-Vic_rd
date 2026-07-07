import Image from "next/image";
import { GOOGLE_REVIEW_COUNT, MAP_URL } from "@/lib/site-contact";

const reviews = [
  {
    quote:
      "Great design service and advice was given. We went to many places and this was where we chose to buy our dream kitchen. The end finish and quality of kitchen was great — would definitely recommend this honest company.",
    author: "— Shivam P., Google review",
    image: "/images/gmaps/kitchen-grey-gloss-finished.jpg",
    imageAlt: "Finished grey gloss kitchen installation",
  },
  {
    quote:
      "Awesome kitchen design and fitted on time and best price. Very happy — thank you everyone at Midlands Bedrooms and Kitchens.",
    author: "— Shiva K., Google review",
    image: "/images/gmaps/kitchen-grey-gloss-install.jpg",
    imageAlt: "Kitchen installation in progress",
  },
  {
    quote:
      "Great service and fitting, got exactly what I wanted. Was never rushed, we went through all the options and it was very competitive on price compared to other companies.",
    author: "— John P., Google review",
    image: "/images/gmaps/kitchen-openplan-island-quartz.jpg",
    imageAlt: "Open-plan kitchen with quartz island",
  },
  {
    quote: "Great options and colour choice, fast service.",
    author: "— Mezzy G., Google review",
    image: "/images/gmaps/kitchen-white-gloss-skylight.jpg",
    imageAlt: "White gloss kitchen with skylight",
  },
];

function GoogleWord() {
  return (
    <span className="google-word" aria-hidden="true">
      <span className="g-blue">G</span>
      <span className="g-red">o</span>
      <span className="g-yellow">o</span>
      <span className="g-blue">g</span>
      <span className="g-green">l</span>
      <span className="g-red">e</span>
    </span>
  );
}

export function Reviews() {
  return (
    <section className="compact">
      <div className="eyebrow">Reviews</div>
      <h2>What our clients say</h2>
      <div className="reviews">
        {reviews.map((review) => (
          <div key={review.author} className="review">
            <div className="review-image">
              <Image
                src={review.image}
                alt={review.imageAlt}
                fill
                sizes="(max-width: 760px) 100vw, 50vw"
                style={{ objectFit: "cover" }}
              />
            </div>
            <div className="review-body">
              <div className="stars">★★★★★</div>
              <em>&ldquo;{review.quote}&rdquo;</em>
              <span>{review.author}</span>
            </div>
          </div>
        ))}
      </div>
      <div className="review-google-cta">
        <a
          className="review-google-link"
          href={MAP_URL}
          target="_blank"
          rel="noopener noreferrer"
        >
          Read all {GOOGLE_REVIEW_COUNT} reviews on <GoogleWord />
          <span className="review-google-chevron" aria-hidden="true">
            ›
          </span>
        </a>
      </div>
    </section>
  );
}
