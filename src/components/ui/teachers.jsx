import React, { useState } from "react";
import "./calendar.css";
import BookingForm from "./bookingForm";
import Upcoming from "./upcoming";

export const Teachers = (props) => {
  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const today = new Date();
  const [month, setMonth] = useState(today.getMonth());
  const [year, setYear] = useState(today.getFullYear());

  const monthNames = [
    "January","February","March","April","May","June",
    "July","August","September","October","November","December"
  ];

  const getDaysInMonth = (y, m) => new Date(y, m + 1, 0).getDate();
  const getFirstDayOfMonth = (y, m) => new Date(y, m, 1).getDay();



  const daysInMonth = getDaysInMonth(year, month);
  const firstDay = getFirstDayOfMonth(year, month);
  const currentDate = new Date();

  const [selectedDate, setSelectedDate] = useState(null);

  const bookingData = {
    "2026-02-15": [{ location: "Conference Room A", time: "10:00" }],
    "2026-02-20": [{ location: "Boardroom B", time: "14:00" }],
  };

  const dateKey = `${year}-${String(month + 1).padStart(2, '0')}-${String(currentDate.getDate()).padStart(2, '0')}`;
  console.log("Bookings for today:", bookingData[dateKey] || "None");

  const prevMonthDays = getDaysInMonth(
    month === 0 ? year - 1 : year,
    month === 0 ? 11 : month - 1
  );

  const cells = [];

  // --- Previous Month Filler ---
  for (let i = firstDay; i > 0; i--) {
    cells.push({
      day: prevMonthDays - i + 1,
      current: false,
    });
  }

  // --- Current Month ---
  for (let i = 1; i <= daysInMonth; i++) {
    cells.push({
      day: i,
      current: true,
    });
  }

  // --- Next Month Filler (only fill to complete weeks) ---
  let nextDay = 1;
  const totalCellsNeeded = Math.ceil(cells.length / 7) * 7; // complete weeks only
  while (cells.length < totalCellsNeeded) {
    cells.push({
      day: nextDay++,
      current: false,
    });
  }

  const handlePrev = () => {
    if (month === 0) {
      setMonth(11);
      setYear(year - 1);
    } else {
      setMonth(month - 1);
    }
  };

  const handleNext = () => {
    if (month === 11) {
      setMonth(0);
      setYear(year + 1);
    } else {
      setMonth(month + 1);
    }
  };

  return (
    <div className="container">
    <div className="calendar">
      <div className="calendar-header">
        <h2>{monthNames[month]} {year}</h2>
        <div className="navigation-buttons">
          <button onClick={handlePrev}>Prev</button>
          <button onClick={handleNext}>Next</button>
        </div>
      </div>
      <div className="calendar-grid">
        {days.map(day => (
          <div key={day} className="day-names">{day}</div>
        ))}

        {cells.map((cell, i) => (
          <div
            key={i}
            className={`days ${cell.current ? "" : "not-current"}`}
            onClick={() => 
              cell.current && setSelectedDate(`${year}-${String(month + 1).padStart(2, '0')}-${String(cell.day).padStart(2, '0')}`)
            }
          >
            <p className={`${cell.current && year === currentDate.getFullYear() && month === currentDate.getMonth() && cell.day === currentDate.getDate() ? 'current-day' : ''}`}>
              {cell.day}
            </p>
              <div className={`${bookingData[`${year}-${String(month + 1).padStart(2, '0')}-${String(cell.day).padStart(2, '0')}`] ? 'booking-indicator' : ''} `}>
                {
                  bookingData[`${year}-${String(month + 1).padStart(2, '0')}-${String(cell.day).padStart(2, '0')}`] ? (
                    <div className="booking-info-container">
                      {bookingData[`${year}-${String(month + 1).padStart(2, '0')}-${String(cell.day).padStart(2, '0')}`].map((booking, index) => (
                        <div key={index} className="booking-info">
                          {booking.location} at {booking.time}
                        </div>
                      ))}<br />
                    </div>
                  ) : null
                }
              </div>
          </div>
        ))}
        <div>
          {selectedDate && (
                  <BookingForm 
                    date={selectedDate}
                    onClose={() => setSelectedDate(null)} 
                    onBooking={(newBooking) => {
                      // Handle new booking logic here
                      console.log("New booking:", newBooking);
                    }}
                  />
                )}
        </div>
      </div>
    </div>
    <Upcoming bookingData={bookingData} />
    </div>
  );
};

export default Teachers;
