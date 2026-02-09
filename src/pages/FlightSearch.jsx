import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import SectionTitle from "../components/ui/SectionTitle";

import PageWrapper from "../components/PageWrapper";
import { useState } from "react";

export default function FlightSearch() {
  const navigate = useNavigate();

  const [fromCity, setFromCity] = useState("");
  const [toCity, setToCity] = useState("");
  const [date, setDate] = useState("");

  const handleSearch = () => {
    // For now we just navigate.
    // Later we will pass query params or state.
    navigate("/flights");
  };

  return (
    <PageWrapper>
      <SectionTitle
  title="Available Flights"
  subtitle="Choose a journey that suits your path"
/>

<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  exit={{ opacity: 0, y: -20 }}
  transition={{ duration: 0.4 }}
  className="bg-primary"
>
  <div className="max-w-3xl mx-auto pt-10 pb-6 px-6">

          
          {/* Title */}
          <h2 className="text-3xl font-bold text-blue-700 mb-6 text-center">
            Search Flights
          </h2>

          {/* Divider */}
          <div className="w-16 h-1 bg-blue-200 mx-auto mb-8 rounded-full" />

          {/* Form */}
          <div className="grid gap-4">
            <input
              value={fromCity}
              onChange={(e) => setFromCity(e.target.value)}
              placeholder="From City"
              className="border rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-blue-300"
            />
            <input
              value={toCity}
              onChange={(e) => setToCity(e.target.value)}
              placeholder="To City"
              className="border rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-blue-300"
            />
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="border rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-blue-300"
            />

            <button
              onClick={handleSearch}
              className="mt-4 bg-blue-600 text-white py-3 rounded-xl text-lg font-medium hover:bg-blue-700 transition"
            >
              Find Flights
            </button>
          </div>

          {/* Calm note */}
          <p className="text-center text-gray-400 text-sm mt-6">
            Every journey begins with a clear intention.
          </p>
        </div>
      </motion.div>
    </PageWrapper>
  );
}
