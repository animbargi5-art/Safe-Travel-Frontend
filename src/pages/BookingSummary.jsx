import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import PageWrapper from "../components/PageWrapper";
import SectionTitle from "../components/ui/SectionTitle";

export default function BookingSummary() {
  const navigate = useNavigate();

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
        className="min-h-[70vh] flex items-center justify-center"
      >
        <div className="bg-white p-10 rounded-2xl shadow-sm hover:shadow-md transition max-w-lg w-full">
          
          {/* Title */}
          <h2 className="text-3xl font-bold text-blue-700 mb-6 text-center">
            Booking Summary
          </h2>

          {/* Divider */}
          <div className="w-16 h-1 bg-blue-200 mx-auto mb-8 rounded-full" />

          {/* Summary Details */}
          <div className="space-y-3 text-gray-700 text-base">
            <div className="flex justify-between">
              <span className="font-medium">Route</span>
              <span>Mumbai → Delhi</span>
            </div>

            <div className="flex justify-between">
              <span className="font-medium">Seat</span>
              <span>12A</span>
            </div>

            <div className="flex justify-between">
              <span className="font-medium">Price</span>
              <span className="font-semibold">₹ 5,500</span>
            </div>
          </div>

          {/* Message */}
          <div className="mt-6 bg-blue-50 rounded-xl p-4 text-center">
            <p className="text-blue-800 text-sm italic">
              Every journey unfolds when the moment is right.
            </p>
          </div>

          {/* Action */}
          <button
            onClick={() => navigate("/confirmation")}
            className="mt-8 w-full bg-blue-600 text-white py-3 rounded-xl text-lg font-medium hover:bg-blue-700 transition"
          >
            Confirm Booking
          </button>
        </div>
      </motion.div>
    </PageWrapper>
  );
}
