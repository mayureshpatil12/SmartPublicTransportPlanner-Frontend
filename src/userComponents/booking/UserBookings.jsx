import React, {
  useEffect,
  useState
} from "react";

import {
  useLocation,
  useNavigate
} from "react-router-dom";

import { toast } from "react-toastify";

export default function UserBookings() {

  const location = useLocation();

  const navigate = useNavigate();

  const route =
        location.state?.route;

  const vehicle =
        location.state?.vehicle;

  const [selectedSeats,
         setSelectedSeats]
         = useState([]);

  const [bookedSeats,
         setBookedSeats]
         = useState([]);

  const [loading,
         setLoading]
         = useState(false);

  const userId =
        localStorage.getItem(
          "userId"
        );

  const userEmail =
        localStorage.getItem(
          "email"
        );

  useEffect(() => {

    if(!userId)
    {
      toast.error(
        "Please login first"
      );

      navigate("/login");

      return;
    }

    if(vehicle)
    {
      fetchBookedSeats();
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function fetchBookedSeats()
  {
    let response = await fetch(
      `http://localhost:8080/api/v1/bookings/booked-seats/${vehicle.vehicleId}`
    );

    let responseObject =
          await response.json();

    setBookedSeats(
      responseObject.data || []
    );
  }

  function selectSeat(seatNumber)
  {
    if(bookedSeats.includes(seatNumber))
    {
      return;
    }

    if(selectedSeats.includes(seatNumber))
    {
      setSelectedSeats(
        selectedSeats.filter(
          seat => seat !== seatNumber
        )
      );
    }
    else
    {
      setSelectedSeats([
        ...selectedSeats,
        seatNumber
      ]);
    }
  }

  async function confirmBooking()
  {
    if(selectedSeats.length === 0)
    {
      toast.error(
        "Please select seats"
      );

      return;
    }

    setLoading(true);

    try
    {
      const totalAmount =
            selectedSeats.length *
            vehicle.fare;

      const scriptLoaded =
            await loadRazorpayScript();

      if(!scriptLoaded)
      {
        toast.error(
          "Payment gateway not loaded"
        );

        setLoading(false);
        return;
      }

      let orderResponse = await fetch(
        "http://localhost:8080/api/v1/payments/create-order",
        {
          method:"POST",
          headers:{
            "Content-Type":"application/json"
          },
          body:JSON.stringify({
            amount:totalAmount
          })
        }
      );

      let orderResponseObject =
            await orderResponse.json();

      if(!orderResponse.ok)
      {
        toast.error(
          orderResponseObject.message
        );

        setLoading(false);
        return;
      }

      let razorpayOrder =
            typeof orderResponseObject.data === "string"
            ? JSON.parse(orderResponseObject.data)
            : orderResponseObject.data;

      const options = {
        key:"rzp_test_T51Ebm6oEQtuCx",
        amount:razorpayOrder.amount,
        currency:razorpayOrder.currency,
        name:"YatraSetu",
        description:"Seat Booking Payment",
        order_id:razorpayOrder.id,
        handler:async function(paymentResponse)
        {
          await savePayment(
            paymentResponse,
            totalAmount
          );

          await createBooking();
        },
        prefill:{
          email:userEmail
        },
        theme:{
          color:"#198754"
        },
        modal:{
          ondismiss:function()
          {
            setLoading(false);
          }
        }
      };

      const razorpay =
            new window.Razorpay(
              options
            );

      razorpay.open();
    }
    catch(error)
    {
      toast.error(
        "Payment or booking failed"
      );

      setLoading(false);
    }
  }

  function loadRazorpayScript()
  {
    return new Promise((resolve) => {
      if(window.Razorpay)
      {
        resolve(true);
        return;
      }

      const script =
            document.createElement(
              "script"
            );

      script.src =
            "https://checkout.razorpay.com/v1/checkout.js";

      script.onload = () => {
        resolve(true);
      };

      script.onerror = () => {
        resolve(false);
      };

      document.body.appendChild(
        script
      );
    });
  }

  async function savePayment(paymentResponse, amount)
  {
    let response = await fetch(
      "http://localhost:8080/api/v1/payments/save",
      {
        method:"POST",
        headers:{
          "Content-Type":"application/json"
        },
        body:JSON.stringify({
          orderId:paymentResponse.razorpay_order_id,
          paymentId:paymentResponse.razorpay_payment_id,
          amount:amount,
          status:"SUCCESS",
          userEmail:userEmail
        })
      }
    );

    if(!response.ok)
    {
      throw new Error("Payment saved failed");
    }
  }

  async function createBooking()
  {
    let bookingObject = {
      seats:selectedSeats
    };

    let response = await fetch(
      `http://localhost:8080/api/v1/bookings/${userId}/${route.routeId}/${vehicle.vehicleId}`,
      {
        method:"POST",
        headers:{
          "Content-Type":"application/json"
        },
        body:JSON.stringify(
          bookingObject
        )
      }
    );

    let responseObject =
          await response.json();

    if(response.ok)
    {
      toast.success(
        "Booking Successful"
      );

      setSelectedSeats([]);

      fetchBookedSeats();

      navigate("/bookings");
    }
    else
    {
      toast.error(
        responseObject.message
      );
    }

    setLoading(false);
  }

  if(!route || !vehicle)
  {
    return(
      <div className="container py-5">
        <div className="alert alert-danger">
          Invalid Booking Request
        </div>
      </div>
    );
  }

  return(
    <div className="container py-4">
      <div className="card shadow border-0 mb-4">
        <div className="card-body">
          <div className="row align-items-center g-3">
            <div className="col-md-4">
              <h3 className="mb-1">
                {vehicle.vehicleName}
              </h3>

              <p className="text-muted mb-0">
                {vehicle.vehicleType}
              </p>
            </div>

            <div className="col-md-4 text-md-center">
              <h5 className="mb-1">
                {route.source}
                {" -> "}
                {route.destination}
              </h5>

              <small className="text-muted">
                {route.sourceTime}
                {" - "}
                {route.destinationTime}
              </small>

              <div className="mt-2">
                <span className="badge bg-warning text-dark">
                  Trip Date: {vehicle.tripDate}
                </span>
              </div>
            </div>

            <div className="col-md-4 text-md-end">
              <h4 className="text-success mb-1">
                Rs. {vehicle.fare}
              </h4>

              <small className="text-muted">
                Per Seat
              </small>
            </div>
          </div>
        </div>
      </div>

      <div className="row g-4">
        <div className="col-lg-8">
          <div className="card shadow border-0">
            <div className="card-body">
              <h4 className="mb-4">
                Select Seats
              </h4>

              <div
                className="d-flex flex-wrap"
                style={{
                  gap:"10px"
                }}
              >
                {
                  Array.from({
                    length:vehicle.capacity
                  }).map((_,index)=>{
                    let seatNo = index + 1;

                    let isBooked =
                        bookedSeats.includes(
                          seatNo
                        );

                    let isSelected =
                        selectedSeats.includes(
                          seatNo
                        );

                    return(
                      <button
                        key={seatNo}
                        type="button"
                        disabled={isBooked}
                        onClick={() =>
                          selectSeat(
                            seatNo
                          )
                        }
                        className={
                          isBooked
                          ? "btn btn-danger"
                          : isSelected
                          ? "btn btn-primary"
                          : "btn btn-outline-secondary"
                        }
                        style={{
                          width:"60px",
                          height:"55px"
                        }}
                      >
                        {seatNo}
                      </button>
                    );
                  })
                }
              </div>

              <div className="mt-4">
                <span className="badge bg-secondary me-2">
                  Available
                </span>

                <span className="badge bg-primary me-2">
                  Selected
                </span>

                <span className="badge bg-danger">
                  Booked
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="col-lg-4">
          <div className="card shadow border-0">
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
                  : "No Seats Selected"
                }
              </p>

              <h5 className="text-success">
                Rs. {selectedSeats.length * vehicle.fare}
              </h5>

              <hr />

              <button
                className="btn btn-success w-100"
                onClick={confirmBooking}
                disabled={loading}
              >
                {
                  loading
                  ? "Processing..."
                  : "Pay and Book Seats"
                }
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
