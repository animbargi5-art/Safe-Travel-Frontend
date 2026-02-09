import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import PageWrapper from "../components/PageWrapper";
import api from "../services/api";
import SectionTitle from "../components/ui/SectionTitle";

export default function Seats() {
  const { flightId } = useParams();
  const navigate = useNavigate();

  const [seats, setSeats] = useState([]);
  const [loading, setLoading] = useState(true);

  // 🔹 Fetch seats
  useEffect(() => {
    api
      .get(`/seats/availability/${flightId}`)
      .then((res) => {
        setSeats(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Seat fetch error:", err);
        setLoading(false);
      });
  }, [flightId]);

  // 🔹 Seat click (frontend HOLD only)
  const handleSeatClick = (seatId) => {
    setSeats((prev) =>
      prev.map((seat) =>
        seat.id === seatId && seat.status === "AVAILABLE"
          ? { ...seat, status: "HOLD" }
          : seat
      )
    );
  };

  if (loading) {
    return (
      <PageWrapper>
        <p className="text-center text-gray-500">
          Loading seats…
        </p>
      </PageWrapper>
    );
  }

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
        <h1 className="text-3xl font-bold text-blue-700 mb-8 text-center">
          Select Your Seat
        </h1>

        {/* Legend */}
        <div className="flex justify-center gap-6 mb-8 text-sm">
          <Legend color="green" label="Available" />
          <Legend color="yellow" label="Hold" />
          <Legend color="red" label="Booked" />
        </div>

        {/* Seat Layout */}
        {seats.length === 0 ? (
          <p className="text-center text-gray-500">
            No seats available
          </p>
        ) : (
          <div className="flex flex-col gap-3 items-center">
            {[...new Set(seats.map((s) => s.row))].map((row) => (
              <div key={row} className="flex items-center gap-2">
                
                {/* Row number */}
                <div className="w-8 text-right text-sm text-gray-400 mr-2">
                  {row}
                </div>

                {seats
                  .filter((seat) => seat.row === row)
                  .map((seat) => {
                    const color =
                      seat.status === "CONFIRMED"
                        ? "bg-red-300"
                        : seat.status === "HOLD"
                        ? "bg-yellow-200"
                        : "bg-green-200";

                    return (
                      <div key={seat.id} className="flex items-center">
                        <button
                          disabled={seat.status === "CONFIRMED"}
                          onClick={() => handleSeatClick(seat.id)}
                          className={`${color} 
                            w-10 h-10 
                            rounded-lg 
                            text-xs 
                            text-gray-800 
                            transition 
                            duration-300 
                            hover:scale-110 
                            hover:shadow-md 
                            disabled:opacity-50`}
                        >
                          {seat.col}
                        </button>

                        {/* ✈️ Aisle after C */}
                        {seat.col === "C" && (
                          <div className="w-6"></div>
                        )}
                      </div>
                    );
                  })}
              </div>
            ))}
          </div>
        )}

        {/* Note */}
        <p className="text-center text-gray-400 text-sm mt-8">
          Seats in red are already taken (dharma preserved)
        </p>

        {/* Action */}
        <div className="mt-10 flex flex-col items-center gap-4">
          <button
            onClick={() => navigate("/summary")}
            className="px-8 py-3 bg-blue-600 text-white rounded-xl shadow-md hover:bg-blue-700 transition"
          >
            Proceed with Awareness
          </button>

          <p className="text-center text-sm text-gray-500 max-w-md">
            “Everything happens in proper order — please choose your seat calmly.”
          </p>
        </div>
      </motion.div>
    </PageWrapper>
  );
}

/* 🔹 Legend component */
function Legend({ color, label }) {
  return (
    <div className="flex items-center gap-2">
      <div className={`w-4 h-4 bg-${color}-500 rounded`}></div>
      {label}
    </div>
  );
}
