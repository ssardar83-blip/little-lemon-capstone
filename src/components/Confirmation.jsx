export default function Confirmation({ reservation, onNewBooking }) {
  const date = new Date(`${reservation.date}T12:00:00`).toLocaleDateString(undefined, { weekday: "long", year: "numeric", month: "long", day: "numeric" });
  return (
    <section className="confirmation" aria-live="polite" aria-labelledby="confirmation-title">
      <div className="confirmation-mark" aria-hidden="true">✓</div>
      <p className="eyebrow">Reservation request received</p>
      <h2 id="confirmation-title">You're on our guest list!</h2>
      <p>Thank you for choosing Little Lemon. Here are your reservation details:</p>
      <dl>
        <div><dt>Date</dt><dd>{date}</dd></div>
        <div><dt>Time</dt><dd>{reservation.time}</dd></div>
        <div><dt>Guests</dt><dd>{reservation.guests}</dd></div>
        <div><dt>Occasion</dt><dd>{reservation.occasion}</dd></div>
      </dl>
      <p className="confirmation-note">This is a demo confirmation; no reservation has been sent to a live restaurant system.</p>
      <button type="button" className="primary-button" onClick={onNewBooking}>Make another reservation</button>
    </section>
  );
}
