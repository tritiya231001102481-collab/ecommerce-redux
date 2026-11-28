import { useDispatch, useSelector } from "react-redux";
import { Link, useParams } from "react-router-dom";

import { selectProductById } from "../features/products/productsSlice";
import { addToCart } from "../features/cart/cartSlice";

function ProductDetails() {
  const { id } = useParams();

  const dispatch = useDispatch();

  const product = useSelector((state) =>
    selectProductById(state, Number(id))
  );

  if (!product) {
    return (
      <main className="container">
        <h2>Product not found</h2>
        <Link to="/">Back to products</Link>
      </main>
    );
  }

  return (
    <main className="container">
      <div className="details">
        <div>
          <img
            className="details-image"
            src={product.image}
            alt={product.title}
          />
        </div>

        <div className="details-content">
          <span className="category">
            {product.category}
          </span>

          <h1>{product.title}</h1>

          <div className="rating">
            ⭐ {product.rating.rate}
          </div>

          <h2>
            ${product.price.toFixed(2)}
          </h2>

          <p>{product.description}</p>

          <button
            className="primary-button"
            onClick={() =>
              dispatch(addToCart(product))
            }
          >
            Add to Cart
          </button>

          <Link
            className="back-link"
            to="/"
          >
            ← Back to Products
          </Link>
        </div>
      </div>
    </main>
  );
}

export default ProductDetails;