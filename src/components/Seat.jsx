function Seat({ seat, status, onClick }) {
    const isBlocked = status === "HOLD" || status === "CONFIRMED";
  
    return (
      <button
        disabled={isBlocked}
        onClick={() => onClick(seat.id)}
        className={`w-12 h-12 rounded text-sm font-semibold
          ${isBlocked ? "bg-red-700 cursor-not-allowed" : "bg-green-600 hover:bg-green-500"}
          text-white`}
      >
        {seat.number}
      </button>
    );
  }
  
  export default Seat;
  