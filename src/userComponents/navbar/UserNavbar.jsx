import React from "react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import logo from "../../assets/yatrasetu-logo.svg";

export default function UserNavbar() {
  const navigate = useNavigate();

  const userId = localStorage.getItem("userId");
  const role = localStorage.getItem("role");

  function logoutUser()
  {
    localStorage.clear();
    navigate("/login");
  }

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-4 py-3 shadow-sm">
      <Link className="navbar-brand fw-bold fs-4" to="/">
        <img
          src={logo}
          alt="YatraSetu"
          className="me-2"
          style={{ width:"38px", height:"38px" }}
        />
        YatraSetu
      </Link>

      <button
        className="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#userNavbar"
      >
        <span className="navbar-toggler-icon"></span>
      </button>

      <div className="collapse navbar-collapse" id="userNavbar">
        <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-3">
          <li className="nav-item">
            <Link className="nav-link fw-semibold" to="/">
              <i className="bi bi-house-door-fill me-1"></i>
              Home
            </Link>
          </li>

          {
            userId &&
            <>
              <li className="nav-item">
                <Link className="nav-link fw-semibold" to="/bookings">
                  <i className="bi bi-ticket-perforated-fill me-1"></i>
                  My Bookings
                </Link>
              </li>

              <li className="nav-item">
                <Link className="nav-link fw-semibold" to="/profile">
                  <i className="bi bi-person-circle me-1"></i>
                  Profile
                </Link>
              </li>

              {
                role === "ADMIN" &&
                <li className="nav-item">
                  <Link className="nav-link fw-semibold" to="/admin">
                    <i className="bi bi-shield-lock-fill me-1"></i>
                    Admin Panel
                  </Link>
                </li>
              }
            </>
          }

          {
            userId ?
            <li className="nav-item">
              <button
                type="button"
                className="btn btn-outline-light btn-sm rounded-pill px-3"
                onClick={logoutUser}
              >
                <i className="bi bi-box-arrow-right me-1"></i>
                Logout
              </button>
            </li>
            :
            <li className="nav-item d-flex gap-2 mt-3 mt-lg-0">
              <Link
                className="btn btn-outline-light btn-sm rounded-pill px-3"
                to="/login"
              >
                Login
              </Link>

              <Link
                className="btn btn-warning btn-sm rounded-pill px-3 fw-semibold"
                to="/register"
              >
                Register
              </Link>
            </li>
          }
        </ul>
      </div>
    </nav>
  );
}
