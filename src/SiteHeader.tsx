import { useState, type MouseEvent } from "react";
import { navigation, products, siteImages } from "./SiteData";

type Props = { onOpenProduct: (id: string) => void; cartCount: number };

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
    <div className="topbar"><div className="top-contact"><a href="tel:+918810680691">☎ +91-8810680691</a><a href="mailto:care@siloti.in">✉ care@siloti.in</a></div>
      <div className="socials" aria-label="Social links"><a href="https://www.instagram.com/siloti.official" aria-label="Instagram">◎</a><a href="https://www.facebook.com/profile.php?id=61595746483037" aria-label="Facebook">f</a><a href="mailto:care@siloti.in" aria-label="Email">✉</a><a href="https://wa.me/918810680691" aria-label="WhatsApp">◉</a><a href="https://www.linkedin.com/in/siloti-538291444" aria-label="LinkedIn">in</a><a href="https://www.youtube.com/@silotiofficial" aria-label="YouTube">▷</a><a className="cart-link" href="#cart" aria-label={`Cart, ${cartCount} items`}>🛒 {cartCount}</a></div>
    </div>
    <header className="nav">
      <a className="brand-logo" href="#home" aria-label="Siloti home"><img className="logo" src={siteImages.logo} alt="Siloti" /><small className="brand-tagline">हर चुटकी में शुद्धता</small></a>
      <nav className="nav-links" aria-label="Main navigation">
        {navigation.slice(0, 1).map(item => <a key={item.href} href={item.href}>{item.label}</a>)}
        <div className="nav-product-dropdown"><a href="#spices">Products</a><div className="nav-product-menu">{products.map(p => <a key={p.id} href={`#product/${p.id}`} onClick={productLink(p.id)}>{p.name}</a>)}</div></div>
        {navigation.slice(2).map(item => <a key={item.href} href={item.href}>{item.label}</a>)}
        <button id="search" className="search-toggle" type="button" aria-label="Search products" title="Search products" onClick={() => setSearchOpen(!searchOpen)}>⌕</button>

      </nav>
      <button className="menu-button" type="button" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>☰ Menu</button>
      {menuOpen && <nav className="mobile-menu" aria-label="Mobile navigation">{navigation.map(item => <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>{item.label}</a>)}{products.map(p => <a key={p.id} href={`#product/${p.id}`} onClick={productLink(p.id)}>{p.name}</a>)}<button type="button" onClick={() => { setSearchOpen(true); setMenuOpen(false); }}>Search products</button></nav>}
      {searchOpen && <div className="search-panel"><label htmlFor="siloti-search">Search Siloti spices</label><input id="siloti-search" type="search" autoFocus value={query} onChange={e => setQuery(e.target.value)} placeholder="Search turmeric, coriander, chilli, pepper..."/><div className="search-results">{query.trim() ? (found.length ? found.map(p => <button type="button" key={p.id} onClick={() => { setSearchOpen(false); onOpenProduct(p.id); }}>{p.name} — {p.hindi}</button>) : <span>No matching spices found.</span>) : <span>Type a spice name to find products.</span>}</div></div>}
    </header>
  </>;
}





