import { useEffect, useState } from "react";
import { siteImages } from "./SiteData";

export default function HomeTab() {
  const [slide, setSlide] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(() => setSlide(current => (current + 1) % 3), 3000);
    return () => window.clearInterval(id);
  }, [paused]);
  const alt = ["Original Siloti brand introduction banner", "Original quality and testing banner", "Original Siloti philosophy banner"];
  return <section className="hero" id="home" aria-label="Siloti introduction" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onTouchStart={() => setPaused(true)} onTouchEnd={() => setPaused(false)}>
    <picture><source media="(max-width: 760px)" srcSet={siteImages.mobileBanners[slide]} /><img className="hero-image" src={siteImages.desktopBanners[slide]} alt={alt[slide]} /></picture>
    <div className="hero-controls" aria-label="Choose banner">{[0, 1, 2].map(index => <button key={index} className={`hero-dot ${slide === index ? "active" : ""}`} type="button" aria-label={`Banner ${index + 1}`} aria-pressed={slide === index} onClick={() => setSlide(index)} />)}</div>
  </section>;
}

