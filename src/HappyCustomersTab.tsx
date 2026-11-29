import { customerReviews } from "./SiteData";

export default function HappyCustomersTab() {
  return <section className="section reviews" id="happy-customers"><div className="section-head"><p className="overline">WORDS FROM OUR CUSTOMERS</p><h2>Happy Customers</h2></div><div className="reviews-track">{customerReviews.map(review => <article className="review-quote" key={review.author}><div className="review-stars" aria-label="5 out of 5 stars">★★★★★</div><p>{review.text}</p><strong>— {review.author}</strong></article>)}</div></section>;
}
