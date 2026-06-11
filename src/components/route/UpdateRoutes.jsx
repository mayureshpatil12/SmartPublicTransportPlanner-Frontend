import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";

export default function UpdateRoutes() {
  let urlParams = useParams();
  let { register, handleSubmit, formState } = useForm();
  let [route, setRoute] = useState(null);
  let navigateTo = useNavigate();

  async function collectFormData(formData) {
    let response = await fetch(
      `http://localhost:8080/api/v1/admin/routes/${urlParams.routeId}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      }
    );

    if (response.status === 200) {
      toast.success("Route Updated Successfully");
      navigateTo("/admin/routes", { replace: true });
    } else {
      toast.error("Route not updated!");
    }
  }

  useEffect(() => {
    async function fetchRoute() {
      let response = await fetch(
        `http://localhost:8080/api/v1/admin/routes/${urlParams.routeId}`
      );
      let responseObject = await response.json();
      setRoute(responseObject.data);
    }

    fetchRoute();
  }, [urlParams.routeId]);

  return (
    <div className="container mt-4">
      {route === null ? (
        <h2 className="text-center">Loading...</h2>
      ) : (
        <div className="card shadow border-0">
          <div className="card-header bg-dark text-white">
            <h3 className="mb-0">
              <i className="bi bi-pencil-square me-2"></i>
              Update Route
            </h3>
          </div>

          <div className="card-body">
            <form onSubmit={handleSubmit(collectFormData)} noValidate>
              <div className="mb-3">
                <label className="form-label fw-semibold">Route Name</label>
                <input
                  type="text"
                  defaultValue={route.routeName}
                  className={`form-control ${
                    formState.errors.routeName ? "is-invalid" : ""
                  }`}
                  {...register("routeName", {
                    required: {
                      value: true,
                      message: "Route name is required",
                    },
                  })}
                />
                <div style={{ minHeight: "20px" }}>
                  {formState.errors.routeName && (
                    <div className="invalid-feedback d-block">
                      {formState.errors.routeName.message}
                    </div>
                  )}
                </div>
              </div>

              <div className="row">
                <div className="mb-3 col-md-6">
                  <label className="form-label fw-semibold">Source</label>
                  <input
                    type="text"
                    defaultValue={route.source}
                    className={`form-control ${
                      formState.errors.source ? "is-invalid" : ""
                    }`}
                    {...register("source", {
                      required: {
                        value: true,
                        message: "Source is required",
                      },
                    })}
                  />
                  <div style={{ minHeight: "20px" }}>
                    {formState.errors.source && (
                      <div className="invalid-feedback d-block">
                        {formState.errors.source.message}
                      </div>
                    )}
                  </div>
                </div>

                <div className="mb-3 col-md-6">
                  <label className="form-label fw-semibold">Destination</label>
                  <input
                    type="text"
                    defaultValue={route.destination}
                    className={`form-control ${
                      formState.errors.destination ? "is-invalid" : ""
                    }`}
                    {...register("destination", {
                      required: {
                        value: true,
                        message: "Destination is required",
                      },
                    })}
                  />
                  <div style={{ minHeight: "20px" }}>
                    {formState.errors.destination && (
                      <div className="invalid-feedback d-block">
                        {formState.errors.destination.message}
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div className="row">
                <div className="mb-3 col-md-6">
                  <label className="form-label fw-semibold">Source Time</label>
                  <input
                    type="time"
                    defaultValue={route.sourceTime}
                    className={`form-control ${
                      formState.errors.sourceTime ? "is-invalid" : ""
                    }`}
                    {...register("sourceTime", {
                      required: {
                        value: true,
                        message: "Source time required",
                      },
                    })}
                  />
                  <div style={{ minHeight: "20px" }}>
                    {formState.errors.sourceTime && (
                      <div className="invalid-feedback d-block">
                        {formState.errors.sourceTime.message}
                      </div>
                    )}
                  </div>
                </div>

                <div className="mb-3 col-md-6">
                  <label className="form-label fw-semibold">
                    Destination Time
                  </label>
                  <input
                    type="time"
                    defaultValue={route.destinationTime}
                    className={`form-control ${
                      formState.errors.destinationTime ? "is-invalid" : ""
                    }`}
                    {...register("destinationTime", {
                      required: {
                        value: true,
                        message: "Destination time required",
                      },
                    })}
                  />
                  <div style={{ minHeight: "20px" }}>
                    {formState.errors.destinationTime && (
                      <div className="invalid-feedback d-block">
                        {formState.errors.destinationTime.message}
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div className="mb-3">
                <label className="form-label fw-semibold">
                  Intermediate Stops
                </label>
                <input
                  type="text"
                  defaultValue={route.intermediateStops}
                  className="form-control"
                  {...register("intermediateStops")}
                />
              </div>

              <div className="mb-3">
                <label className="form-label fw-semibold">Distance (KM)</label>
                <input
                  type="number"
                  defaultValue={route.distance}
                  className={`form-control ${
                    formState.errors.distance ? "is-invalid" : ""
                  }`}
                  {...register("distance", {
                    required: {
                      value: true,
                      message: "Distance required",
                    },
                  })}
                />
                <div style={{ minHeight: "20px" }}>
                  {formState.errors.distance && (
                    <div className="invalid-feedback d-block">
                      {formState.errors.distance.message}
                    </div>
                  )}
                </div>
              </div>

              <button className="btn btn-dark w-100">
                <i className="bi bi-pencil-square me-2"></i>
                Update Route
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
