import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";

export default function RouteFilterNavbar(props) {
  let [source, setSource] = useState("");
  let [destination, setDestination] = useState("");
  let [vehicleType, setVehicleType] = useState("All");
  let [loader, setLoader] = useState(false);

  function clearFilters() {
    setSource("");
    setDestination("");
    setVehicleType("All");
    toast.info("Filters cleared");
  }

  useEffect(() => {
    setLoader(true);

    const timer = setTimeout(() => {
      props.onFilterRoutes(source, destination, vehicleType);
      setLoader(false);
    }, 500);

    return () => clearTimeout(timer);
  }, [source, destination, vehicleType]);

  return (
    <div className="bg-dark text-white py-4 shadow-sm">
      <div className="container">
        <div className="mb-3">
          <div>
            <span className="badge bg-warning text-dark px-3 py-2 mb-2">
              Route Finder
            </span>

            <h2 className="fw-bold mb-1">
              Find your next city ride
            </h2>

            <p className="text-white-50 mb-0">
              Search, filter, and sort routes added by admin.
            </p>
          </div>
        </div>

        <form className="bg-white rounded shadow p-3" noValidate>
          <div className="row g-3 align-items-end">

            {/* SOURCE */}
            <div className="col-lg-3 col-md-6">
              <label className="form-label text-dark fw-semibold">
                Source
              </label>

              <div style={{ position: "relative" }}>
                <input
                  type="text"
                  className="form-control"
                  list="sourceSuggestions"
                  placeholder="Type source"
                  value={source}
                  onChange={(event) => {
                    setSource(event.target.value);
                  }}
                />

                {loader && source.trim() !== "" && (
                  <span
                    style={{
                      position: "absolute",
                      right: "12px",
                      top: "50%",
                      transform: "translateY(-50%)",
                      fontSize: "16px",
                      opacity: 0.9
                    }}
                  >
                    📍
                  </span>
                )}
              </div>
            </div>

            {/* DESTINATION */}
            <div className="col-lg-3 col-md-6">
              <label className="form-label text-dark fw-semibold">
                Destination
              </label>

              <div style={{ position: "relative" }}>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Type destination"
                  value={destination}
                  onChange={(event) => {
                    setDestination(event.target.value);
                  }}
                />

                {loader && destination.trim() !== "" && (
                  <span
                    style={{
                      position: "absolute",
                      right: "12px",
                      top: "50%",
                      transform: "translateY(-50%)",
                      fontSize: "16px",
                      opacity: 0.9
                    }}
                  >
                    🎯
                  </span>
                )}
              </div>
            </div>

            {/* VEHICLE TYPE */}
            <div className="col-lg-2 col-md-6">
              <label className="form-label text-dark fw-semibold">
                Vehicle Type
              </label>

              <select
                className="form-select"
                value={vehicleType}
                onChange={(event) =>
                  setVehicleType(event.target.value)
                }
              >
                <option value="All">All Types</option>
                <option value="AC">AC</option>
                <option value="NON_AC">NON AC</option>
                <option value="SLEEPER">Sleeper</option>
                <option value="SEMI_SLEEPER">Semi Sleeper</option>
                <option value="LUXURY">Luxury</option>
              </select>
            </div>

            {/* CLEAR BUTTON */}
            <div className="col-lg-1 col-md-6 d-grid">
              <button
                type="button"
                className="btn btn-warning fw-semibold"
                onClick={clearFilters}
              >
                <i className="bi bi-arrow-counterclockwise"></i>
              </button>
            </div>

          </div>
        </form>
      </div>
    </div>
  );
}