import { Link } from "react-router-dom";

function Navbar() {

  return (

    <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm px-4 py-3">

      {/* Logo */}
      <Link className="navbar-brand fw-bold fs-4" to="/admin">

        <i className="bi bi-bus-front-fill text-warning me-2"></i>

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

        </ul>

      </div>

    </nav>

  );
}

export default Navbar;