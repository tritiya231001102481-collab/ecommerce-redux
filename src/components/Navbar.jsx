import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import { logout } from "../features/auth/authSlice";
import { selectCartCount } from "../features/cart/cartSelectors";

function Navbar() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const user = useSelector(
    (state) => state.auth.user
  );

  const cartCount = useSelector(selectCartCount);

  const handleLogout = () => {
    dispatch(logout());
    navigate("/");
  };

  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        ShopRedux
      </Link>

      <div className="nav-links">
        <Link to="/">Products</Link>

        <Link to="/cart">
          Cart ({cartCount})
        </Link>

        {user && (
          <Link to="/orders">
            Orders
          </Link>
        )}

        {user ? (
          <>
            <span className="welcome">
              Hi, {user.name}
            </span>

            <button
              onClick={handleLogout}
              className="nav-button"
            >
              Logout
            </button>
          </>
        ) : (
          <Link to="/login">
            Login
          </Link>
        )}
      </div>
    </nav>
  );
}

export default Navbar;