import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import {
  fetchProducts,
} from "../features/products/productsSlice";

import {
  selectFilteredProducts,
} from "../features/products/productsSelectors";

import ProductCard from "../components/ProductCard";
import SearchFilter from "../components/SearchFilter";
import Loading from "../components/Loading";

function Home() {
  const dispatch = useDispatch();

  const products = useSelector(
    selectFilteredProducts
  );

  const status = useSelector(
    (state) => state.products.status
  );

  const error = useSelector(
    (state) => state.products.error
  );

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchProducts());
    }
  }, [dispatch, status]);

  return (
    <main className="container">
      <section className="hero">
        <h1>Welcome to ShopRedux</h1>

        <p>
          Redux Toolkit powered e-commerce
          application
        </p>
      </section>

      <SearchFilter />

      {status === "loading" && <Loading />}

      {status === "failed" && (
        <div className="error">
          <h3>Unable to load products</h3>
          <p>{error}</p>

          <button
            onClick={() =>
              dispatch(fetchProducts())
            }
          >
            Try Again
          </button>
        </div>
      )}

      {status === "succeeded" &&
        products.length === 0 && (
          <div className="empty">
            <h2>No products found</h2>
            <p>
              Try changing your search or filters.
            </p>
          </div>
        )}

      <div className="product-grid">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
          />
        ))}
      </div>
    </main>
  );
}

export default Home;