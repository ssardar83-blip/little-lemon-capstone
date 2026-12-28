import { useReducer, useState } from "react";
import BookingForm from "./BookingForm";
import Confirmation from "./Confirmation";
import { getAvailableTimes, INITIAL_TIMES } from "../utils/booking";

function timesReducer(state, action) {
  if (action.type === "dateChanged") return getAvailableTimes(action.date);
  return state;
}

export default function BookingPage({ onBack }) {
  const [availableTimes, dispatch] = useReducer(timesReducer, INITIAL_TIMES);
  const [reservation, setReservation] = useState(null);

  function submitBooking(formData) {
    // In a production app this is where the reservation API would be called.
    setReservation(formData);
  }

  return (
    <section className="booking-page" aria-labelledby="booking-title">
      <div className="booking-heading">
        <button type="button" className="back-button" onClick={onBack}>← Back to home</button>
        <p className="eyebrow">We look forward to seeing you</p>
        <h1 id="booking-title">Reserve a table</h1>
        <p>Choose a date and time for your Little Lemon experience.</p>
      </div>
      {reservation ? (
        <Confirmation reservation={reservation} onNewBooking={() => setReservation(null)} />
      ) : (
        <BookingForm availableTimes={availableTimes} onDateChange={(date) => dispatch({ type: "dateChanged", date })} onSubmit={submitBooking} />
      )}
    </section>
  );
}
