import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

function Orders() {
  const orders = useSelector(
    (state) => state.orders.orders
  );

  return (
    <main className="container">
      <h1>Order History</h1>

      {orders.length === 0 ? (
        <div className="empty">
          <h2>No orders yet</h2>

          <Link to="/">
            Start Shopping
          </Link>
        </div>
      ) : (
        <div className="orders">
          {orders.map((order) => (
            <div
              className="order-card"
              key={order.id}
            >
              <div>
                <h3>{order.id}</h3>

                <p>
                  {new Date(
                    order.date
                  ).toLocaleString()}
                </p>

                <span className="status">
                  {order.status}
                </span>
              </div>

              <strong>
                ${order.total.toFixed(2)}
              </strong>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}

export default Orders;