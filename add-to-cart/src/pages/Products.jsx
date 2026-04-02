import { useEffect, useState, useContext } from "react";
import { CartContext } from "../context/CartContext";

const PRODUCTS_URL = import.meta.env.DEV
  ? "/api/products"
  : "https://dummyjson.com/products";

const btnPrimary =
  "mt-auto w-full rounded border border-transparent bg-accent px-3 py-2.5 text-sm font-medium text-white transition-colors hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-40";

const btnSecondary =
  "mt-auto w-full rounded border border-line bg-cream px-3 py-2.5 text-sm font-medium text-ink transition-colors hover:border-muted hover:bg-paper disabled:cursor-not-allowed disabled:opacity-40";

function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const cartContext = useContext(CartContext);
  const cart = cartContext?.cart ?? [];
  const addToCart = cartContext?.addToCart;
  const removeFromCart = cartContext?.removeFromCart;

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setLoading(true);
      const res = await fetch(PRODUCTS_URL);
      if (cancelled) return;
      if (!res.ok) {
        setProducts([]);
        setLoading(false);
        return;
      }
      const data = await res.json().catch(() => null);
      if (cancelled) return;
      if (data == null) {
        setProducts([]);
      } else {
        const list = Array.isArray(data) ? data : data?.products ?? [];
        setProducts(list);
      }
      if (!cancelled) setLoading(false);
    }

    load();
    return () => {
      cancelled = true;
    };
  }, []);

  const isInCart = (id) => cart.some((item) => item.id === id);

  const imageSrc = (p) =>
    p.thumbnail || (Array.isArray(p.images) && p.images[0]) || p.image || "";

  if (loading) {
    return (
      <div className="py-10">
        <p className="text-sm text-muted">Loading products…</p>
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="py-10">
        <p className="text-sm text-muted">No products to show.</p>
      </div>
    );
  }

  return (
    <>
      <div className="mb-8 max-w-xl">
        <h1 className="mb-2 text-2xl font-semibold text-ink sm:text-3xl">
          Products
        </h1>
        <p className="text-sm leading-relaxed text-muted sm:text-base">
          
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {products.map((p) => {
          const desc = typeof p.description === "string" ? p.description : "";
          const preview =
            desc.length > 85 ? `${desc.slice(0, 85).trim()}…` : desc || "—";

          return (
            <article
              key={p.id}
              className="flex min-h-[420px] flex-col rounded-lg border border-line bg-cream p-4 transition-colors hover:border-neutral-300"
            >
              <div className="mb-4 flex h-44 w-full shrink-0 items-center justify-center bg-paper">
                <img
                  src={imageSrc(p)}
                  alt=""
                  loading="lazy"
                  className="max-h-full max-w-full object-contain p-2"
                />
              </div>
              <h2 className="mb-2 line-clamp-2 min-h-[2.5rem] text-base font-semibold leading-snug text-ink">
                {p.title}
              </h2>
              <p className="mb-4 line-clamp-3 flex-1 text-sm leading-relaxed text-muted">
                {preview}
              </p>
              <p className="mb-3 text-base font-medium tabular-nums text-ink">
                ₹ {Number(p.price).toFixed(2)}
              </p>

              {isInCart(p.id) ? (
                <button
                  type="button"
                  className={btnSecondary}
                  onClick={() => removeFromCart?.(p.id)}
                  disabled={!removeFromCart}
                >
                  Remove from cart
                </button>
              ) : (
                <button
                  type="button"
                  className={btnPrimary}
                  onClick={() => addToCart?.(p)}
                  disabled={!addToCart}
                >
                  Add to cart
                </button>
              )}
            </article>
          );
        })}
      </div>
    </>
  );
}

export default Products;
