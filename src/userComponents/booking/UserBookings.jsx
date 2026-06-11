import React, { useState } from "react";
import { toast } from "react-toastify";

export default function UserBookings() {

  const [selectedSeats, setSelectedSeats] = useState([]);

  const [passengerName, setPassengerName] = useState("");

  const [phone, setPhone] = useState("");

  const fare = 499;

  const upperSeats = [1, 2, 3, 4, 5, 6, 7, 8];

  const lowerSeats = [9, 10, 11, 12, 13, 14, 15, 16];

  function selectSeat(seatNo) {

    if (selectedSeats.includes(seatNo)) {

      setSelectedSeats(
        selectedSeats.filter(
          (seat) => seat !== seatNo
        )
      );

    } else {

      setSelectedSeats([
        ...selectedSeats,
        seatNo
      ]);
    }
  }

  function confirmBooking() {

    if (selectedSeats.length === 0) {
      toast.error("Please select at least one seat");
      return;
    }

    if (!passengerName.trim()) {
      toast.error("Passenger name required");
      return;
    }

    if (!phone.trim()) {
      toast.error("Phone number required");
      return;
    }

    const bookingObject = {
      passengerName,
      phone,
      seats: selectedSeats,
      totalFare: selectedSeats.length * fare
    };

    console.log(bookingObject);

    toast.success("Booking Confirmed");


  }

  return (

    <div className="container py-4">

      {/* Bus Info */}

      <div className="card shadow-sm border-0 mb-4">

        <div className="card-body">

          <div className="row align-items-center">

            <div className="col-md-4">
              <h3 className="fw-bold mb-0">
                YatraSetu Travels
              </h3>

              <p className="text-muted mb-0">
                AC Sleeper
              </p>
            </div>

            <div className="col-md-4 text-center">

              <h4 className="mb-0">
                Mumbai ➜ Pune
              </h4>

              <small className="text-muted">
                Estimated Duration : 4 Hours
              </small>

            </div>

            <div className="col-md-4 text-end">

              <h4 className="text-success">
                ₹{fare}
              </h4>

              <small>
                Per Seat
              </small>

            </div>

          </div>

        </div>

      </div>

      <div className="row">

        {/* Seat Layout */}

        <div className="col-lg-8">

          <div className="card shadow-sm border-0">

            <div className="card-body">

              <h4 className="mb-4">
                Select Seats
              </h4>

              {/* Upper Deck */}

              <h5 className="mb-3">
                Upper Deck
              </h5>

              <div className="d-flex flex-wrap mb-4">

                {
                  upperSeats.map((seat) => (

                    <button
                      key={seat}
                      onClick={() => selectSeat(seat)}
                      className={
                        selectedSeats.includes(seat)
                          ? "btn btn-primary m-2"
                          : "btn btn-outline-secondary m-2"
                      }
                      style={{
                        width: "70px",
                        height: "55px"
                      }}
                    >
                      {seat}
                    </button>

                  ))
                }

              </div>

              {/* Lower Deck */}

              <h5 className="mb-3">
                Lower Deck
              </h5>

              <div className="d-flex flex-wrap">

                {
                  lowerSeats.map((seat) => (

                    <button
                      key={seat}
                      onClick={() => selectSeat(seat)}
                      className={
                        selectedSeats.includes(seat)
                          ? "btn btn-primary m-2"
                          : "btn btn-outline-secondary m-2"
                      }
                      style={{
                        width: "70px",
                        height: "55px"
                      }}
                    >
                      {seat}
                    </button>

                  ))
                }

              </div>

            </div>

          </div>

        </div>

        {/* Booking Summary */}

        <div className="col-lg-4">

          <div className="card shadow-sm border-0">

            <div className="card-body">

              <h4>
                Booking Summary
              </h4>

              <hr />

              <h6>
                Selected Seats
              </h6>

              <p>

                {
                  selectedSeats.length > 0
                    ? selectedSeats.join(", ")
                    : "No Seat Selected"
                }

              </p>

              <h5 className="text-success">

                Total Fare : ₹
                {
                  selectedSeats.length * fare
                }

              </h5>

              <hr />

              <div className="mb-3">

                <label className="form-label">
                  Passenger Name
                </label>

                <input
                  type="text"
                  className="form-control"
                  value={passengerName}
                  onChange={(event) =>
                    setPassengerName(event.target.value)
                  }
                />

              </div>

              <div className="mb-3">

                <label className="form-label">
                  Phone Number
                </label>

                <input
                  type="text"
                  className="form-control"
                  value={phone}
                  onChange={(event) =>
                    setPhone(event.target.value)
                  }
                />

              </div>

              <button
                className="btn btn-success w-100"
                onClick={confirmBooking}
              >
                Confirm Booking
              </button>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}