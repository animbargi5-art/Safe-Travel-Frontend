import { motion } from "framer-motion";
import PageWrapper from "../components/PageWrapper";
import SectionTitle from "../components/ui/SectionTitle";

export default function Bookings() {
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
        className="min-h-[70vh] flex items-start justify-center"
      >
        <div className="max-w-4xl w-full bg-white rounded-2xl p-10 shadow-sm hover:shadow-md transition">
          
          {/* Title */}
          <h2 className="text-3xl font-bold text-blue-700 mb-6 text-center">
            My Bookings
          </h2>

          {/* Divider */}
          <div className="w-16 h-1 bg-blue-200 mx-auto mb-8 rounded-full" />

          {/* Empty State */}
          <div className="text-center py-16">
            <p className="text-gray-500 text-lg mb-4">
              Your past and upcoming journeys will appear here.
            </p>

            <p className="text-sm text-gray-400">
              Travel unfolds step by step — in perfect order.
            </p>
          </div>

          {/* Krishna-aligned reflection */}
          <div className="mt-6 p-4 bg-blue-50 rounded-xl text-center">
            <p className="text-blue-800 italic">
              “Everything happens in due course of time.”
            </p>
            <p className="text-sm text-gray-500 mt-2">
              — Bhagavad Gītā (principle of divine order)
            </p>
          </div>

        </div>
      </motion.div>
    </PageWrapper>
  );
}
