import React from "react";
import { Link } from "react-router-dom";

export default function DisplayRoutes({
  routes,
  onDeleteRoute,
  pageType,
}) {

  let isViewRoutesPage = pageType === "view-routes";
  function hasAssignedVehicles(route) {
    return route.vehicles && route.vehicles.length > 0;
  }

  return (

    <div className="container mt-4">

      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">

        <h2 className="fw-bold">

          <i className="bi bi-map-fill me-2 text-primary"></i>

          {isViewRoutesPage ? "View Routes" : "Dashboard"}

        </h2>

      </div>

      {/* No Routes */}
      {!routes || routes.length === 0 ? (

        <div className="alert alert-warning text-center">

          {isViewRoutesPage
            ? "No routes found"
            : "No routes with assigned vehicles found"}

        </div>

      ) : (

        <div className="row">

          {routes.map((route) => (

            <div
              className="col-lg-6 mb-4"
              key={route.routeId}
            >

              <div className="card shadow border-0 h-100">

                {/* Card Header */}
                <div className="card-header bg-dark text-white">

                  <div className="d-flex justify-content-between align-items-center">

                    <h5 className="mb-0">

                      <i className="bi bi-sign-turn-right-fill me-2"></i>

                      {route.routeName}

                    </h5>

                    <span className="badge bg-warning text-dark">

                      {route.distance} KM

                    </span>

                  </div>

                </div>

                {/* Card Body */}
                <div className="card-body">

                  {/* Route Details */}
                  <div className="mb-3">

                    <p className="mb-2">

                      <strong>Source:</strong>{" "}

                      {route.source}

                    </p>

                    <p className="mb-2">

                      <strong>Destination:</strong>{" "}

                      {route.destination}

                    </p>

                    <p className="mb-2">

                      <strong>Source Time:</strong>{" "}

                      {route.sourceTime}

                    </p>

                    <p className="mb-2">

                      <strong>Destination Time:</strong>{" "}

                      {route.destinationTime}

                    </p>

                    <p className="mb-0">

                      <strong>Intermediate Stops:</strong>{" "}

                      {route.intermediateStops}

                    </p>

                  </div>

                  <hr />

                    <div className="d-flex gap-2">

                        {/* Update Button */}
                        <Link
                            className="btn btn-warning flex-fill"
                            to={`/admin/update-route/${route.routeId}`}
                        >

                            <i className="bi bi-pencil-square me-2"></i>

                            Update

                        </Link>

                        {isViewRoutesPage && (
                        <>
                        {/* Delete Button */}
                        <button
                            className={`btn flex-fill ${
                              hasAssignedVehicles(route)
                                ? "btn-secondary"
                                : "btn-danger"
                            }`}
                            disabled={hasAssignedVehicles(route)}
                            onClick={() => onDeleteRoute(route.routeId)}
                        >

                            <i className="bi bi-trash-fill me-2"></i>

                            {hasAssignedVehicles(route)
                              ? "Vehicle Assigned"
                              : "Delete"}

                        </button>
                        </>
                        )}

                    </div>

                    <hr/>

                  {!isViewRoutesPage && (
                    <>
                      {/* Assigned Vehicles */}
                      <h6 className="fw-bold mb-3">

                        <i className="bi bi-bus-front-fill me-2 text-success"></i>

                        Assigned Vehicles

                      </h6>

                      {/* No Vehicles */}
                      {!route.vehicles ||
                      route.vehicles.length === 0 ? (

                        <div className="alert alert-light border text-center">

                          No Vehicles Assigned

                        </div>

                      ) : (

                        <div className="table-responsive">

                          <table className="table table-bordered align-middle">

                            <thead className="table-dark">

                              <tr>

                                <th>Vehicle</th>

                                <th>Type</th>

                                <th>Trip Date</th>

                                <th>Fare</th>

                                <th>Status</th>

                              </tr>

                            </thead>

                            <tbody>

                              {route.vehicles.map((vehicle) => (

                                <tr key={vehicle.vehicleId}>

                                  <td>

                                    {vehicle.vehicleName}

                                  </td>

                                  <td>

                                    <span className="badge bg-primary">

                                      {vehicle.vehicleType}

                                    </span>

                                  </td>

                                  <td>

                                    {vehicle.tripDate}

                                  </td>

                                  <td>

                                    Rs. {vehicle.fare}

                                  </td>

                                  <td>

                                    <span
                                      className={`badge ${
                                        vehicle.status === "ACTIVE"
                                          ? "bg-success"
                                          : vehicle.status === "INACTIVE"
                                          ? "bg-secondary"
                                          : "bg-danger"
                                      }`}
                                    >

                                      {vehicle.status}

                                    </span>

                                  </td>

                                </tr>

                              ))}

                            </tbody>

                          </table>

                        </div>

                      )}
                    </>
                  )}

                </div>

              </div>

            </div>

          ))}

        </div>

      )}

    </div>

  );
}
