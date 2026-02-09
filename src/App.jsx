import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";

import Layout from "./components/Layout";

import Home from "./pages/Home";
import FlightSearch from "./pages/FlightSearch";
import Flights from "./pages/Flights";
import Seats from "./pages/Seats";
import BookingSummary from "./pages/BookingSummary";
import Confirmation from "./pages/Confirmation";
import Bookings from "./pages/Bookings";
import About from "./pages/About";
import NotFound from "./pages/NotFound";

export default function App() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/search" element={<FlightSearch />} />
          <Route path="/flights" element={<Flights />} />
          <Route path="/seats/:flightId" element={<Seats />} />
          <Route path="/summary" element={<BookingSummary />} />
          <Route path="/confirmation" element={<Confirmation />} />
          <Route path="/bookings" element={<Bookings />} />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </AnimatePresence>
  );
}
