import React, { useState } from "react";

const CalendarWithEvents = () => {
  const [selectedDate, setSelectedDate] = useState(null);

  
  const events = [
    { date: "2025-10-05", title: "Team Meeting", description: "Monthly review meeting at 10 AM" },
    { date: "2025-10-12", title: "Project Deadline", description: "Submit project report" },
    { date: "2025-10-16", title: "Birthday Party", description: "Celebration at 7 PM" },
  ];

  
  const today = new Date();
  const year = today.getFullYear();
  const month = today.getMonth();

  const daysInMonth = new Date(year, month + 1, 0).getDate();


  const handleDateClick = (day) => {
    const dateStr = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    setSelectedDate(dateStr);
  };

  const selectedEvents = events.filter((event) => event.date === selectedDate);

  return (
    <div style={{ textAlign: "center", fontFamily: "Arial", marginTop: "30px" }}>
      <h2>📅 Interactive Calendar - {today.toLocaleString("default", { month: "long" })} {year}</h2>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(7, 1fr)",
          gap: "10px",
          justifyItems: "center",
          maxWidth: "500px",
          margin: "20px auto",
        }}
      >
        {[...Array(daysInMonth)].map((_, i) => {
          const day = i + 1;
          const dateStr = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
          const hasEvent = events.some((event) => event.date === dateStr);

          return (
            <div
              key={day}
              onClick={() => handleDateClick(day)}
              style={{
                width: "50px",
                height: "50px",
                lineHeight: "50px",
                borderRadius: "8px",
                cursor: "pointer",
                backgroundColor:
                  selectedDate === dateStr ? "#007BFF" : hasEvent ? "#FFD700" : "#f0f0f0",
                color: selectedDate === dateStr ? "white" : "black",
                border: "1px solid #ccc",
              }}
            >
              {day}
            </div>
          );
        })}
      </div>

      
      <div style={{ marginTop: "20px" }}>
        {selectedEvents.length > 0 ? (
          <>
            <h3>Events on {selectedDate}</h3>
            {selectedEvents.map((event, index) => (
              <div key={index} style={{ border: "1px solid #ccc", borderRadius: "8px", padding: "10px", margin: "10px auto", maxWidth: "400px" }}>
                <h4>{event.title}</h4>
                <p>{event.description}</p>
              </div>
            ))}
          </>
        ) : selectedDate ? (
          <p>No events on this date.</p>
        ) : (
          <p>Click on a date to see events.</p>
        )}
      </div>
    </div>
  );
};

export default CalendarWithEvents;
