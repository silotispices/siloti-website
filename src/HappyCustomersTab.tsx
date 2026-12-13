import { customerReviews } from "./SiteData";

export default function HappyCustomersTab() {
  const cards = (duplicate = false) => customerReviews.map(review => <article className="review-quote" key={`${duplicate ? "copy-" : ""}${review.author}`}>
    <div className="review-stars" aria-label="5 out of 5 stars">★★★★★</div>
    <p>{review.text}</p>
    <strong>— {review.author}</strong>
  </article>);

  return <section className="section reviews" id="happy-customers">
    <div className="section-head"><p className="overline">WORDS FROM OUR CUSTOMERS</p><h2>Happy Customers</h2></div>
    <div className="reviews-viewport">
      <div className="reviews-track">
        <div className="review-group">{cards()}</div>
        <div className="review-group" aria-hidden="true">{cards(true)}</div>
      </div>
    </div>
  </section>;
}
