import { useDispatch } from "react-redux";
import { Link } from "react-router-dom";

import { addToCart } from "../features/cart/cartSlice";

function ProductCard({ product }) {
  const dispatch = useDispatch();

  return (
    <div className="product-card">
      <Link to={`/products/${product.id}`}>
        <img
          src={product.image}
          alt={product.title}
        />
      </Link>

      <div className="product-content">
        <p className="category">
          {product.category}
        </p>

        <h3>{product.title}</h3>

        <div className="rating">
          ⭐ {product.rating?.rate || 0}
        </div>

        <div className="product-bottom">
          <strong>
            ${product.price.toFixed(2)}
          </strong>

          <button
            onClick={() =>
              dispatch(addToCart(product))
            }
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;