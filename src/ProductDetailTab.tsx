import { useState, type FormEvent } from "react";
import { ASSET, products, type SpiceProduct } from "./SiteData";

export type CartLine = { id: string; name: string; hindi: string; size: string; price: number; image: string; quantity: number };
type Props = { productId: string; onBack: () => void; onAddToCart: (line: CartLine) => void; cartCount: number };

const approvedReviews: Record<string, { text: string; author: string }[]> = {
  turmeric: [
    { text: "I recently tried Siloti spices and really liked the quality. They are fresh, have a nice aroma and add good flavour to everyday cooking. Definitely worth trying!", author: "Sumitra Devi" },
    { text: "Quality is very good. As soon as I opened the packet, the aroma of turmeric I felt was wonderful.", author: "Rahul Garg" },
    { text: "Loved the natural colour and fresh aroma. Feels like good quality homemade haldi.", author: "Pooja" },
  ],
};

export default function ProductDetailTab({ productId, onBack, onAddToCart, cartCount }: Props) {
  const product: SpiceProduct | undefined = products.find(item => item.id === productId);
  const [sizeIndex, setSizeIndex] = useState(0);
  const [imageIndex, setImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [rating, setRating] = useState(0);
  const [reviewStatus, setReviewStatus] = useState("");
  const [reviewSending, setReviewSending] = useState(false);
  if (!product) return <main className="section"><p>That spice could not be found.</p><button className="button" onClick={onBack}>Back to all spices</button></main>;
  const size = product.sizes[Math.min(sizeIndex, product.sizes.length - 1)];
  const currentImage = size.images[Math.min(imageIndex, size.images.length - 1)];
  const reviewList = approvedReviews[product.id] ?? [];
  const add = () => { onAddToCart({ id: product.id, name: product.name, hindi: product.hindi, size: size.label, price: size.mrp, image: `${ASSET}${currentImage}`, quantity }); window.location.hash = "cart"; };
  const selectSize = (index: number) => { setSizeIndex(index); setImageIndex(0); };
  const submitReview = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (reviewSending) return;
    if (rating < 1) { setReviewStatus("Please choose a star rating."); return; }
    const form = event.currentTarget;
    const fields = new URLSearchParams();
    new FormData(form).forEach((value, key) => fields.append(key, String(value)));
    fields.set("form-name", "siloti-product-reviews");
    fields.set("product", product.id);
    fields.set("rating", String(rating));
    setReviewSending(true);
    setReviewStatus("Submitting your review…");
    try {
      const response = await fetch("/", { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: fields.toString() });
      if (!response.ok) throw new Error("Submission failed");
      setReviewStatus("Thank you! Your rating and review have been submitted.");
      form.reset();
      setRating(0);
    } catch {
      setReviewStatus("Review could not be submitted. Please try again.");
    } finally {
      setReviewSending(false);
    }
  };

  return <main className="section product-detail-page"><a className="detail-back" href="#spices" onClick={event => { event.preventDefault(); onBack(); }}>← Back to all spices</a>
    <div className="detail-grid"><div><div className="gallery-main"><img src={`${ASSET}${currentImage}`} alt={`${product.name} ${size.label} package`} /></div><div className="thumbs">{size.images.map((image, index) => <button key={image} type="button" className={index === imageIndex ? "active" : ""} onClick={() => setImageIndex(index)} aria-label={`Show product image ${index + 1}`}><img src={`${ASSET}${image}`} alt="" /></button>)}</div></div>
      <div className="text-panel"><p className="overline">SILOTI SPICES</p><h2>{product.name}</h2><p className="muted">{product.hindi}</p><p>{product.description}</p><h3>Available pack sizes</h3><div className="sizes">{product.sizes.map((option, index) => <button type="button" key={option.label} className={index === sizeIndex ? "active" : ""} onClick={() => selectSize(index)}>{option.label}</button>)}</div><p className="muted">MRP ₹{size.mrp} · {size.label}</p><div className="product-qty"><label htmlFor="product-quantity">Quantity</label><button type="button" aria-label="Decrease quantity" onClick={() => setQuantity(value => Math.max(1, value - 1))}>−</button><input id="product-quantity" type="number" min={1} max={99} value={quantity} onChange={event => setQuantity(Math.max(1, Math.min(99, Number(event.target.value) || 1)))} /><button type="button" aria-label="Increase quantity" onClick={() => setQuantity(value => Math.min(99, value + 1))}>+</button></div><p className="shipping-note">Delivery ₹49 on orders below ₹499. Free delivery on orders of ₹499 or more.</p><div className="purchase-actions"><button className="button" type="button" onClick={add}>Add to Cart</button><a className="button" href="#cart">View Cart ({cartCount}) →</a></div><a className="button" href={`https://wa.me/918810680691?text=${encodeURIComponent(`Hello Siloti, I am interested in ${product.name} (${size.label}).`)}`} target="_blank" rel="noreferrer">Order directly on WhatsApp</a><p className="detail-note">Return or replacement requests must be reported within 24 hours of delivery. <a href="/return-policy">View Return Policy</a>.</p>
        <div className="detail-reviews" aria-label="Approved customer reviews"><h3>Customer Reviews</h3>{reviewList.length ? reviewList.map(review => <article className="detail-review-card" key={review.author}><span className="review-stars">★★★★★</span><p>{review.text}</p><strong>— {review.author}</strong></article>) : <p className="detail-note">Customer reviews will appear here.</p>}
          <h3>Rate &amp; Review this Spice</h3><p className="detail-note">Share your experience with this product.</p><form className="review-form" name="siloti-product-reviews" method="post" data-netlify="true" netlify-honeypot="bot-field" onSubmit={submitReview}><input type="hidden" name="form-name" value="siloti-product-reviews"/><p hidden><label>Leave this empty<input name="bot-field"/></label></p><input type="hidden" name="product" value={product.id}/><div className="star-picker" role="group" aria-label="Choose a rating out of five">{[1,2,3,4,5].map(star => <button type="button" key={star} aria-label={`${star} star${star === 1 ? "" : "s"}`} onClick={() => setRating(star)}>{star <= rating ? "★" : "☆"}</button>)}</div><input type="hidden" name="rating" value={rating}/><input name="reviewer-name" placeholder="Your name" maxLength={80} required/><textarea name="review" rows={3} maxLength={1500} placeholder="Write your review" required/><button className="button" type="submit" disabled={reviewSending}>{reviewSending ? "Submitting…" : "Submit Review"}</button><p className="form-status" role="status" aria-live="polite">{reviewStatus}</p></form>
        </div>{product.report ? <p><a className="report-link" target="_blank" rel="noreferrer" href={`${ASSET}${product.report}`}>View test report (PDF) ↗</a></p> : <p className="detail-note">Test report not yet provided.</p>}<p className="detail-note">Pay securely using the Siloti UPI QR code at checkout.</p>
      </div></div>
  </main>;
}



