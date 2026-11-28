import { useDispatch, useSelector } from "react-redux";

import {
  setSearch,
  setCategory,
  setSort,
  setMaxPrice,
  clearFilters,
} from "../features/products/productsSlice";

import {
  selectCategories,
} from "../features/products/productsSelectors";

function SearchFilter() {
  const dispatch = useDispatch();

  const filters = useSelector(
    (state) => state.products
  );

  const categories = useSelector(
    selectCategories
  );

  return (
    <div className="filters">
      <input
        type="text"
        placeholder="Search products..."
        value={filters.search}
        onChange={(e) =>
          dispatch(setSearch(e.target.value))
        }
      />

      <select
        value={filters.category}
        onChange={(e) =>
          dispatch(setCategory(e.target.value))
        }
      >
        {categories.map((category) => (
          <option
            key={category}
            value={category}
          >
            {category === "all"
              ? "All Categories"
              : category}
          </option>
        ))}
      </select>

      <select
        value={filters.sort}
        onChange={(e) =>
          dispatch(setSort(e.target.value))
        }
      >
        <option value="default">
          Sort By
        </option>

        <option value="price-low">
          Price: Low to High
        </option>

        <option value="price-high">
          Price: High to Low
        </option>

        <option value="name">
          Name
        </option>

        <option value="rating">
          Rating
        </option>
      </select>

      <select
        value={filters.maxPrice}
        onChange={(e) =>
          dispatch(setMaxPrice(e.target.value))
        }
      >
        <option value="1000">
          Any Price
        </option>

        <option value="25">
          Under $25
        </option>

        <option value="50">
          Under $50
        </option>

        <option value="100">
          Under $100
        </option>
      </select>

      <button
        className="clear-button"
        onClick={() =>
          dispatch(clearFilters())
        }
      >
        Clear
      </button>
    </div>
  );
}

export default SearchFilter;