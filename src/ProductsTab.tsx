import { products } from "./SiteData";

type Props = { onOpenProduct: (id: string) => void };

export default function ProductsTab({ onOpenProduct }: Props) {
  return <section className="section products" id="spices">
    <div className="section-head"><p className="overline">SILOTI COLLECTION</p><h2>Our Spices</h2><p>Handcrafted with zero chemical bleaching, synthetic dyes, or foreign fillers. Each batch retains its vital natural essential oils and deep restorative richness.</p></div>
    <div className="product-grid">{products.map(product => <a className={`product-card product-card-${product.id}`} href={`#product/${product.id}`} key={product.id} onClick={event => { event.preventDefault(); onOpenProduct(product.id); }} aria-label={`${product.name} ${product.hindi} Explore Pack Sizes`}>
      <div className="product-image"><img src={product.cardImage} alt={`${product.name} packaging`} /></div>
      <h3 className="product-name">{product.name}</h3><span className="product-hindi">{product.hindi}</span><span className="product-link">Explore Pack Sizes →</span>
    </a>)}</div>
  </section>;
}
