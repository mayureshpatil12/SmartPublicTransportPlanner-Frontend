import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

export default function AddVehicle() {

  const { register, handleSubmit, formState } = useForm();

  const [routes, setRoutes] = useState([]);
  const [loadingRoutes, setLoadingRoutes] = useState(true);

  const navigateTo = useNavigate();

  async function collectFormData(formData) {

    let vehicleObject = {
      vehicleName: formData.vehicleName,
      vehicleNumber: formData.vehicleNumber,
      vehicleType: formData.vehicleType,
      capacity: Number(formData.capacity),
      fare: Number(formData.farePerSeat),
      status: formData.status,
      tripDate: formData.tripDate,

      route: {
        routeId: Number(formData.routeId)
      }
    };

    console.log(vehicleObject);

    let response = await fetch(
      "http://localhost:8080/api/v1/admin/vehicles",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(vehicleObject)
      }
    );

    let responseObject = await response.json();

    console.log(responseObject);

    if (response.status === 201 || response.status === 200) {
      toast.success("Vehicle Added Successfully!");
      navigateTo("/admin");
    }
    else {
      toast.error("Vehicle not added!");
    }
  }

  useEffect(() => {

    async function fetchRoutes() {

      try {

        let response = await fetch(
          "http://localhost:8080/api/v1/admin/routes"
        );

        let responseObject = await response.json();

        setRoutes(responseObject.data || []);
      }
      catch (error) {
        console.log(error);
        toast.error("Failed to load routes");
      }
      finally {
        setLoadingRoutes(false);
      }
    }

    fetchRoutes();

  }, []);

  return (

    <div
      className="container mt-4"
      style={{ maxWidth: "900px" }}
    >

      <div className="card shadow border-0">

        {/* Header */}
        <div className="card-header bg-dark text-white py-3">

          <h3 className="mb-0">
            <i className="bi bi-bus-front-fill me-2"></i>
            Add Vehicle
          </h3>

        </div>

        {/* Body */}
        <div className="card-body p-4">

          <form
            onSubmit={handleSubmit(collectFormData)}
            noValidate
          >

            {/* Vehicle Name + Number */}
            <div className="row">

              <div className="col-md-6">

                <label className="form-label fw-semibold">
                  Vehicle Name
                </label>

                <input
                  type="text"
                  className={`form-control ${
                    formState.errors.vehicleName
                      ? "is-invalid"
                      : ""
                  }`}
                  placeholder="Shivneri Express"
                  {...register("vehicleName", {
                    required: {
                      value: true,
                      message: "Vehicle name required"
                    }
                  })}
                />

                <div style={{ minHeight: "20px" }}>
                  {formState.errors.vehicleName &&
                    <div className="invalid-feedback d-block">
                      {formState.errors.vehicleName.message}
                    </div>
                  }
                </div>

              </div>

              <div className="col-md-6">

                <label className="form-label fw-semibold">
                  Vehicle Number
                </label>

                <input
                  type="text"
                  className={`form-control ${
                    formState.errors.vehicleNumber
                      ? "is-invalid"
                      : ""
                  }`}
                  placeholder="MH-04-AB-1234"
                  {...register("vehicleNumber", {
                    required: {
                      value: true,
                      message: "Vehicle number required"
                    }
                  })}
                />

                <div style={{ minHeight: "20px" }}>
                  {formState.errors.vehicleNumber &&
                    <div className="invalid-feedback d-block">
                      {formState.errors.vehicleNumber.message}
                    </div>
                  }
                </div>

              </div>

            </div>

            {/* Vehicle Type + Capacity */}
            <div className="row mt-2">

              <div className="col-md-6">

                <label className="form-label fw-semibold">
                  Vehicle Type
                </label>

                <select
                  className={`form-select ${
                    formState.errors.vehicleType
                      ? "is-invalid"
                      : ""
                  }`}
                  {...register("vehicleType", {
                    required: {
                      value: true,
                      message: "Please select vehicle type"
                    }
                  })}
                >
                  <option value="">
                    Select Vehicle Type
                  </option>

                  <option value="AC">AC</option>
                  <option value="NON_AC">NON AC</option>
                  <option value="SLEEPER">Sleeper</option>
                  <option value="SEMI_SLEEPER">
                    Semi Sleeper
                  </option>
                </select>

                <div style={{ minHeight: "20px" }}>
                  {formState.errors.vehicleType &&
                    <div className="invalid-feedback d-block">
                      {formState.errors.vehicleType.message}
                    </div>
                  }
                </div>

              </div>

              <div className="col-md-6">

                <label className="form-label fw-semibold">
                  Capacity
                </label>

                <input
                  type="number"
                  className={`form-control ${
                    formState.errors.capacity
                      ? "is-invalid"
                      : ""
                  }`}
                  placeholder="40"
                  {...register("capacity", {
                    required: {
                      value: true,
                      message: "Capacity required"
                    }
                  })}
                />

                <div style={{ minHeight: "20px" }}>
                  {formState.errors.capacity &&
                    <div className="invalid-feedback d-block">
                      {formState.errors.capacity.message}
                    </div>
                  }
                </div>

              </div>

            </div>

            {/* Fare + Route */}
            <div className="row mt-2">

              <div className="col-md-6">

                <label className="form-label fw-semibold">
                  Fare Per Seat (Rs.)
                </label>

                <input
                  type="number"
                  className={`form-control ${
                    formState.errors.farePerSeat
                      ? "is-invalid"
                      : ""
                  }`}
                  placeholder="499"
                  {...register("farePerSeat", {
                    required: {
                      value: true,
                      message: "Fare is required"
                    }
                  })}
                />

                <div style={{ minHeight: "20px" }}>
                  {formState.errors.farePerSeat &&
                    <div className="invalid-feedback d-block">
                      {formState.errors.farePerSeat.message}
                    </div>
                  }
                </div>

              </div>

              <div className="col-md-6">

                <label className="form-label fw-semibold">
                  Assign Route
                </label>

                <select
                  className={`form-select ${
                    formState.errors.routeId
                      ? "is-invalid"
                      : ""
                  }`}
                  {...register("routeId", {
                    required: {
                      value: true,
                      message: "Please select route"
                    }
                  })}
                >

                  <option value="">
                    Select Route
                  </option>

                  {
                    loadingRoutes
                    ?
                    <option>
                      Loading Routes...
                    </option>
                    :
                    routes.map((route) => (
                      <option
                        key={route.routeId}
                        value={route.routeId}
                      >
                        {route.source} to {route.destination}
                      </option>
                    ))
                  }

                </select>

                <div style={{ minHeight: "20px" }}>
                  {formState.errors.routeId &&
                    <div className="invalid-feedback d-block">
                      {formState.errors.routeId.message}
                    </div>
                  }
                </div>

              </div>

            </div>

            {/* Trip Date + Status */}
            <div className="row mt-2">

              <div className="col-md-6">

                <label className="form-label fw-semibold">
                  Trip Date
                </label>

                <input
                  type="date"
                  className={`form-control ${
                    formState.errors.tripDate
                      ? "is-invalid"
                      : ""
                  }`}
                  {...register("tripDate", {
                    required: {
                      value: true,
                      message: "Trip date required"
                    }
                  })}
                />

                <div style={{ minHeight: "20px" }}>
                  {formState.errors.tripDate &&
                    <div className="invalid-feedback d-block">
                      {formState.errors.tripDate.message}
                    </div>
                  }
                </div>

              </div>

              <div className="col-md-6">

                <label className="form-label fw-semibold">
                  Status
                </label>

                <select
                  className={`form-select ${
                    formState.errors.status
                      ? "is-invalid"
                      : ""
                  }`}
                  {...register("status", {
                    required: {
                      value: true,
                      message: "Please select status"
                    }
                  })}
                >

                  <option value="">
                    Select Status
                  </option>

                  <option value="ACTIVE">
                    ACTIVE
                  </option>

                  <option value="INACTIVE">
                    INACTIVE
                  </option>

                  <option value="MAINTENANCE">
                    MAINTENANCE
                  </option>

                </select>

                <div style={{ minHeight: "20px" }}>
                  {formState.errors.status &&
                    <div className="invalid-feedback d-block">
                      {formState.errors.status.message}
                    </div>
                  }
                </div>

              </div>

            </div>

            {/* Submit */}
            <button
              type="submit"
              className="btn btn-dark w-100 mt-3 py-2"
            >
              <i className="bi bi-plus-circle me-2"></i>
              Add Vehicle
            </button>

          </form>

        </div>

      </div>

    </div>
  );
}
