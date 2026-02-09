import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import PageWrapper from "../components/PageWrapper";
import SectionTitle from "../components/ui/SectionTitle";

export default function Confirmation() {
  const navigate = useNavigate();

  return (
    <PageWrapper>
      <SectionTitle
  title="Available Flights"
  subtitle="Choose a journey that suits your path"
/>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="min-h-[70vh] flex items-center justify-center"
      >
        <div className="bg-white p-12 rounded-2xl shadow-sm hover:shadow-md transition text-center max-w-md w-full">
          
          {/* Success Icon */}
          <div className="w-20 h-20 mx-auto mb-6 flex items-center justify-center rounded-full bg-green-100">
            <span className="text-3xl">✈️</span>
          </div>

          {/* Title */}
          <h2 className="text-3xl font-bold text-green-700 mb-4">
            Booking Confirmed
          </h2>

          {/* Divider */}
          <div className="w-16 h-1 bg-green-200 mx-auto mb-6 rounded-full" />

          {/* Message */}
          <p className="text-gray-600 leading-relaxed mb-6">
            Your journey has been successfully booked.
            May your travel be smooth, peaceful, and on time.
          </p>

          {/* Calm Quote */}
          <div className="bg-green-50 rounded-xl p-4 mb-8">
            <p className="text-green-800 text-sm italic">
              When actions align with order, the path becomes clear.
            </p>
          </div>

          {/* Actions */}
          <div className="flex flex-col gap-3">
            <button
              onClick={() => navigate("/bookings")}
              className="w-full bg-green-600 text-white py-3 rounded-xl font-medium hover:bg-green-700 transition"
            >
              View My Bookings
            </button>

            <button
              onClick={() => navigate("/")}
              className="w-full border border-gray-300 py-3 rounded-xl text-gray-600 hover:bg-gray-50 transition"
            >
              Back to Home
            </button>
          </div>
        </div>
      </motion.div>
    </PageWrapper>
  );
}
