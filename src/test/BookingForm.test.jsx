import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import BookingForm from "../components/BookingForm";
import { getAvailableTimes, INITIAL_TIMES, isValidBooking } from "../utils/booking";

describe("booking utilities", () => {
  it("returns the initial times when no date is selected", () => {
    expect(getAvailableTimes("")).toEqual(INITIAL_TIMES);
  });

  it("returns date-dependent availability", () => {
    expect(getAvailableTimes("2027-01-03").length).toBeLessThan(INITIAL_TIMES.length);
    expect(getAvailableTimes("2027-01-02")).toEqual(INITIAL_TIMES);
  });

  it("validates complete booking details", () => {
    expect(isValidBooking({ date: "2027-01-02", time: "18:00", guests: "2", occasion: "Birthday" })).toBe(true);
  });

  it("rejects a booking with too many guests", () => {
    expect(isValidBooking({ date: "2027-01-02", time: "18:00", guests: "11", occasion: "Birthday" })).toBe(false);
  });
});

describe("BookingForm", () => {
  it("shows validation messages when submitted empty", async () => {
    const user = userEvent.setup();
    render(<BookingForm availableTimes={INITIAL_TIMES} onDateChange={vi.fn()} onSubmit={vi.fn()} />);
    await user.click(screen.getByRole("button", { name: /make your reservation/i }));
    expect(screen.getByText(/choose a reservation date/i)).toBeInTheDocument();
    expect(screen.getByText(/choose an available time/i)).toBeInTheDocument();
  });

  it("submits valid reservation details", async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();
    render(<BookingForm availableTimes={INITIAL_TIMES} onDateChange={vi.fn()} onSubmit={onSubmit} />);
    const futureDate = new Date();
    futureDate.setDate(futureDate.getDate() + 2);
    const dateString = `${futureDate.getFullYear()}-${String(futureDate.getMonth() + 1).padStart(2, "0")}-${String(futureDate.getDate()).padStart(2, "0")}`;
    fireEvent.change(screen.getByLabelText(/choose date/i), { target: { value: dateString } });
    await user.selectOptions(screen.getByLabelText(/choose time/i), "18:00");
    await user.click(screen.getByRole("button", { name: /make your reservation/i }));
    expect(onSubmit).toHaveBeenCalledWith(expect.objectContaining({ date: dateString, time: "18:00", guests: "2" }));
  });
});
