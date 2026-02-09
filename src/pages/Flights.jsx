import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import PageWrapper from "../components/PageWrapper";
import api from "../services/api";
import SectionTitle from "../components/ui/SectionTitle";

export default function Flights() {
  const navigate = useNavigate();

  const [fromCity, setFromCity] = useState("Mumbai");
  const [toCity, setToCity] = useState("Delhi");
  const [flights, setFlights] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // 🔹 Fetch flights
  const searchFlights = () => {
    setLoading(true);
    setError(null);

    api
      .get("/flights/search", {
        params: {
          from_city: fromCity,
          to_city: toCity,
        },
      })
      .then((res) => {
        setFlights(res.data);
        setLoading(false);
      })
      .catch(() => {
        setFlights([]);
        setError("No flights found for this route.");
        setLoading(false);
      });
  };

  useEffect(() => {
    searchFlights();
  }, []);

  return (
    <PageWrapper>
      <SectionTitle
  title="Available Flights"
  subtitle="Choose a journey that suits your path"
/>
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="min-h-[70vh]"
      >
        {/* Title */}
        <h1 className="text-3xl font-bold text-indigo-700 mb-2 text-center">
        <p className="text-center text-gray-500 mb-6">
                Choose a journey that suits your path
          </p>
          Available Flights ✈️
        </h1>

        {/* Search Box */}
        <div className="bg-white rounded-2xl shadow-sm hover:shadow-md transition p-6 max-w-3xl mx-auto mb-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <input
              value={fromCity}
              onChange={(e) => setFromCity(e.target.value)}
              placeholder="From"
              className="border rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-blue-300"
            />
            <input
              value={toCity}
              onChange={(e) => setToCity(e.target.value)}
              placeholder="To"
              className="border rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-blue-300"
            />
            <button
              onClick={searchFlights}
              className="bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition font-semibold"
            >
              Search
            </button>
          </div>
        </div>

        {/* States */}
        {loading && (
          <p className="text-center text-gray-500">
            Searching flights…
          </p>
        )}

        {error && (
          <p className="text-center text-red-500">
            {error}
          </p>
        )}

        {/* Flights List */}
        <div className="max-w-4xl mx-auto grid gap-6">
          {flights.map((flight) => (
            <motion.div
              key={flight.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="bg-white rounded-2xl shadow-sm hover:shadow-md transition p-6 flex justify-between items-center"
            >
              <div>
                <p className="text-lg font-semibold text-gray-800">
                  {flight.from_city} → {flight.to_city}
                </p>
                <p className="text-sm text-gray-500">
                  Departure: {flight.departure_time}
                </p>
                <p className="text-blue-600 font-bold mt-1">
                  ₹ {flight.price}
                </p>
              </div>

              <button
                onClick={() => navigate(`/seats/${flight.id}`)}
                className="px-6 py-2 bg-green-600 text-white rounded-xl hover:bg-green-700 transition"
              >
                View Seats
              </button>
            </motion.div>
          ))}
        </div>

        {/* Dharma Note */}
        {!loading && flights.length > 0 && (
          <p className="text-center text-gray-400 text-sm mt-12">
            Every journey follows order. Every seat has its time.
          </p>
        )}
      </motion.div>
    </PageWrapper>
  );
}
