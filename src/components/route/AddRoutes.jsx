import React from 'react'
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

export default function AddRoutes() {

  const { register, handleSubmit, formState } = useForm();

  const navigateTo = useNavigate();

  async function collectFormData(formData) {

    console.log(formData);

    let response = await fetch("http://localhost:8080/api/v1/admin/routes", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    });

    let responseObject = await response.json();

    console.log(responseObject);

    if (response.status === 201 || response.status === 200) {
      toast.success("Route Added Successfully!");
      navigateTo("/admin/routes", { replace: true });
    } else {
      toast.error("Route not added!");
    }
  }

  return (
    <div className="container mt-4">

      <div className="card shadow border-0">
    
        <div className="card-header bg-dark text-white">
          <h3 className="mb-0">
            <i className="bi bi-sign-turn-right-fill me-2"></i>
            Add Route
          </h3>
        </div>

        <div className="card-body">

          <form onSubmit={handleSubmit(collectFormData)} noValidate>

            {/* Route Name */}
            <div className="mb-3">
              <label className="form-label fw-semibold">
                Route Name
              </label>

              <input
                type="text"
                className={`form-control ${
                  formState.errors.routeName ? "is-invalid" : ""
                }`}
                placeholder="Enter route name"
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

            {/* Source & Destination */}
            <div className="row">

              <div className="mb-3 col-md-6">
                <label className="form-label fw-semibold">
                  Source
                </label>

                <input
                  type="text"
                  className={`form-control ${
                    formState.errors.source ? "is-invalid" : ""
                  }`}
                  placeholder="Enter source"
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
                <label className="form-label fw-semibold">
                  Destination
                </label>

                <input
                  type="text"
                  className={`form-control ${
                    formState.errors.destination ? "is-invalid" : ""
                  }`}
                  placeholder="Enter destination"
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

            {/* Time */}
            <div className="row">

              <div className="mb-3 col-md-6">
                <label className="form-label fw-semibold">
                  Source Time
                </label>

                <input
                  type="time"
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

            {/* Stops & Distance */}
            <div className="mb-3">
              <label className="form-label fw-semibold">
                Intermediate Stops
              </label>

              <input
                type="text"
                className="form-control"
                placeholder="Thane, Dadar, Andheri"
                {...register("intermediateStops")}
              />
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold">
                Distance (KM)
              </label>

              <input
                type="number"
                className={`form-control ${
                  formState.errors.distance ? "is-invalid" : ""
                }`}
                placeholder="Enter distance"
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
              <i className="bi bi-plus-circle me-2"></i>
              Add Route
            </button>

          </form>

        </div>
      </div>
    </div>
  );
}
