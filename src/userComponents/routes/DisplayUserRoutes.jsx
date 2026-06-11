import React from "react";
import { useNavigate } from "react-router-dom";

export default function DisplayUserRoutes(props) {
  let routes = props.routesValue;

  const navigate = useNavigate();

  return (
    <div className="container py-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold mb-1">Available Routes</h2>
          <p className="text-secondary mb-0">
            Compare timing, distance, stops, and vehicle availability.
          </p>
        </div>
        <span className="badge bg-dark px-3 py-2">
          {routes.length} routes
        </span>
      </div>

      {routes.length === 0 ? (
        <div className="alert alert-warning text-center">
          No routes found
        </div>
      ) : (
        <div className="row g-4">
          {routes.map((route) => {
            return (
              <div className="col-lg-4 col-md-6" key={route.routeId}>
                <div className="card border-0 shadow h-100 overflow-hidden">
                  <div className="card-header bg-dark text-white py-3">
                    <div className="d-flex justify-content-between align-items-center">
                      <h5 className="mb-0 fw-bold">
                        <i className="bi bi-sign-turn-right-fill me-2"></i>
                        {route.routeName}
                      </h5>
                      <span className="badge bg-warning text-dark">
                        {route.distance} KM
                      </span>
                    </div>
                  </div>

                  <div className="card-body">
                    <div className="d-flex align-items-center justify-content-between mb-4">
                      <div>
                        <div className="text-secondary small">From</div>
                        <div className="fw-bold">{route.source}</div>
                      </div>
                      <i className="bi bi-arrow-right-circle-fill fs-3 text-warning"></i>
                      <div className="text-end">
                        <div className="text-secondary small">To</div>
                        <div className="fw-bold">{route.destination}</div>
                      </div>
                    </div>

                    <div className="row text-center mb-3">
                      <div className="col-6">
                        <div className="border rounded p-2">
                          <div className="text-secondary small">Departure</div>
                          <div className="fw-semibold">{route.sourceTime}</div>
                        </div>
                      </div>
                      <div className="col-6">
                        <div className="border rounded p-2">
                          <div className="text-secondary small">Arrival</div>
                          <div className="fw-semibold">
                            {route.destinationTime}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="alert alert-light border mb-3">
                      <i className="bi bi-geo-alt-fill text-danger me-2"></i>
                      {route.intermediateStops || "No intermediate stops"}
                    </div>

                    <h6 className="fw-bold">
                      <i className="bi bi-bus-front-fill text-warning me-2"></i>
                      Available Vehicles
                    </h6>

                    {!route.vehicles || route.vehicles.length === 0 ? (
                      <div className="alert alert-light border text-center">
                        No vehicles assigned
                      </div>
                    ) : (
                      route.vehicles.map((vehicle) => {
                        return (
                          <div
                            className="border rounded p-3 mb-2 bg-light"
                            key={vehicle.vehicleId}
                          >
                            <div className="d-flex justify-content-between">
                              <div className="fw-semibold">
                                {vehicle.vehicleName}
                              </div>
                              <span className="badge bg-success">
                                {vehicle.status}
                              </span>
                            </div>
                            <small>
                              {vehicle.vehicleType} | Seats: {vehicle.capacity}
                            </small>
                          </div>
                        );
                      })
                    )}
                    <div>
                      <button
                          type="button" class="btn btn-outline-warning w-100"
                          onClick={() => navigate("/booking")}
                        >
                          Book Seats
                        </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
