import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Navigate, useNavigate } from "react-router-dom";

import {
  loginUser,
} from "../features/auth/authSlice";

function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const user = useSelector(
    (state) => state.auth.user
  );

  const status = useSelector(
    (state) => state.auth.status
  );

  const error = useSelector(
    (state) => state.auth.error
  );

  const [email, setEmail] = useState(
    "admin@example.com"
  );

  const [password, setPassword] =
    useState("123456");

  if (user) {
    return <Navigate to="/" replace />;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();

    const result = await dispatch(
      loginUser({
        email,
        password,
      })
    );

    if (loginUser.fulfilled.match(result)) {
      navigate("/orders");
    }
  };

  return (
    <main className="auth-page">
      <form
        className="auth-card"
        onSubmit={handleSubmit}
      >
        <h1>Login</h1>

        <p className="hint">
          Demo: admin@example.com / 123456
        </p>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
          required
        />

        {error && (
          <div className="error-text">
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={status === "loading"}
        >
          {status === "loading"
            ? "Logging in..."
            : "Login"}
        </button>
      </form>
    </main>
  );
}

export default Login;