import { useEffect, useState } from "react";

function Flights({ onSelectFlight }) {
  const [flights, setFlights] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(
      "http://127.0.0.1:8000/flights/search?from_city=Mumbai&to_city=Delhi"
    )
      .then((res) => res.json())
      .then((data) => {
        setFlights(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error loading flights", err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="text-center text-white mt-20">
        Loading flights…
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-6 py-12 text-white">
      <h1 className="text-3xl font-bold mb-8">Available Flights</h1>

      <div className="grid gap-6">
        {flights.map((flight) => (
          <div
            key={flight.id}
            className="bg-gray-800 p-6 rounded-xl flex justify-between items-center"
          >
            <div>
              <p className="text-lg font-semibold">
                {flight.from_city} → {flight.to_city}
              </p>
              <p className="text-gray-400">
                Departure: {flight.departure_time}
              </p>
              <p className="text-gray-300">₹ {flight.price}</p>
            </div>

            <button
              onClick={() => onSelectFlight(flight.id)}
              className="bg-indigo-600 hover:bg-indigo-500 px-5 py-2 rounded-lg"
            >
              View Seats
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Flights;
