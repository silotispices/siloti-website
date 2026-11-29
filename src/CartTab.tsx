import { useState, type FormEvent } from "react";
import { siteImages } from "./SiteData";
import type { CartLine } from "./ProductDetailTab";

type Props = { items: CartLine[]; onRemove: (id: string, size: string) => void; onClearCart: () => void };

export default function CartTab({ items, onRemove, onClearCart }: Props) {
  const [upiOpen, setUpiOpen] = useState(false);
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState("");
  const subtotal = items.reduce((sum, line) => sum + line.price * line.quantity, 0);
  const delivery = subtotal === 0 || subtotal >= 499 ? 0 : 49;
  const total = subtotal + delivery;

  const openPayment = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!items.length) { setStatus("Please add products to your cart first."); return; }
    setStatus("");
    setUpiOpen(true);
  };
  const confirmPayment = async () => {
    if (sending || !items.length) return;
    const name = (document.getElementById("buyer-name") as HTMLInputElement).value.trim();
    const phone = (document.getElementById("buyer-phone") as HTMLInputElement).value.trim();
    const email = (document.getElementById("buyer-email") as HTMLInputElement).value.trim();
    const address = (document.getElementById("buyer-address") as HTMLTextAreaElement).value.trim();
    const reference = `SIL-${Date.now().toString(36).toUpperCase()}`;
    const orderLines = items.map(item => `${item.name} (${item.size}) x ${item.quantity} — ₹${item.price * item.quantity}`);
    const summary = [
      `Siloti order: ${reference}`, `Customer: ${name}`, `Mobile: ${phone}`, `Email: ${email}`, `Delivery address: ${address}`,
      "", "Products:", ...orderLines, "", `Product cost: ₹${subtotal}`, `Delivery cost: ${delivery ? `₹${delivery}` : "Free"}`,
      `Final cost: ₹${total}`, "Payment: Customer reports paying by UPI QR; PAYMENT NOT VERIFIED. Please verify bank receipt before dispatch.",
    ].join("\n");
    const fields = new URLSearchParams({
      "form-name": "siloti-orders", "order-reference": reference, "customer-name": name, "customer-phone": phone,
      "customer-email": email, "delivery-address": address, "order-details": orderLines.join("\n"),
      "product-cost": `INR ${subtotal}`, "delivery-cost": delivery ? `INR ${delivery}` : "Free",
      "final-cost": `INR ${total}`, "payment-status": "UPI payment not verified — check bank receipt before dispatch",
    });
    setSending(true);
    setStatus("Submitting your order…");
    try {
      const response = await fetch("/", { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: fields.toString() });
      if (!response.ok) throw new Error(`Order submission failed (${response.status}).`);
      setUpiOpen(false);
      onClearCart();
      setStatus("Thank you for shopping with Siloti. Your order details were submitted; Siloti will verify payment before dispatch.");
      (document.getElementById("payment-form") as HTMLFormElement | null)?.reset();
      window.location.href = `https://wa.me/918810680691?text=${encodeURIComponent(summary)}`;
    } catch (error) {
      setStatus(`Could not submit order. Please check your connection and try again. ${error instanceof Error ? error.message : ""}`);
    } finally {
      setSending(false);
    }
  };

  return <main className="section cart-page"><a className="detail-back" href="#spices">← Continue shopping</a><div className="section-head"><p className="overline">SILOTI SHOPPING BAG</p><h2>Your Cart</h2></div>
    <div className="cart-layout"><div className="cart-panel"><div className="cart-list">{items.map(line => <article className="cart-row" key={`${line.id}-${line.size}`}><img src={line.image} alt={line.name}/><div><strong>{line.name} · {line.size}</strong><br/><span>₹{line.price} × {line.quantity}</span><br/><button type="button" className="remove-link" onClick={() => onRemove(line.id, line.size)}>Remove</button></div><strong>₹{line.price * line.quantity}</strong></article>)}</div>
      {!items.length && <p className="empty-cart">Your cart is empty. Explore our spices to get started.</p>}
      {!!items.length && <div className="cart-total"><div className="cart-cost-row"><span>Product cost</span><span>₹{subtotal}</span></div><div className="cart-cost-row"><span>Delivery cost</span><span>{delivery ? `₹${delivery}` : "Free"}</span></div><div className="cart-cost-row cart-final-cost"><strong>Final cost</strong><strong>₹{total}</strong></div><p className="shipping-note">{delivery ? `Delivery charge ₹49. Add ₹${499 - subtotal} more to qualify for free delivery.` : "Free delivery applies to this order."}</p></div>}
    </div><div className="cart-panel"><div className="eyebrow">SHARE PAYMENT DETAILS</div><form id="payment-form" className="payment-details" onSubmit={openPayment}><input id="buyer-name" placeholder="Your full name" required/><input id="buyer-phone" type="tel" placeholder="Mobile number" required/><input id="buyer-email" type="email" placeholder="Email address" required/><textarea id="buyer-address" placeholder="Delivery address with PIN code" required/><button className="button" type="submit">Place Order &amp; Notify Siloti</button></form><p className="detail-note">After placing your order, pay using the displayed UPI QR code and confirm that you have paid. Siloti will verify payment before dispatch.</p><p className="form-status" role="status" aria-live="polite">{status}</p></div></div>
    <form name="siloti-orders" data-netlify="true" netlify-honeypot="bot-field" hidden><input name="form-name" value="siloti-orders" readOnly/><input name="bot-field"/><input name="order-reference"/><input name="customer-name"/><input name="customer-phone"/><input name="customer-email"/><textarea name="delivery-address"/><textarea name="order-details"/><input name="product-cost"/><input name="delivery-cost"/><input name="final-cost"/><input name="payment-status"/></form>
    <div className="upi-overlay" role="dialog" aria-modal="true" aria-labelledby="siloti-upi-title" hidden={!upiOpen}><div className="upi-window"><button type="button" className="upi-close" aria-label="Close payment window" onClick={() => setUpiOpen(false)}>×</button><h3 id="siloti-upi-title">Pay with UPI</h3><p>Scan the Siloti UPI QR code and pay the exact order amount.</p><p className="upi-amount">Amount to pay: <strong>₹{total}</strong></p><img className="payment-qr" src={siteImages.upiQr} alt="Siloti UPI QR code"/><p className="detail-note">UPI ID: <strong>QR918810680691-0109@unionbankofindia</strong></p><button type="button" className="button" disabled={sending} onClick={confirmPayment}>{sending ? "Submitting order…" : "I’ve Paid – Place Order"}</button><p className="detail-note">Please click only after completing payment. Siloti verifies payment internally before dispatch.</p></div></div>
  </main>;
}
