import React from "react";
import { useNavigate } from "react-router-dom";

export default function DisplayUserRoutes(props) {

  const routes = props.routesValue;


  const navigate = useNavigate();

  return (


    <div className="container py-5">

      <div className="d-flex justify-content-between align-items-center mb-4">

        <div>

          <h2 className="fw-bold mb-1">
            Available Routes
          </h2>

          <p className="text-secondary mb-0">
            Compare routes and choose your preferred vehicle.
          </p>

        </div>

        <span className="badge bg-dark px-3 py-2">
          {routes.length} Routes
        </span>

      </div>

      {
        routes.length === 0
        ?
        (
          <div className="alert alert-warning text-center">
            No Routes Found
          </div>
        )
        :
        (
          <div className="row g-4">

            {
              routes.map((route) => (
               
                <div
                  className="col-lg-4 col-md-6"
                  key={route.routeId}
                >

                  <div className="card shadow border-0 h-100">

                    <div className="card-header bg-dark text-white">

                      <div className="d-flex justify-content-between">

                        <h5 className="mb-0">
                          {route.routeName}
                        </h5>

                        <span className="badge bg-warning text-dark">
                          {route.distance} KM
                        </span>

                      </div>

                    </div>

                    <div className="card-body">

                      <div className="d-flex justify-content-between mb-3">

                        <div>
                          <small className="text-muted">
                            Source
                          </small>
                          <div className="fw-bold">
                            {route.source}
                          </div>
                        </div>

                        <div>
                          <small className="text-muted">
                            Destination
                          </small>
                          <div className="fw-bold">
                            {route.destination}
                          </div>
                        </div>

                      </div>

                      <div className="row text-center mb-3">

                        <div className="col-6">

                          <div className="border rounded p-2">

                            <small className="text-muted">
                              Departure
                            </small>

                            <div>
                              {route.sourceTime}
                            </div>

                          </div>

                        </div>

                        <div className="col-6">

                          <div className="border rounded p-2">

                            <small className="text-muted">
                              Arrival
                            </small>

                            <div>
                              {route.destinationTime}
                            </div>

                          </div>

                        </div>

                      </div>

                      <div className="alert alert-light border">

                        <i className="bi bi-geo-alt-fill text-danger me-2"></i>

                        {
                          route.intermediateStops ||
                          "No Intermediate Stops"
                        }

                      </div>

                      <h6 className="fw-bold mb-3">
                        Available Vehicles
                      </h6>

                      {
                        !route.vehicles ||
                        route.vehicles.length === 0
                        ?
                        (
                          <div className="alert alert-secondary text-center">
                            No Vehicles Assigned
                          </div>
                        )
                        :
                        (
                          route.vehicles.map((vehicle) => (

                            <div
                              key={vehicle.vehicleId}
                              className="border rounded p-3 mb-3 bg-light"
                            >

                              <div className="d-flex justify-content-between">

                                <div>

                                  <div className="fw-bold">
                                    {vehicle.vehicleName}
                                  </div>

                                  <small>
                                    {vehicle.vehicleType}
                                  </small>

                                </div>

                                <span className="badge bg-success">
                                  {vehicle.status}
                                </span>

                              </div>

                              <hr />

                              <div className="row text-center mb-3">

                                <div className="col-4">

                                  <small className="text-muted">
                                    Seats
                                  </small>

                                  <div className="fw-bold">
                                    {vehicle.capacity}
                                  </div>

                                </div>

                                <div className="col-4">

                                  <small className="text-muted">
                                    Fare
                                  </small>

                                  <div className="fw-bold text-success">
                                    Rs. {vehicle.fare}
                                  </div>

                                </div>

                                <div className="col-4">

                                  <small className="text-muted">
                                    Type
                                  </small>

                                  <div className="fw-bold">
                                    {vehicle.vehicleType}
                                  </div>

                                </div>

                              </div>

                              <div className="alert alert-light border py-2 mb-3">
                                <strong>Trip Date:</strong> {vehicle.tripDate}
                              </div>

                              <button
                                type="button"
                                className="btn btn-warning w-100 fw-semibold"
                                onClick={() =>
                                  navigate(
                                    "/booking",
                                    {
                                      state: {
                                        route: route,
                                        vehicle: vehicle
                                      }
                                    }
                                  )
                                }
                              >
                                Book Seats
                              </button>

                            </div>

                          ))
                        )
                      }

                    </div>

                  </div>

                </div>

              ))
            }

          </div>
        )
      }

    </div>
  );
}
