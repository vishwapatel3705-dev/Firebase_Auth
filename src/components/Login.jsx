import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { loginWithGoogle, loginWithEmail, clearError } from "../redux/authSlice";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user, isLoading, error } = useSelector((state) => state.auth);

  useEffect(() => {
    // If user is logged in, redirect to profile
    if (user) {
      navigate("/");
    }
  }, [user, navigate]);

  useEffect(() => {
    // Clear errors when unmounting
    return () => {
      dispatch(clearError());
    };
  }, [dispatch]);

  const handleEmailLogin = (e) => {
    e.preventDefault();
    if (email && password) {
      dispatch(loginWithEmail({ email, password }));
    }
  };

  const handleGoogleLogin = () => {
    dispatch(loginWithGoogle());
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6 col-lg-5">
          <div className="card shadow-sm">
            <div className="card-body p-4">
              <h2 className="text-center mb-4">Login</h2>

              {error && <div className="alert alert-danger">{error}</div>}

              <form onSubmit={handleEmailLogin}>
                <div className="mb-3">
                  <label className="form-label">Email address</label>
                  <input
                    type="email"
                    className="form-control"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">Password</label>
                  <input
                    type="password"
                    className="form-control"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>
                <button
                  type="submit"
                  className="btn btn-primary w-100 mb-3"
                  disabled={isLoading}
                >
                  {isLoading ? "Logging in..." : "Login with Email"}
                </button>
              </form>

              <div className="text-center mb-3 text-muted">OR</div>

              <button
                className="btn btn-outline-dark w-100 mb-3 d-flex align-items-center justify-content-center"
                onClick={handleGoogleLogin}
                disabled={isLoading}
              >
                <img
                  src="https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg"
                  alt="Google logo"
                  style={{ width: "20px", marginRight: "10px" }}
                />
                Sign in with Google
              </button>

              <div className="text-center mt-4">
                Don't have an account? <Link to="/signup">Register here</Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
