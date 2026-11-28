import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import {
  placeOrder,
} from "../features/orders/ordersSlice";

import {
  clearCart,
  setDeliveryPreference,
} from "../features/cart/cartSlice";

import {
  selectFinalTotal,
} from "../features/cart/cartSelectors";

function Checkout() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const items = useSelector(
    (state) => state.cart.items
  );

  const total = useSelector(
    selectFinalTotal
  );

  const orderStatus = useSelector(
    (state) => state.orders.status
  );

  const [address, setAddress] =
    useState("");

  const [delivery, setDelivery] =
    useState("Standard Delivery");

  if (items.length === 0) {
    return (
      <main className="container empty">
        <h1>No items to checkout</h1>
      </main>
    );
  }

  const handleCheckout = async (e) => {
    e.preventDefault();

    if (!address.trim()) {
      alert("Please enter your address");
      return;
    }

    dispatch(
      setDeliveryPreference(delivery)
    );

    const result = await dispatch(
      placeOrder({
        items,
        total,
      })
    );

    if (placeOrder.fulfilled.match(result)) {
      dispatch(clearCart());

      navigate("/confirmation");
    }
  };

  return (
    <main className="container">
      <div className="checkout">
        <h1>Checkout</h1>

        <form onSubmit={handleCheckout}>
          <label>
            Delivery Address
          </label>

          <textarea
            value={address}
            onChange={(e) =>
              setAddress(e.target.value)
            }
            placeholder="Enter your address"
            required
          />

          <label>
            Delivery Preference
          </label>

          <select
            value={delivery}
            onChange={(e) =>
              setDelivery(e.target.value)
            }
          >
            <option>
              Standard Delivery
            </option>

            <option>
              Express Delivery
            </option>
          </select>

          <div className="checkout-total">
            Total: ${total.toFixed(2)}
          </div>

          <button
            type="submit"
            disabled={orderStatus === "loading"}
          >
            {orderStatus === "loading"
              ? "Processing..."
              : "Place Order"}
          </button>
        </form>
      </div>
    </main>
  );
}

export default Checkout;