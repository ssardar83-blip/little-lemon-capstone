import { useState } from "react";
import { isValidBooking } from "../utils/booking";

const today = new Date();
const localToday = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;

export default function BookingForm({ availableTimes, onDateChange, onSubmit }) {
  const [form, setForm] = useState({ date: "", time: "", guests: "2", occasion: "Birthday" });
  const [errors, setErrors] = useState({});

  function update(field, value) {
    setForm((current) => ({ ...current, [field]: value }));
    if (field === "date") {
      setForm((current) => ({ ...current, date: value, time: "" }));
      onDateChange(value);
    }
    setErrors((current) => ({ ...current, [field]: "" }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = {};
    if (!form.date) nextErrors.date = "Please choose a reservation date.";
    else if (form.date < localToday) nextErrors.date = "Please choose today or a future date.";
    if (!form.time) nextErrors.time = "Please choose an available time.";
    if (Number(form.guests) < 1 || Number(form.guests) > 10) nextErrors.guests = "Choose between 1 and 10 guests.";
    if (!isValidBooking(form)) nextErrors.form = "Please check the reservation details and try again.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) onSubmit(form);
  }

  return (
    <form className="booking-form" onSubmit={handleSubmit} noValidate>
      <div className="form-field">
        <label htmlFor="booking-date">Choose date <span aria-hidden="true">*</span></label>
        <input id="booking-date" type="date" min={localToday} value={form.date} onChange={(event) => update("date", event.target.value)} aria-invalid={Boolean(errors.date)} aria-describedby={errors.date ? "date-error" : undefined} required />
        {errors.date && <p className="field-error" id="date-error" role="alert">{errors.date}</p>}
      </div>
      <div className="form-field">
        <label htmlFor="booking-time">Choose time <span aria-hidden="true">*</span></label>
        <select id="booking-time" value={form.time} onChange={(event) => update("time", event.target.value)} aria-invalid={Boolean(errors.time)} aria-describedby={errors.time ? "time-error" : undefined} required>
          <option value="">Select a time</option>
          {availableTimes.map((time) => <option key={time} value={time}>{time}</option>)}
        </select>
        {errors.time && <p className="field-error" id="time-error" role="alert">{errors.time}</p>}
      </div>
      <div className="form-field">
        <label htmlFor="booking-guests">Number of guests <span aria-hidden="true">*</span></label>
        <input id="booking-guests" type="number" min="1" max="10" value={form.guests} onChange={(event) => update("guests", event.target.value)} aria-invalid={Boolean(errors.guests)} aria-describedby={errors.guests ? "guests-error" : "guests-hint"} required />
        <small id="guests-hint">For parties of 1–10 guests.</small>
        {errors.guests && <p className="field-error" id="guests-error" role="alert">{errors.guests}</p>}
      </div>
      <div className="form-field">
        <label htmlFor="booking-occasion">Occasion</label>
        <select id="booking-occasion" value={form.occasion} onChange={(event) => update("occasion", event.target.value)}>
          <option>Birthday</option><option>Anniversary</option><option>Engagement</option><option>Other</option>
        </select>
      </div>
      {errors.form && <p className="field-error form-error" role="alert">{errors.form}</p>}
      <button className="primary-button submit-button" type="submit">Make your reservation</button>
      <p className="required-note">Fields marked with * are required.</p>
    </form>
  );
}
