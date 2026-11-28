import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

function OrderConfirmation() {
  const order = useSelector(
    (state) => state.orders.lastOrder
  );

  if (!order) {
    return (
      <main className="container empty">
        <h1>No recent order</h1>

        <Link to="/">
          Continue Shopping
        </Link>
      </main>
    );
  }

  return (
    <main className="container confirmation">
      <div className="confirmation-card">
        <div className="success-icon">
          ✓
        </div>

        <h1>Order Confirmed!</h1>

        <p>
          Thank you for your purchase.
        </p>

        <h3>{order.id}</h3>

        <p>
          Order Total:
          <strong>
            {" "}
            ${order.total.toFixed(2)}
          </strong>
        </p>

        <Link
          to="/orders"
          className="primary-button"
        >
          View Orders
        </Link>
      </div>
    </main>
  );
}

export default OrderConfirmation;