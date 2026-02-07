import Seat from "./Seat";

function SeatGrid({ seats, onSeatSelect }) {
  return (
    <div className="grid grid-cols-6 gap-4">
      {seats.map((seat) => (
        <Seat
          key={seat.id}
          seat={seat}
          status={seat.status}
          onClick={onSeatSelect}
        />
      ))}
    </div>
  );
}

export default SeatGrid;
