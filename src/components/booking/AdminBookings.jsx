import React, { useEffect, useState } from "react";

export default function AdminBookings() {
  const [bookings, setBookings] = useState([]);

  async function fetchBookings() {
    let response = await fetch("http://localhost:8080/api/v1/admin/bookings");
    let responseObject = await response.json();
    setBookings(responseObject.data || []);
  }

  useEffect(() => {
    fetchBookings();
  }, []);

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold mb-1">Bookings</h2>
          <p className="text-secondary mb-0">All user bookings with route, vehicle, and trip details.</p>
        </div>
        <span className="badge bg-dark px-3 py-2">{bookings.length} bookings</span>
      </div>

      {bookings.length === 0 ? (
        <div className="alert alert-warning text-center">No bookings found</div>
      ) : (
        <div className="table-responsive shadow">
          <table className="table table-bordered align-middle mb-0">
            <thead className="table-dark">
              <tr>
                <th>User</th>
                <th>Route</th>
                <th>Vehicle</th>
                <th>Trip Date</th>
                <th>Seats</th>
                <th>Fare</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((booking) => (
                <tr key={booking.bookingId}>
                  <td>
                    <div className="fw-semibold">{booking.userName || "User not found"}</div>
                    <small className="text-muted">{booking.userEmail}</small>
                  </td>
                  <td>{booking.source || "Source"} to {booking.destination || "Destination"}</td>
                  <td>
                    <div className="fw-semibold">{booking.vehicleName || "Vehicle not found"}</div>
                    <small className="text-muted">{booking.vehicleType}</small>
                  </td>
                  <td>{booking.tripDate}</td>
                  <td>{booking.seats?.join(", ")}</td>
                  <td>Rs. {booking.fare}</td>
                  <td>
                    <span className={`badge ${booking.status === "CANCELLED" ? "bg-danger" : "bg-success"}`}>
                      {booking.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
