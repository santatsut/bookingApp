import React, { useEffect, useState } from "react";
import "./bookingForm.css";

export const BookingForm = ({ date, onClose, onBooking }) => {
  const [selectedTime, setSelectedTime] = React.useState("");
  const [location, setLocation] = React.useState("");
  const [description, setDescription] = React.useState("");
  const [choosenTeacher, setChoosenTeacher] = useState(null);
  const [allBookings, setAllBookings] = useState([]);
  const [admins, setAdmins] = useState([]);

const user = JSON.parse(localStorage.getItem("user"));

const bookedTimes = allBookings
  .filter((b) => b.date === date && b.adminID === choosenTeacher?.id)
  .map((b) => b.time);
  const timeSlots = [
    "08:00",
    "08:30",
    "09:00",
    "09:30",
    "10:00",
    "10:30",
    "11:00",
    "11:30",
    "12:00",
    "12:30",
    "13:00",
    "13:30",
    "14:00",
    "14:30",
    "15:00",
    "15:30",
    "16:00",
  ];

  useEffect(() => {
    const fetchAdmins = async () => {
      const res = await fetch("http://localhost:5000/admins");
      const data = await res.json();
      setAdmins(data);
    };

    fetchAdmins();
  }, []);

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const response = await fetch("http://localhost:5000/bookings");
        const data = await response.json();
        setAllBookings(data);
      } catch (error) {
        console.error("Error fetching bookings:", error);
      }
    };
    fetchBookings();
    console.log(allBookings);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!location || !selectedTime || !choosenTeacher) {
      console.log("please fill in all fields");
      return;
    }

 const bookingDetails = {
  adminID: choosenTeacher.id,
  booker_id: user.id,
  date,
  time: selectedTime,
  location,
  description
};

    console.log("Booking Details:", bookingDetails);

    onBooking(bookingDetails);
    onClose();
  };

  return (
    <div>
      <div className="overlay" onClick={onClose}></div>
      <div className="booking-form">
        <div className="formNavbar">
          <h2>Book a Meeting {date}</h2>
          <button type="button" className="close-button" onClick={onClose}>
            X
          </button>
        </div>
        <div className="teachers">
          {admins.map((admin) => (
            <button
              key={admin.id}
              onClick={() => setChoosenTeacher(admin)}
              className={choosenTeacher?.id === admin.id ? "activeButton" : ""}
            >
              {admin.username}
            </button>
          ))}
        </div>

        {choosenTeacher ? (
          <form className="form-container">
            <label htmlFor="time">Select a Time: </label>
            <select
              name="time"
              id="time"
              value={selectedTime}
              onChange={(e) => setSelectedTime(e.target.value)}
              required
            >
              <option value="">Choose a time</option>
              {timeSlots.map((time) => (
                <option
                  key={time}
                  value={time}
                  disabled={bookedTimes.includes(time)}
                >
                  {time} {bookedTimes.includes(time) ? "(booked)" : ""}
                </option>
              ))}
            </select>
            <label htmlFor="location">Place / Room: </label>
            <input
              type="text"
              id="location"
              name="location"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="E.g. Room 204, Library"
              required
            />
            <label htmlFor="description">Description: </label>
            <textarea
              id="description"
              name="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
            <div className="form-buttons">
              <button type="button" id="cancel-button" onClick={onClose}>
                cancel
              </button>
              <button type="submit" onClick={handleSubmit}>
                Book
              </button>
            </div>
          </form>
        ) : null}
      </div>
    </div>
  );
};

export default BookingForm;
