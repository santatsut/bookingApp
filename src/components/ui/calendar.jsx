import React, { useState } from "react";
import "./calendar.css";
import BookingForm from "./bookingForm";
import Upcoming from "./upcoming";
import Navbar from "./navbar";

export const Calendar = () => {
  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const today = new Date();

  const [user, setUser] = useState("");

  const [month, setMonth] = useState(today.getMonth());
  const [year, setYear] = useState(today.getFullYear());
  const [selectedDate, setSelectedDate] = useState(null);

  const [bookings, setBookings] = useState([]);

  const monthNames = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  const getDaysInMonth = (y, m) => new Date(y, m + 1, 0).getDate();
  const getFirstDayOfMonth = (y, m) => new Date(y, m, 1).getDay();

  const getBookingsForDate = (date) => {
    return bookings.filter((booking) => booking.date === date);
  };

  const daysInMonth = getDaysInMonth(year, month);
  const firstDay = getFirstDayOfMonth(year, month);
  const currentDate = new Date();

  const prevMonthDays = getDaysInMonth(
    month === 0 ? year - 1 : year,
    month === 0 ? 11 : month - 1,
  );

  const cells = React.useMemo(() => {
    const c = [];

    for (let i = firstDay; i > 0; i--) {
      c.push({ day: prevMonthDays - i + 1, current: false });
    }

    for (let i = 1; i <= daysInMonth; i++) {
      c.push({ day: i, current: true });
    }

    let nextDay = 1;
    const totalCellsNeeded = Math.ceil(c.length / 7) * 7;

    while (c.length < totalCellsNeeded) {
      c.push({ day: nextDay++, current: false });
    }

    return c;
  }, [month, year]);

  const handlePrev = () => {
    if (month === 0) {
      setMonth(11);
      setYear((prev) => prev - 1);
    } else {
      setMonth((prev) => prev - 1);
    }
  };

  const handleNext = () => {
    if (month === 11) {
      setMonth(0);
      setYear((prev) => prev + 1);
    } else {
      setMonth((prev) => prev + 1);
    }
  };

  const fetchBookings = async () => {
    try {
if (!user || !user.id) return;
      if (user.admin) {
        const response = await fetch(
          `http://localhost:5000/bookings?adminID=${user.id}`,
        );
        const data = await response.json();
        setBookings(data);
      } else {
        const response = await fetch(
          `http://localhost:5000/bookings?booker_id=${user.id}`,
        );
        const data = await response.json();
        setBookings(data);
      }
    } catch (error) {
      console.error("Error fetching bookings:", error);
    }
  };

  const handleAddBooking = async (newBooking) => {
    try {
      const response = await fetch("http://localhost:5000/createBookings", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newBooking),
      });

      if (!response.ok) {
        throw new Error("Failed to create booking");
      }

      await fetchBookings();
    } catch (error) {
      console.error("Error adding booking:", error);
    }
  };

// 1. Load user
React.useEffect(() => {
  const storedUser = JSON.parse(localStorage.getItem("user"));
  setUser(storedUser);
}, []);

// 2. Fetch when user exists
React.useEffect(() => {
  if (!user) return;
  fetchBookings();
}, [user]);

  return (
    <div className="container">
      <div className="calendar">
        <div className="calendar-header">
          <h2>
            {monthNames[month]} {year}
          </h2>
          <div className="navigation-buttons">
            <button onClick={handlePrev}>Prev</button>
            <button onClick={handleNext}>Next</button>
          </div>
        </div>

        <div className="calendar-grid">
          {days.map((day) => (
            <div key={day} className="day-names">
              {day}
            </div>
          ))}

          {cells.map((cell, i) => {
            const dateString = `${year}-${String(month + 1).padStart(2, "0")}-${String(cell.day).padStart(2, "0")}`;
            const dayBookings = getBookingsForDate(dateString);

            return (
              <div
                key={i}
                className={`days ${cell.current ? "" : "not-current"}`}
                onClick={() => cell.current && setSelectedDate(dateString)}
              >
                <p
                  className={
                    cell.current &&
                    year === currentDate.getFullYear() &&
                    month === currentDate.getMonth() &&
                    cell.day === currentDate.getDate()
                      ? "current-day"
                      : ""
                  }
                >
                  {cell.day}
                </p>

                {dayBookings.length > 0 && (
                  <div className="booking-info-container">
                    {dayBookings.map((booking, index) => (
                      <div key={index} className="booking-info">
                        {booking.time} at {booking.location}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {selectedDate && (
          <BookingForm
            date={selectedDate}
            onClose={() => setSelectedDate(null)}
            onBooking={handleAddBooking}
          />
        )}
      </div>
      <div className="upcomingContainer">
        <Upcoming bookingData={bookings} />
      </div>
    </div>
  );
};

export default Calendar;
