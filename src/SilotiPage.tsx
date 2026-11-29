import { useEffect, useState } from "react";
import BlogTab from "./BlogTab";
import CartTab from "./CartTab";
import HomePage from "./HomePage";
import ProductDetailTab, { type CartLine } from "./ProductDetailTab";
import SiteFooter from "./SiteFooter";
import SiteHeader from "./SiteHeader";
import SiteStyles from "./SiteStyles";

type Page = "home" | "blog" | "product" | "cart";

function readCart(): CartLine[] {
  if (typeof window === "undefined") return [];
  try {
    const stored: unknown = JSON.parse(window.sessionStorage.getItem("siloti_tsx_cart") || "[]");
    return Array.isArray(stored) ? stored as CartLine[] : [];
  } catch { return []; }
}

export default function SilotiPage() {
  const [page, setPage] = useState<Page>("home");
  const [productId, setProductId] = useState("turmeric");
  const [cart, setCart] = useState<CartLine[]>(readCart);

  useEffect(() => {
    try { window.sessionStorage.setItem("siloti_tsx_cart", JSON.stringify(cart)); } catch { /* session storage may be unavailable */ }
  }, [cart]);

  useEffect(() => {
    const syncPage = () => {
      const hash = window.location.hash;
      if (hash.startsWith("#product/")) {
        setProductId(hash.slice("#product/".length));
        setPage("product");
      } else if (hash === "#cart") setPage("cart");
      else if (hash === "#blog") setPage("blog");
      else setPage("home");
    };
    syncPage();
    window.addEventListener("hashchange", syncPage);
    return () => window.removeEventListener("hashchange", syncPage);
  }, []);

  const openProduct = (id: string) => {
    setProductId(id);
    setPage("product");
    if (window.location.hash !== `#product/${id}`) window.location.hash = `product/${id}`;
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const backToHome = () => {
    setPage("home");
    window.location.hash = "spices";
  };
  const addToCart = (line: CartLine) => setCart(current => {
    const found = current.find(item => item.id === line.id && item.size === line.size);
    if (!found) return [...current, line];
    return current.map(item => item.id === line.id && item.size === line.size ? { ...item, quantity: item.quantity + line.quantity } : item);
  });
  const removeItem = (id: string, size: string) => setCart(current => current.filter(item => !(item.id === id && item.size === size)));
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return <div className="siloti"><SiteStyles /><SiteHeader onOpenProduct={openProduct} cartCount={cartCount} />
    {page === "home" && <HomePage onOpenProduct={openProduct} />}
    {page === "blog" && <BlogTab />}
    {page === "product" && <ProductDetailTab key={productId} productId={productId} onBack={backToHome} onAddToCart={addToCart} cartCount={cartCount} />}
    {page === "cart" && <CartTab items={cart} onRemove={removeItem} onClearCart={() => setCart([])} />}
    <SiteFooter />
  </div>;
}
