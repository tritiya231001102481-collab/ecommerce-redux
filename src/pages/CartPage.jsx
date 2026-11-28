import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";

import {
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
} from "../features/cart/cartSlice";

import {
  selectCartSubtotal,
  selectDiscount,
  selectTax,
  selectFinalTotal,
} from "../features/cart/cartSelectors";

function CartPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const items = useSelector(
    (state) => state.cart.items
  );

  const subtotal = useSelector(
    selectCartSubtotal
  );

  const discount = useSelector(
    selectDiscount
  );

  const tax = useSelector(selectTax);

  const total = useSelector(
    selectFinalTotal
  );

  if (items.length === 0) {
    return (
      <main className="container empty">
        <h1>Your cart is empty</h1>

        <Link to="/">
          Continue Shopping
        </Link>
      </main>
    );
  }

  return (
    <main className="container">
      <h1>Your Cart</h1>

      <div className="cart-layout">
        <div className="cart-items">
          {items.map((item) => (
            <div
              className="cart-item"
              key={item.id}
            >
              <img
                src={item.image}
                alt={item.title}
              />

              <div className="cart-info">
                <h3>{item.title}</h3>

                <p>
                  ${item.price.toFixed(2)}
                </p>

                <div className="quantity">
                  <button
                    onClick={() =>
                      dispatch(
                        decreaseQuantity(item.id)
                      )
                    }
                  >
                    −
                  </button>

                  <span>
                    {item.quantity}
                  </span>

                  <button
                    onClick={() =>
                      dispatch(
                        increaseQuantity(item.id)
                      )
                    }
                  >
                    +
                  </button>
                </div>

                <button
                  className="remove"
                  onClick={() =>
                    dispatch(
                      removeFromCart(item.id)
                    )
                  }
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>

        <aside className="summary">
          <h2>Order Summary</h2>

          <div>
            <span>Subtotal</span>
            <span>
              ${subtotal.toFixed(2)}
            </span>
          </div>

          <div>
            <span>Discount</span>
            <span>
              -${discount.toFixed(2)}
            </span>
          </div>

          <div>
            <span>Tax (18%)</span>
            <span>
              ${tax.toFixed(2)}
            </span>
          </div>

          <hr />

          <div className="total">
            <strong>Total</strong>
            <strong>
              ${total.toFixed(2)}
            </strong>
          </div>

          <button
            className="checkout-button"
            onClick={() =>
              navigate("/checkout")
            }
          >
            Proceed to Checkout
          </button>
        </aside>
      </div>
    </main>
  );
}

export default CartPage;