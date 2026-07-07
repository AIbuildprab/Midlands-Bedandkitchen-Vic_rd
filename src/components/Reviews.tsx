const GOOGLE_REVIEWS_URL = "https://maps.app.goo.gl/1scTpk1e9vDS8do59";

const reviews = [
  {
    quote:
      "Great design service and advice was given. We went to many places and this was where we chose to buy our dream kitchen. The end finish and quality of kitchen was great — would definitely recommend this honest company.",
    author: "— Shivam P., Google review",
  },
  {
    quote:
      "Awesome kitchen design and fitted on time and best price. Very happy — thank you everyone at Midlands Bedrooms and Kitchens.",
    author: "— Shiva K., Google review",
  },
  {
    quote:
      "Great service and fitting, got exactly what I wanted. Was never rushed, we went through all the options and it was very competitive on price compared to other companies.",
    author: "— John P., Google review",
  },
  {
    quote: "Great options and colour choice, fast service.",
    author: "— Mezzy G., Google review",
  },
];

export function Reviews() {
  return (
    <section className="compact">
      <div className="eyebrow">Reviews</div>
      <h2>What our clients say</h2>
      <div className="reviews">
        {reviews.map((review) => (
          <div key={review.author} className="review">
            <div className="stars">★★★★★</div>
            <em>&ldquo;{review.quote}&rdquo;</em>
            <span>{review.author}</span>
          </div>
        ))}
      </div>
      <a
        className="review-google-link"
        href={GOOGLE_REVIEWS_URL}
        target="_blank"
        rel="noopener noreferrer"
      >
        Read our reviews on Google →
      </a>
    </section>
  );
}
