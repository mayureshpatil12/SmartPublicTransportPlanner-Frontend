import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

export default function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const userId = localStorage.getItem("userId");

  async function fetchBookings() {
    if (!userId) {
      toast.error("Please login first");
      navigate("/login");
      return;
    }

    let response = await fetch(`http://localhost:8080/api/v1/users/${userId}/bookings`);
    let responseObject = await response.json();
    setBookings(responseObject.data || []);
    setLoading(false);
  }

  async function cancelBooking(bookingId) {
    let response = await fetch(
      `http://localhost:8080/api/v1/users/${userId}/bookings/${bookingId}/cancel`,
      { method: "PUT" }
    );
    let responseObject = await response.json();

    if (response.ok) {
      toast.success(responseObject.message);
      fetchBookings();
    } else {
      toast.error(responseObject.message);
    }
  }

  useEffect(() => {
    fetchBookings();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (loading) {
    return <h3 className="text-center mt-4">Loading bookings...</h3>;
  }

  return (
    <div className="container py-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold mb-1">My Bookings</h2>
          <p className="text-secondary mb-0">
            View your trips, cancel eligible bookings, or report a problem.
          </p>
        </div>
        <span className="badge bg-dark px-3 py-2">{bookings.length} bookings</span>
      </div>

      {bookings.length === 0 ? (
        <div className="alert alert-warning text-center">No bookings found</div>
      ) : (
        <div className="row g-4">
          {bookings.map((booking) => (
            <div className="col-lg-6" key={booking.bookingId}>
              <div className="card shadow border-0 h-100">
                <div className="card-header bg-dark text-white d-flex justify-content-between">
                  <strong>{booking.routeName || "Booking Details"}</strong>
                  <span className={`badge ${booking.status === "CANCELLED" ? "bg-danger" : "bg-success"}`}>
                    {booking.status}
                  </span>
                </div>
                <div className="card-body">
                  <p className="mb-2">
                    <strong>Route:</strong> {booking.source || "Source"} to {booking.destination || "Destination"}
                  </p>
                  <p className="mb-2">
                    <strong>Vehicle:</strong> {booking.vehicleName || "Vehicle not found"}
                  </p>
                  <p className="mb-2">
                    <strong>Trip Date:</strong> {booking.tripDate}
                  </p>
                  <p className="mb-2">
                    <strong>Seats:</strong> {booking.seats?.join(", ") || "Not selected"}
                  </p>
                  <p className="mb-2">
                    <strong>Fare:</strong> Rs. {booking.fare}
                  </p>
                  {booking.status === "CANCELLED" && (
                    <div className="alert alert-light border">
                      Deducted Rs. {booking.cancellationCharge} | Refund Rs. {booking.refundAmount}
                    </div>
                  )}

                  <div className="d-flex gap-2 mt-3">
                    <button
                      className="btn btn-outline-danger flex-fill"
                      disabled={booking.status === "CANCELLED"}
                      onClick={() => cancelBooking(booking.bookingId)}
                    >
                      Cancel
                    </button>
                    <Link
                      className="btn btn-warning flex-fill"
                      to={`/bookings/${booking.bookingId}/report`}
                    >
                      Report
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
