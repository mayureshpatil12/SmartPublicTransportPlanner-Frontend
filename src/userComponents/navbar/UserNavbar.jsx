import React from "react";
import { Link } from "react-router-dom";

export default function UserNavbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-4 py-3 shadow">
      <Link className="navbar-brand fw-bold fs-4" to="/">
        <i className="bi bi-bus-front-fill text-warning me-2"></i>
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
        <ul className="navbar-nav ms-auto gap-lg-3">
          <li className="nav-item">
            <Link className="nav-link fw-semibold" to="/">
              <i className="bi bi-house-door-fill me-1"></i>
              Home
            </Link>
          </li>

          <li className="nav-item">
            <Link className="nav-link fw-semibold" to="/routes">
              <i className="bi bi-map-fill me-1"></i>
              Routes
            </Link>
          </li>

          <li className="nav-item">
            <Link className="nav-link fw-semibold" to="/admin">
              <i className="bi bi-shield-lock-fill me-1"></i>
              Admin
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}
