import { useDispatch, useSelector } from "react-redux";
import { logout } from "../redux/authSlice";

export default function Profile() {
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();

  const handleLogout = () => {
    dispatch(logout());
  };

  if (!user) return null;

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6 col-lg-5">
          <div className="card shadow-sm text-center">
            <div className="card-body p-5">
              {user.photoURL ? (
                <img
                  src={user.photoURL}
                  alt="Profile"
                  className="rounded-circle mb-3"
                  style={{ width: "100px", height: "100px", objectFit: "cover" }}
                  referrerPolicy="no-referrer"
                />
              ) : (
                <div 
                  className="rounded-circle mb-3 bg-secondary d-inline-flex justify-content-center align-items-center text-white" 
                  style={{ width: "100px", height: "100px", fontSize: "2rem" }}
                >
                  {user.displayName ? user.displayName.charAt(0).toUpperCase() : user.email.charAt(0).toUpperCase()}
                </div>
              )}
              
              <h3 className="mb-1">{user.displayName || "User"}</h3>
              <p className="text-muted mb-4">{user.email}</p>

              <button className="btn btn-danger w-100" onClick={handleLogout}>
                Sign Out
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
