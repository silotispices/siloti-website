import { siteImages } from "./SiteData";

export default function PhilosophyTab() {
  return <section className="section philosophy" id="philosophy"><div className="split-layout"><div className="split-copy"><p className="overline">OUR PHILOSOPHY</p><h2>Purity Starts at the Source</h2><p>For us, purity is not just about what we leave out. It is also about how carefully we handle what goes in.</p><p>We believe good spices should let their natural colour, aroma and flavour speak for themselves. That is why our products are made without artificial colours, preservatives or unnecessary additives. From selecting the raw material to processing, quality checks and final packing, we believe every step matters.</p></div><img className="feature-image" src={siteImages.philosophy} alt="Original Siloti philosophy image" /></div></section>;
}
