// DO NOT CONNECT YET
// This file only defines endpoints structure

export const API = {
    flights: "/flights",
    seatAvailability: (flightId) => `/seats/availability/${flightId}`,
    holdSeat: "/booking/hold",
    confirmBooking: "/booking/confirm",
  };
  