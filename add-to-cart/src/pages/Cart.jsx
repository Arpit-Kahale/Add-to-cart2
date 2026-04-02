import { useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";

const qtyBtn =
  "flex h-8 w-8 items-center justify-center rounded border border-line bg-cream text-base leading-none text-ink transition-colors hover:bg-paper";

function Cart() {
  const ctx = useContext(CartContext);
  const cart = ctx?.cart ?? [];
  const { increaseQty, decreaseQty, removeFromCart } = ctx ?? {};

  const subtotal = cart.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );
  const discount = subtotal * 0.1;
  const totalAfterDiscount = subtotal - discount;

  const thumb = (item) =>
    item.thumbnail ||
    (Array.isArray(item.images) && item.images[0]) ||
    item.image ||
    "";

  if (cart.length === 0) {
    return (
      <div className="py-10">
        <h1 className="mb-2 text-2xl font-semibold text-ink sm:text-3xl">
          Cart
        </h1>
        <p className="text-sm text-muted">Your cart is empty.</p>
        <p className="mt-2 text-sm text-muted">
          <Link to="/" className="font-medium text-accent hover:underline">
            Continue shopping
          </Link>
        </p>
      </div>
    );
  }

  return (
    <div>
      <h1 className="mb-1 text-2xl font-semibold text-ink sm:text-3xl">Cart</h1>
      <p className="mb-6 text-sm text-muted">Review your items below.</p>

      <div className="divide-y divide-line">
        {cart.map((item) => (
          <div key={item.id} className="flex gap-4 py-5 first:pt-0">
            <div className="flex h-20 w-20 shrink-0 items-center justify-center border border-line bg-paper">
              <img
                src={thumb(item)}
                alt=""
                width={72}
                height={72}
                className="max-h-[90%] max-w-[90%] object-contain"
              />
            </div>
            <div className="min-w-0 flex-1">
              <h2 className="mb-1 text-base font-semibold leading-snug text-ink">
                {item.title}
              </h2>
              <p className="mb-3 text-sm text-muted">
                ₹ {Number(item.price).toFixed(2)} each
              </p>
              <div className="mb-2 flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Decrease quantity"
                  className={qtyBtn}
                  onClick={() => decreaseQty?.(item.id)}
                >
                  −
                </button>
                <span className="min-w-8 text-center text-sm tabular-nums text-ink">
                  {item.quantity}
                </span>
                <button
                  type="button"
                  aria-label="Increase quantity"
                  className={qtyBtn}
                  onClick={() => increaseQty?.(item.id)}
                >
                  +
                </button>
              </div>
              <p className="mb-2 text-sm tabular-nums text-ink">
                Subtotal: ₹ {(item.price * item.quantity).toFixed(2)}
              </p>
              <button
                type="button"
                className="text-sm text-muted underline underline-offset-2 hover:text-ink"
                onClick={() => removeFromCart?.(item.id)}
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 max-w-sm border-t border-line pt-6">
        <dl className="space-y-2 text-sm">
          <div className="flex justify-between gap-4">
            <dt className="text-muted">Subtotal</dt>
            <dd className="tabular-nums text-ink">₹ {subtotal.toFixed(2)}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-muted">Discount (10%)</dt>
            <dd className="tabular-nums text-ink">− ₹ {discount.toFixed(2)}</dd>
          </div>
          <div className="flex justify-between gap-4 border-t border-line pt-3 text-base font-semibold">
            <dt className="text-ink">Total</dt>
            <dd className="tabular-nums text-ink">
              ₹ {totalAfterDiscount.toFixed(2)}
            </dd>
          </div>
        </dl>
      </div>
    </div>
  );
}

export default Cart;
