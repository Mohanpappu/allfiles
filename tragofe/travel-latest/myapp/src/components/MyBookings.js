import React, { useEffect, useState } from "react";
import "./MyBookings.css";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const res = await axios.get("http://localhost:8080/api/bookings/all");
        console.log("Bookings fetched from backend:", res.data);
        setBookings(res.data);
        localStorage.setItem("allBookings", JSON.stringify(res.data));
      } catch (error) {
        console.error("Failed to fetch bookings from backend, using localStorage.", error);
        const saved = JSON.parse(localStorage.getItem("allBookings")) || [];
        setBookings(saved);
      }
    };

    fetchBookings();
  }, []);

  const handleCancel = async (id) => {
    const bookingToCancel = bookings.find((b) => b.id === id);
    if (!bookingToCancel || bookingToCancel.status === "Canceled") {
      alert("This ticket is already canceled!");
      return;
    }

    const ok = window.confirm("Do you really want to cancel this ticket?");
    if (!ok) return;

    try {
      const res = await axios.post("http://localhost:8080/api/bookings/cancel", { bookingId: id });
      const updatedBooking = res.data;

      const updatedBookings = bookings.map((b) => (b.id === id ? updatedBooking : b));
      setBookings(updatedBookings);
      localStorage.setItem("allBookings", JSON.stringify(updatedBookings));

      alert("Ticket canceled successfully!");
    } catch (error) {
      console.error(error);
      alert("Failed to cancel ticket. Please try again.");
    }
  };

  if (bookings.length === 0) {
    return (
      <div className="mybookings-empty">
        <h2>No Bookings Found</h2>
        <button className="go-back-btn" onClick={() => navigate("/")}>
          ← Go Back
        </button>
      </div>
    );
  }

  return (
    <div className="mybookings-container">
      <h2 className="title">📄 My Bookings</h2>
      <div className="booking-list">
        {bookings.map((b) => (
          <div key={b.id} className="booking-card">
            <h3>{b.trainName}</h3>
            <p><b>From:</b> {b.source}</p>
            <p><b>To:</b> {b.destination}</p>
            <p><b>Date:</b> {b.travelDate}</p>
            <p><b>Class:</b> {b.travelClass}</p>
            <p><b>Seats:</b> {b.ticketCount}</p>
            <p><b>Total Price:</b> ₹{b.totalFare}</p>
            <p>
              <b>Status:</b>{" "}
              <span style={{ color: b.status === "Canceled" ? "red" : "green" }}>
                {b.status}
              </span>
            </p>

            {b.status !== "Canceled" && (
              <button className="cancel-btn" onClick={() => handleCancel(b.id)}>
                ❌ Cancel Ticket
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyBookings;