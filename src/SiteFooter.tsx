import { siteImages } from "./SiteData";

export default function SiteFooter() {
  const quick = [["Home", "#home"], ["Products", "#spices"], ["About Us", "#about"], ["Why Siloti", "#why"], ["Quality & Testing", "#quality"], ["Explore Range", "#explore-range"], ["Contact Us", "#contact"], ["View Cart", "#cart"], ["Return Policy", "/return-policy"], ["Search", "#search"]];
  return <footer className="footer"><div className="footer-main">
    <div><a href="#home"><img className="footer-logo" src={siteImages.logo} alt="Siloti logo" /></a><p>हर चुटकी में शुद्धता</p><p>Thoughtfully sourced. Carefully handled. Made for everyday living.</p></div>
    <div className="footer-col"><h3>Contact</h3><a href="mailto:care@siloti.in">care@siloti.in</a><a href="tel:+918810680691">+91 88106 80691</a><a href="https://wa.me/918810680691">WhatsApp us</a><a href="#contact">Business &amp; distribution enquiries</a></div>
    <div className="footer-col"><h3>Quick Links</h3><div className="footer-quick-links-grid">{quick.map(([label, href]) => <a key={href} href={href}>{label}</a>)}</div></div>
    <div className="footer-col"><h3>Follow Us</h3><div className="footer-socials"><a href="https://www.instagram.com/siloti.official" aria-label="Instagram">◎</a><a href="https://www.facebook.com/profile.php?id=61595746483037" aria-label="Facebook">f</a><a href="https://www.linkedin.com/in/siloti-538291444" aria-label="LinkedIn">in</a><a href="https://www.youtube.com/@silotiofficial" aria-label="YouTube">▷</a></div></div>
  </div><div className="copyright">© {new Date().getFullYear()} Siloti</div></footer>;
}
