import { useState } from "react";
import "./App.css";

function App() {
  const [selectedUser, setSelectedUser] =
    useState("Student A");

  const [isScanned, setIsScanned] =
    useState(false);

    const [hasSeat, setHasSeat] =
  useState(false);

  const [reservedSeat, setReservedSeat] =
  useState(null);

  const userProfiles = {
    "Student A": {
      zone: "Window Zone",
      history: [
        { seat: "A1", count: 15 },
        { seat: "A2", count: 12 },
        { seat: "D1", count: 8 },
        { seat: "G2", count: 10 },
      ],
    },

    "Student B": {
      zone: "Wall Zone",
      history: [
        { seat: "C1", count: 14 },
        { seat: "F2", count: 11 },
        { seat: "I3", count: 9 },
      ],
    },

    "Student C": {
      zone: "Center Zone",
      history: [
        { seat: "E1", count: 13 },
        { seat: "E2", count: 10 },
        { seat: "E3", count: 8 },
      ],
    },
  };

  const createSeats = () => {
    const rows = [
      "A",
      "B",
      "C",
      "D",
      "E",
      "F",
      "G",
      "H",
      "I",
    ];

    const generatedSeats = [];

    rows.forEach((row) => {
      for (let i = 1; i <= 4; i++) {
        generatedSeats.push({
          id: `${row}${i}`,
          occupied: Math.random() > 0.5,
        });
      }
    });

    return generatedSeats;
  };

  const [seats, setSeats] =
    useState(createSeats());

  const occupancyForecast = [
    { time: "11:00", occupancy: 35 },
    { time: "11:30", occupancy: 55 },
    { time: "12:00", occupancy: 85 },
    { time: "12:30", occupancy: 95 },
    { time: "13:00", occupancy: 75 },
    { time: "13:30", occupancy: 60 },
  ];

  const availableSeats = seats.filter(
    (seat) => !seat.occupied
  );

  const occupiedSeats =
    seats.length - availableSeats.length;

  const occupancyPercent = Math.round(
    (occupiedSeats / seats.length) * 100
  );

  const utilizationRate = occupancyPercent;

  const currentProfile =
    userProfiles[selectedUser];

  const favoriteSeat =
    currentProfile.history.reduce(
      (max, seat) =>
        seat.count > max.count ? seat : max
    );

  const zoneSeats = {
    "Student A": ["A", "D", "G"],
    "Student B": ["C", "F", "I"],
    "Student C": ["E"],
  };

  const recommendedSeats =
    availableSeats.filter((seat) =>
      zoneSeats[selectedUser].includes(
        seat.id[0]
      )
    );

  const scanStudent = () => {
    setIsScanned(true);

    alert(
      "Student ID scanned successfully!"
    );
  };

  const reserveSeat = (seatId) => {
  setSeats(
    seats.map((seat) =>
      seat.id === seatId
        ? {
            ...seat,
            occupied: true,
          }
        : seat
    )
  );

  setHasSeat(true);

  setReservedSeat(seatId);

  alert(
    `Seat ${seatId} reserved successfully!`
  );
};

  return (
    <div className="container">
      <h1>Smart Cafeteria</h1>

      <div className="card">
        <h2>Current Occupancy</h2>

        <p className="occupancy-number">
          {occupiedSeats} / {seats.length}
        </p>

        <p>
  My Seat:
  <strong>
    {" "}
    {reservedSeat || "None"}
  </strong>
</p>

        <p
          className={
            occupancyPercent > 80
              ? "status-busy"
              : occupancyPercent > 50
              ? "status-moderate"
              : "status-available"
          }
        >
          Status:
          {occupancyPercent > 80
            ? " Very Busy"
            : occupancyPercent > 50
            ? " Moderate"
            : " Available"}
        </p>

        <button
          onClick={scanStudent}
          disabled={isScanned}
          className={
            isScanned
              ? "verified-btn"
              : ""
          }
        >
          {isScanned
            ? "Student Verified ✓"
            : "Scan Student ID"}
        </button>
      </div>

      <div className="card">
        <h2>Seat Map</h2>

        <div className="cafeteria-layout">
          {[
            "A",
            "B",
            "C",
            "D",
            "E",
            "F",
            "G",
            "H",
            "I",
          ].map((tableLetter, index) => (
            <div
              key={tableLetter}
              className={`table-card ${
                index === 0 ||
                index === 3 ||
                index === 6
                  ? "window-zone"
                  : index === 2 ||
                    index === 5 ||
                    index === 8
                  ? "wall-zone"
                  : index === 4
                  ? "center-zone"
                  : ""
              }`}
            >
              <h4>
                Table {index + 1}
              </h4>

              <div className="table-seats">
                {[1, 2, 3, 4].map(
                  (num) => {
                    const seatId =
                      `${tableLetter}${num}`;

                    const seat =
                      seats.find(
                        (s) =>
                          s.id === seatId
                      );

                    return (
                      <button
                        key={seatId}
                        className={
                          seat?.occupied
                            ? "seat occupied"
                            : "seat available"
                        }
                        onClick={() => {
                          if (!isScanned) {
  alert(
    "Scan your Student ID first!"
  );
  return;
}

if (hasSeat) {
  alert(
    "You already have a reserved seat."
  );
  return;
}

if (seat.occupied) {
  alert(
    "Seat already occupied."
  );
  return;
}

reserveSeat(seatId);
                        }}
                      >
                        {seatId}
                      </button>
                    );
                  }
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="card">
        <h2>
          Personalized
          Recommendations
        </h2>

        <p>
          Based on{" "}
          {currentProfile.zone}
        </p>

        <div className="recommendations">
          {recommendedSeats
            .slice(0, 5)
            .map((seat) => (
              <div
                key={seat.id}
                className="recommendation-card"
              >
                {seat.id}
              </div>
            ))}
        </div>
      </div>

      <div className="card">
        <h2>
          Occupancy Forecast
        </h2>

        {occupancyForecast.map(
          (item) => (
            <div
              key={item.time}
              className="forecast-row"
            >
              <span>{item.time}</span>

              <div className="forecast-bar-container">
                <div
                  className="forecast-bar"
                  style={{
                    width: `${item.occupancy}%`,
                  }}
                ></div>
              </div>

              <span>
                {item.occupancy}%
              </span>
            </div>
          )
        )}
      </div>

      <div className="card">
        <h2>
          User Preference
          Analysis
        </h2>

        <select
          value={selectedUser}
          onChange={(e) =>
            setSelectedUser(
              e.target.value
            )
          }
        >
          <option>
            Student A
          </option>
          <option>
            Student B
          </option>
          <option>
            Student C
          </option>
        </select>

        <p>
          Preferred Seat:
          <strong>
            {" "}
            {favoriteSeat.seat}
          </strong>
        </p>

        <p>
          Usage Count:
          <strong>
            {" "}
            {favoriteSeat.count}
          </strong>
        </p>

        <p>
          Preferred Zone:
          <strong>
            {" "}
            {currentProfile.zone}
          </strong>
        </p>

        <h3>
          Seat Usage History
        </h3>

        {currentProfile.history.map(
          (item) => (
            <div
              key={item.seat}
              className="forecast-row"
            >
              <span>
                {item.seat}
              </span>

              <div className="forecast-bar-container">
                <div
                  className="forecast-bar"
                  style={{
                    width: `${
                      item.count * 6
                    }%`,
                  }}
                ></div>
              </div>

              <span>
                {item.count}
              </span>
            </div>
          )
        )}
      </div>

      <div className="card">
        <h2>
          Admin Dashboard
        </h2>

        <p>
          Available Seats:
          {availableSeats.length}
        </p>

        <p>
          Occupied Seats:
          {occupiedSeats}
        </p>

        <p>
          Utilization Rate:
          {utilizationRate}%
        </p>

        <p>
          Total Seats:
          {seats.length}
        </p>
      </div>
    </div>
  );
}

export default App;