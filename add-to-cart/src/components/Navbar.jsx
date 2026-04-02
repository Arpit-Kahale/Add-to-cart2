import { useContext, useMemo } from "react";
import { NavLink, Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";

function Navbar() {
  const { cart } = useContext(CartContext) ?? { cart: [] };

  const cartCount = useMemo(
    () => cart.reduce((n, item) => n + item.quantity, 0),
    [cart]
  );

  const linkClass = ({ isActive }) =>
    `text-sm text-muted transition-colors hover:text-ink ${
      isActive ? "font-medium text-ink" : ""
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-cream">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link
          to="/"
          className="text-lg font-semibold tracking-tight text-ink hover:text-accent"
        >
          Arpitstore
        </Link>

        <nav className="flex items-center gap-6 sm:gap-8" aria-label="Main">
          <NavLink to="/" end className={linkClass}>
            Shop
          </NavLink>
          <NavLink
            to="/cart"
            className={({ isActive }) =>
              `inline-flex items-center gap-2 text-sm transition-colors hover:text-ink ${
                isActive ? "font-medium text-ink" : "text-muted"
              }`
            }
          >
            Add to cart
            <span
              className={`inline-flex min-w-[1.25rem] items-center justify-center rounded px-1.5 py-0.5 text-xs font-medium tabular-nums ${
                cartCount > 0
                  ? "bg-accent-soft text-accent"
                  : "bg-paper text-muted"
              }`}
              aria-label={`${cartCount} items`}
            >
              {cartCount}
            </span>
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
