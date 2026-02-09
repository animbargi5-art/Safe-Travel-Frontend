import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";

export default function Header() {
  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="w-full bg-white border-b border-gray-200 sticky top-0 z-50"
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        
        {/* Logo / Brand */}
        <NavLink
          to="/"
          className="text-xl font-bold text-blue-700 hover:text-blue-800 transition"
        >
          Safe Travel ✈️
        </NavLink>

        {/* Navigation */}
        <nav className="flex items-center gap-6 text-sm font-medium">
          <NavLink
            to="/search"
            className={({ isActive }) =>
              isActive
                ? "text-blue-700"
                : "text-gray-600 hover:text-blue-600 transition"
            }
          >
            Search
          </NavLink>

          <NavLink
            to="/flights"
            className={({ isActive }) =>
              isActive
                ? "text-blue-700"
                : "text-gray-600 hover:text-blue-600 transition"
            }
          >
            Flights
          </NavLink>

          <NavLink
            to="/bookings"
            className={({ isActive }) =>
              isActive
                ? "text-blue-700"
                : "text-gray-600 hover:text-blue-600 transition"
            }
          >
            My Bookings
          </NavLink>

          <NavLink
            to="/about"
            className={({ isActive }) =>
              isActive
                ? "text-blue-700"
                : "text-gray-600 hover:text-blue-600 transition"
            }
          >
            About
          </NavLink>
        </nav>
      </div>
    </motion.header>
  );
}
