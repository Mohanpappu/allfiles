import React, { useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from "axios";
import "./BookingConfirmation.css";

const BookingConfirmation = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { train, selectedSeats, totalPrice, searchParams } = location.state || {};

  const bookingSavedRef = useRef(false);

  useEffect(() => {
    if (!train || !selectedSeats || selectedSeats.length === 0) return;
    if (bookingSavedRef.current) return;

    // FIX: ADD EMAIL HERE
    const userEmail = "2300032862@kluniversity.in"|| "2300033759@kluniversity.in"||"mohanpappu994@gmail.com";  // replace with logged user email

    const bookingData = {
      email: userEmail,
      trainName: train.name,
      source: train.from,
      destination: train.to,
      travelDate: searchParams.date,
      travelClass: train.class,
      ticketCount: selectedSeats.length,
      totalFare: totalPrice,
      paymentMethod: "Online Payment",
      status: "Booked",
      amount: totalPrice / selectedSeats.length,
      passengers: selectedSeats.length
    };

    axios.post("http://localhost:8080/api/bookings/save", bookingData)
      .then((res) => console.log("Booking saved:", res.data))
      .catch((err) => console.error("Error saving booking:", err));

    bookingSavedRef.current = true;
  }, [train, selectedSeats, totalPrice, searchParams]);

  if (!train || !selectedSeats || selectedSeats.length === 0) {
    return (
      <div className="confirmation-root">
        <h2>No Booking Details Found!</h2>
        <button onClick={() => navigate("/trains")} className="go-back-btn">
          Go to Train Search
        </button>
      </div>
    );
  }

  return (
    <div className="confirmation-root">
      <h2>Booking Confirmed!</h2>
      <p>Your journey has been successfully booked.</p>

      <div className="info-block">
        <h3>Train: {train.name} (#{train.number})</h3>
        <p>Route: {train.from} → {train.to}</p>
        <p>Date: {searchParams.date}</p>
      </div>

      <div className="details-block">
        <h4>Your Booking Details</h4>
        <p>Selected Seats: {selectedSeats.join(", ")}</p>
        <p>Total Paid: ₹{totalPrice}</p>
      </div>

      <button onClick={() => navigate("/trains")} className="book-again-btn">
        Book Another Train
      </button>
      <button onClick={() => navigate("/my-bookings")} className="my-bookings-btn">
        My Bookings
      </button>
    </div>
  );
};

export default BookingConfirmation;