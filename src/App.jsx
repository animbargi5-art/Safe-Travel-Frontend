import { Routes, Route, useNavigate } from "react-router-dom";
import Flights from "./pages/Flights";
import Seats from "./pages/Seats";

function App() {
  const navigate = useNavigate();

  const handleSelectFlight = (flightId) => {
    navigate(`/seats/${flightId}`);
  };

  return (
    <div className="min-h-screen bg-gray-900">
      <Routes>
        <Route
          path="/"
          element={<Flights onSelectFlight={handleSelectFlight} />}
        />
        <Route path="/seats/:flightId" element={<Seats />} />
      </Routes>
    </div>
  );
}

export default App;
