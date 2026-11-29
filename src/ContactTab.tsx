import { useState, type FormEvent } from "react";

export default function ContactTab() {
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState("");
  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (sending) return;
    const form = event.currentTarget;
    const fields = new URLSearchParams();
    new FormData(form).forEach((value, key) => fields.append(key, String(value)));
    fields.set("form-name", "siloti-enquiries");
    setSending(true);
    setStatus("Sending your enquiry…");
    try {
      const response = await fetch("/", { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: fields.toString() });
      if (!response.ok) throw new Error("Enquiry submission failed");
      setStatus("Thank you! Your enquiry has been submitted successfully. Our team will get back to you.");
      form.reset();
    } catch {
      setStatus("Could not submit your enquiry. Please check your connection and try again, or email care@siloti.in.");
    } finally { setSending(false); }
  };

  return <section className="contact" id="contact"><div className="contact-layout"><div className="contact-intro"><p className="overline">PARTNERSHIP ENQUIRIES</p><h2>Grow with Siloti</h2><p><strong>Bring Siloti to your market.</strong></p><p>We welcome enquiries from retailers, distributors, bulk buyers and potential business partners. Let&#8217;s explore how we can grow together.</p><h3 className="connect-title">Let&#8217;s connect</h3><p>We&#8217;d love to hear from you. For product, retail, distribution, bulk or export enquiries, send us a message.</p></div>
    <form className="contact-form" name="siloti-enquiries" method="post" data-netlify="true" netlify-honeypot="bot-field" onSubmit={submit}><input type="hidden" name="form-name" value="siloti-enquiries"/><p hidden><label>Leave this empty<input name="bot-field" /></label></p><input name="customer-name" placeholder="Your name" aria-label="Your name" required /><input name="customer-email" type="email" placeholder="Email address" aria-label="Email address" required /><select name="enquiry-topic" aria-label="Enquiry type" defaultValue="Retail enquiry"><option>Retail enquiry</option><option>Distribution enquiry</option><option>Bulk order</option><option>Export enquiry</option><option>General enquiry</option></select><input name="customer-phone" type="tel" placeholder="Phone / WhatsApp" aria-label="Phone / WhatsApp" /><textarea name="enquiry-message" placeholder="Tell us how we can help" aria-label="Tell us how we can help" required /><button className="button" type="submit" disabled={sending}>{sending ? "Submitting…" : "Submit Enquiry"}</button><p className="form-status" role="status" aria-live="polite">{status}</p></form>
  </div></section>;
}
