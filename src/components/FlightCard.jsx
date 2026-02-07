function FlightCard({ flight, onSelect }) {
    return (
      <div className="bg-gray-800 border border-gray-700 rounded-lg p-6 hover:border-gray-500 transition">
        <h3 className="text-xl font-semibold text-white mb-2">
          {flight.from} → {flight.to}
        </h3>
  
        <p className="text-gray-400 text-sm">
          Departure: {flight.departure_time}
        </p>
  
        <button
          onClick={() => onSelect(flight.id)}
          className="mt-4 px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded"
        >
          View Seats
        </button>
      </div>
    );
  }
  
  export default FlightCard;
  