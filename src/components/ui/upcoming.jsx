import { useEffect, useState } from "react";
import "./upcoming.css";
import { FaRegTrashAlt } from "react-icons/fa";

export const Upcoming = ({ bookingData }) => {
  const today = new Date().toISOString().split("T")[0];
  const [upcomingBookings, setUpcomingBookings] = useState([]);
  const [currentBooking, setCurrentBooking] = useState([]);
  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    const filtered = bookingData
      .filter((booking) => booking.date >= today)
      .sort((a, b) => a.date.localeCompare(b.date));

    setUpcomingBookings(filtered);
  }, [bookingData, today]);

  const handleDelete = async (id) => {
    try {
      const response = await fetch(`http://localhost:5000/bookings/${id}`, {
  method: "DELETE",
  headers: {
    "Content-Type": "application/json"
  },
  body: JSON.stringify({ admin: user.admin })
});

      if (!response.ok) {
        throw new Error("Failed to delete booking");
      }

      setUpcomingBookings((prev) =>
        prev.filter((booking) => booking.id !== id),
      );
    } catch (error) {
      console.error("Error deleting booking:", error);
    }
  };

  return (
    <div className="upcoming-container">
      <h2>Upcoming Bookings</h2>

      {upcomingBookings.length === 0 ? (
        <div className="no-bookings">
          <p>No upcoming bookings.</p>
        </div>
      ) : (
        <ul className="upcoming-list">
          {upcomingBookings.map((booking, index) => (
            <li key={index} className="booking-card">
              <div>
                <div className="booking-date">{booking.date}</div>
                <div>
                  {booking.teacher && `${booking.teacher} — `}
                  {booking.location}
                </div>
                <div className="booking-time">{booking.time}</div>
              </div>
              <div>
                {user?.admin && (
                  <button
                  className="trashButton"
                  onClick={() => handleDelete(booking.id)}
                  >
                  <FaRegTrashAlt />
                </button>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Upcoming;
