import { useParams } from "react-router-dom";
import SeatGrid from "../components/SeatGrid";

const MOCK_SEATS = Array.from({ length: 30 }, (_, i) => ({
  id: i + 1,
  number: i + 1,
  status: i % 5 === 0 ? "CONFIRMED" : "AVAILABLE",
}));

function Seats() {
  const { flightId } = useParams();

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 text-white">
      <h2 className="text-2xl font-bold mb-2">
        Select Seat — Flight #{flightId}
      </h2>

      <p className="text-gray-400 mb-6">
        Seats in red are already taken (Dharma preserved)
      </p>

      <SeatGrid
        seats={MOCK_SEATS}
        onSeatSelect={(id) =>
          console.log(`Seat ${id} selected for flight ${flightId}`)
        }
      />
    </div>
  );
}

export default Seats;
