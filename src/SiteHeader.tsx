import { useState, type MouseEvent, type ReactNode } from "react";
import { navigation, products, siteImages } from "./SiteData";

type Props = { onOpenProduct: (id: string) => void; cartCount: number };
type SocialName = "instagram" | "facebook" | "email" | "whatsapp" | "linkedin" | "youtube" | "cart";

function SocialIcon({ name }: { name: SocialName }) {
  const icons: Record<SocialName, ReactNode> = {
    instagram: <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r=".8" fill="currentColor" stroke="none" /></>,
    facebook: <path d="M15 21v-8h3l.5-4H15V7c0-1 .5-1.5 1.6-1.5H19V2.2A22 22 0 0 0 16 2c-3.2 0-5 1.8-5 5v2H8v4h3v8" />,
    email: <><rect x="2" y="5" width="20" height="14" rx="2" /><path d="m3 7 9 7 9-7" /></>,
    whatsapp: <><path d="M20.5 11.5a8.5 8.5 0 0 1-12.4 7.5L3 20.5l1.5-5A8.5 8.5 0 1 1 20.5 11.5Z" /><path d="M9 8.5c1 3 3 5 6.5 6.5" /></>,
    linkedin: <><rect x="2" y="2" width="20" height="20" rx="2" /><path d="M7 10v8m0-11v.3M11 18v-8m0 3c0-4 7-4 7 0v5" /></>,
    youtube: <><rect x="2" y="5" width="20" height="14" rx="4" /><path d="m10 9 5 3-5 3Z" /></>,
    cart: <><circle cx="9" cy="20" r="1" /><circle cx="19" cy="20" r="1" /><path d="M2 3h2l3 13h13l2-9H5" /></>,
  };

  return <svg className={`social-icon social-icon-${name}`} viewBox="0 0 24 24" aria-hidden="true">{icons[name]}</svg>;
}

export default function SiteHeader({ onOpenProduct, cartCount }: Props) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const found = query.trim()
    ? products.filter(p => `${p.name} ${p.hindi} ${p.description}`.toLowerCase().includes(query.toLowerCase()))
    : [];

  const productLink = (id: string) => (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    setMenuOpen(false);
    setSearchOpen(false);
    onOpenProduct(id);
  };

  return <>
    <div className="topbar">
      <div className="top-contact">
        <a href="tel:+918810680691"><span aria-hidden="true">☎</span> +91-8810680691</a>
        <a href="mailto:care@siloti.in"><span aria-hidden="true">✉</span> care@siloti.in</a>
      </div>
      <div className="socials" aria-label="Social links">
        <a className="social-instagram" href="https://www.instagram.com/siloti.official" aria-label="Instagram"><SocialIcon name="instagram" /></a>
        <a className="social-facebook" href="https://www.facebook.com/profile.php?id=61595746483037" aria-label="Facebook"><SocialIcon name="facebook" /></a>
        <a className="social-email" href="mailto:care@siloti.in" aria-label="Email"><SocialIcon name="email" /></a>
        <a className="social-whatsapp" href="https://wa.me/918810680691" aria-label="WhatsApp"><SocialIcon name="whatsapp" /></a>
        <a className="social-linkedin" href="https://www.linkedin.com/in/siloti-538291444" aria-label="LinkedIn"><SocialIcon name="linkedin" /></a>
        <a className="social-youtube" href="https://www.youtube.com/@silotiofficial" aria-label="YouTube"><SocialIcon name="youtube" /></a>
        <a className="cart-link" href="#cart" aria-label={`Cart, ${cartCount} items`}><SocialIcon name="cart" /><span>{cartCount}</span></a>
      </div>
    </div>
    <header className="nav">
      <a className="brand-logo" href="#home" aria-label="Siloti home"><img className="logo" src={siteImages.logo} alt="Siloti" /><small className="brand-tagline">हर चुटकी में शुद्धता</small></a>
      <nav className="nav-links" aria-label="Main navigation">
        {navigation.slice(0, 1).map(item => <a key={item.href} href={item.href}>{item.label}</a>)}
        <div className="nav-product-dropdown"><a href="#spices">Products</a><div className="nav-product-menu">{products.map(p => <a key={p.id} href={`#product/${p.id}`} onClick={productLink(p.id)}>{p.name}</a>)}</div></div>
        {navigation.slice(2).map(item => <a key={item.href} href={item.href}>{item.label}</a>)}
        <button id="search" className="search-toggle" type="button" aria-label="Search products" title="Search products" onClick={() => setSearchOpen(!searchOpen)}><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.7" /><path d="m16 16 5 5" /></svg></button>
      </nav>
      <button className="menu-button" type="button" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>☰ Menu</button>
      {menuOpen && <nav className="mobile-menu" aria-label="Mobile navigation">{navigation.map(item => <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>{item.label}</a>)}{products.map(p => <a key={p.id} href={`#product/${p.id}`} onClick={productLink(p.id)}>{p.name}</a>)}<button type="button" onClick={() => { setSearchOpen(true); setMenuOpen(false); }}>Search products</button></nav>}
      {searchOpen && <div className="search-panel"><label htmlFor="siloti-search">Search Siloti spices</label><input id="siloti-search" type="search" autoFocus value={query} onChange={e => setQuery(e.target.value)} placeholder="Search turmeric, coriander, chilli, pepper..."/><div className="search-results">{query.trim() ? (found.length ? found.map(p => <button type="button" key={p.id} onClick={() => { setSearchOpen(false); onOpenProduct(p.id); }}>{p.name} — {p.hindi}</button>) : <span>No matching spices found.</span>) : <span>Type a spice name to find products.</span>}</div></div>}
    </header>
  </>;
}
