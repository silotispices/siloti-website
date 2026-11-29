import { reasons } from "./SiteData";

export default function WhySilotiTab() {
  return <section className="section" id="why"><div className="section-head"><p className="overline">GROW TOGETHER</p><h2>Why Consider Siloti?</h2></div><div className="why-grid">{reasons.map(([title, description]) => <article className="why-card" key={title}><h3>{title}</h3><p>{description}</p></article>)}</div></section>;
}
