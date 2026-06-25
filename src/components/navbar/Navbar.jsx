import { Link, useNavigate } from "react-router-dom";
import logo from "../../assets/yatrasetu-logo.svg";

function Navbar() {
  const navigate = useNavigate();

  function logoutAdmin()
  {
    localStorage.clear();
    navigate("/login");
  }

  return (

    <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm px-4 py-3">

      {/* Logo */}
      <Link className="navbar-brand fw-bold fs-4" to="/admin">

        <img
          src={logo}
          alt="YatraSetu"
          className="me-2"
          style={{ width:"38px", height:"38px" }}
        />

        Smart Transport Admin

      </Link>

      {/* Toggle */}
      <button
        className="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#navbarContent"
      >
        <span className="navbar-toggler-icon"></span>
      </button>

      {/* Navbar Content */}
      <div
        className="collapse navbar-collapse"
        id="navbarContent"
      >

        <ul className="navbar-nav ms-auto gap-lg-3">

          {/* Dashboard */}
          <li className="nav-item">

            <Link
              className="nav-link fw-semibold"
              to="/admin"
            >

              <i className="bi bi-speedometer2 me-1"></i>

              Dashboard

            </Link>

          </li>

          {/* Add Route */}
          <li className="nav-item">

            <Link
              className="nav-link fw-semibold"
              to="/admin/add-route"
            >

              <i className="bi bi-sign-turn-right-fill me-1"></i>

              Add Route

            </Link>

          </li>

          {/* View Routes */}
          <li className="nav-item">

            <Link
              className="nav-link fw-semibold"
              to="/admin/routes"
            >

              <i className="bi bi-map-fill me-1"></i>

              View Routes

            </Link>

          </li>

          {/* Add Vehicle */}
          <li className="nav-item">

            <Link
              className="nav-link fw-semibold"
              to="/admin/add-vehicle"
            >

              <i className="bi bi-bus-front me-1"></i>

              Add Vehicle

            </Link>

          </li>

          <li className="nav-item">

            <Link
              className="nav-link fw-semibold"
              to="/admin/bookings"
            >

              <i className="bi bi-ticket-perforated-fill me-1"></i>

              Bookings

            </Link>

          </li>

          <li className="nav-item">

            <Link
              className="nav-link fw-semibold"
              to="/admin/reports"
            >

              <i className="bi bi-flag-fill me-1"></i>

              Reports

            </Link>

          </li>

          <li className="nav-item">

            <Link
              className="btn btn-outline-light btn-sm rounded-pill px-3 mt-1 mt-lg-0"
              to="/"
            >

              <i className="bi bi-person-fill me-1"></i>

              User Panel

            </Link>

          </li>

          <li className="nav-item">

            <button
              type="button"
              className="btn btn-warning btn-sm rounded-pill px-3 fw-semibold mt-1 mt-lg-0"
              onClick={logoutAdmin}
            >

              <i className="bi bi-box-arrow-right me-1"></i>

              Logout

            </button>

          </li>

        </ul>

      </div>

    </nav>

  );
}

export default Navbar;
