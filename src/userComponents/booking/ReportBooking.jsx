import React from "react";
import { useForm } from "react-hook-form";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";

export default function ReportBooking() {
  const { bookingId } = useParams();
  const { register, handleSubmit } = useForm();
  const navigate = useNavigate();
  const userId = localStorage.getItem("userId");

  async function submitReport(formData) {
    if (!userId) {
      toast.error("Please login first");
      navigate("/login");
      return;
    }

    let reportObject = {
      type: formData.type,
      description: formData.description,
      latitude: Number(formData.latitude || 0),
      longitude: Number(formData.longitude || 0)
    };

    let response = await fetch(
      `http://localhost:8080/api/v1/users/${userId}/bookings/${bookingId}/reports`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(reportObject)
      }
    );
    let responseObject = await response.json();

    if (response.ok) {
      toast.success("Report submitted");
      navigate("/bookings");
    } else {
      toast.error(responseObject.message);
    }
  }

  return (
    <div className="container py-5" style={{ maxWidth: "700px" }}>
      <div className="card shadow border-0">
        <div className="card-header bg-dark text-white">
          <h3 className="mb-0">Report Booking</h3>
        </div>
        <div className="card-body">
          <form onSubmit={handleSubmit(submitReport)}>
            <label className="form-label fw-semibold">Report Type</label>
            <select className="form-select mb-3" {...register("type", { required: true })}>
              <option value="DELAY">Delay</option>
              <option value="ACCIDENT">Accident</option>
              <option value="CROWD">Crowd</option>
              <option value="BREAKDOWN">Breakdown</option>
              <option value="OTHER">Other</option>
            </select>

            <label className="form-label fw-semibold">Description</label>
            <textarea className="form-control mb-3" rows="4" {...register("description", { required: true })}></textarea>

            <div className="row">
              <div className="col-md-6">
                <label className="form-label fw-semibold">Latitude</label>
                <input className="form-control mb-3" type="number" step="any" {...register("latitude")} />
              </div>
              <div className="col-md-6">
                <label className="form-label fw-semibold">Longitude</label>
                <input className="form-control mb-3" type="number" step="any" {...register("longitude")} />
              </div>
            </div>

            <button className="btn btn-warning w-100 fw-semibold">Submit Report</button>
          </form>
        </div>
      </div>
    </div>
  );
}
