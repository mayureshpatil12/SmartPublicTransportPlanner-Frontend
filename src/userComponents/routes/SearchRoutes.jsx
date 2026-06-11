import React from "react";

export default function SearchRoutes(props) {
  return (
    <div className="bg-dark text-white py-5">
      <div className="container">
        <div className="row align-items-center g-4">
          <div className="col-lg-5">
            <span className="badge bg-warning text-dark px-3 py-2 mb-3">
              Public Transport Routes
            </span>
            <h1 className="fw-bold mb-3">Find your next city ride</h1>
            <p className="text-white-50 mb-0">
              Search routes by source and destination, then check timing,
              distance, stops, and available vehicles.
            </p>
          </div>

          <div className="col-lg-7">
            <form
              className="bg-white rounded shadow p-3 row g-3"
              onSubmit={props.onSearchRoutes}
            >
              <div className="col-md-5">
                <label className="form-label text-dark fw-semibold">
                  Source
                </label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Enter source"
                  value={props.source}
                  onChange={(event) => props.setSource(event.target.value)}
                />
              </div>

              <div className="col-md-5">
                <label className="form-label text-dark fw-semibold">
                  Destination
                </label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Enter destination"
                  value={props.destination}
                  onChange={(event) => props.setDestination(event.target.value)}
                />
              </div>

              <div className="col-md-2 d-grid align-items-end">
                <button className="btn btn-warning fw-semibold">
                  <i className="bi bi-search me-2"></i>
                  Search
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
