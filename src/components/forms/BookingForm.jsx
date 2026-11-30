"use client";

import { useState } from "react";
import useAuthStore from "@/store/authStore";
import BookingCalendar from "../calendars/BookingCalendar";
import SelectInput from "../inputs/SelectInput";
import { differenceInCalendarDays } from "date-fns";
import { apiRequest } from "@/lib/api";
import { useRouter } from "next/navigation";
import SuccessToast from "../toasts/SuccessToast";
import ConfirmationModal from "../modals/ConfirmationModal";
import Link from "next/link";

export default function BookingForm({
  bookings = [],
  price,
  maxGuests = 1,
  venueId,
  venueName,
  ownerName,
}) {
  const [selected, setSelected] = useState();
  const [guests, setGuests] = useState(1);
  const accessToken = useAuthStore((state) => state.accessToken);
  const user = useAuthStore((state) => state.user);
  const isOwner = user?.name === ownerName;
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);

  const router = useRouter();

  const guestOptions = Array.from({ length: maxGuests }, (_, i) => ({
    value: i + 1,
    label: `${i + 1} ${i === 0 ? "Guest" : "Guests"}`,
  }));
  const nights =
    selected?.from && selected?.to
      ? differenceInCalendarDays(selected.to, selected.from)
      : 0;

  const total = nights * price;

  function handleSubmit(event) {
    event.preventDefault();
    setConfirmOpen(true);
  }

  async function handleConfirm() {
    setConfirmOpen(false);
    setError("");
    setIsLoading(true);

    try {
      await apiRequest("holidaze/bookings", {
        method: "POST",
        token: accessToken,
        body: {
          dateFrom: selected.from.toISOString(),
          dateTo: selected.to.toISOString(),
          guests,
          venueId,
        },
      });
      setShowToast(true);
      setTimeout(() => setShowToast(false), 5000);
      setSelected(undefined);
      router.refresh();
    } catch (error) {
      setError(error.message);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <form
      className="flex w-fit flex-col gap-8 rounded-xl bg-white p-6"
      onSubmit={handleSubmit}
    >
      <div className="flex items-center gap-2">
        <h2 className="text-2xl font-bold">{price}kr</h2>
        <p> / night</p>
      </div>
      <BookingCalendar
        bookings={bookings}
        selected={selected}
        onSelect={setSelected}
      />
      <div className="flex justify-between">
        <div className="flex gap-2">
          <span className="flex items-center justify-center rounded bg-primary-100 p-3"></span>
          <p>Selected</p>
        </div>
        <div className="flex gap-2">
          <span className="flex items-center justify-center rounded bg-accent-100 p-3"></span>
          <p>Today</p>
        </div>
      </div>
      <SelectInput
        label="Guests"
        name="guests"
        value={guests}
        onChange={(e) => setGuests(Number(e.target.value))}
        options={guestOptions}
      />
      <div className="flex justify-between border-t border-b border-border py-4">
        <p>
          {price}kr x {nights} nights
        </p>
        <p className="font-bold">{total}kr</p>
      </div>
      {error && <p className="text-sm text-error-text">{error}</p>}
      {accessToken ? (
        <button
          type="submit"
          className="rounded-lg bg-primary-100 px-2 py-1 text-white"
          disabled={isLoading || nights < 1 || isOwner}
        >
          {isOwner
            ? "You cannot book your own venue"
            : isLoading
              ? "Booking..."
              : "Book now"}
        </button>
      ) : (
        <Link
          href="/login"
          className="rounded-lg bg-primary-100 px-2 py-1 text-center text-white"
        >
          Log in to book
        </Link>
      )}

      <ConfirmationModal
        open={confirmOpen}
        title="Confirm booking"
        message={`Confirm booking for ${nights} nights at ${venueName}`}
        confirmText="Book now"
        onConfirm={handleConfirm}
        onCancel={() => setConfirmOpen(false)}
      />
      {showToast && (
        <SuccessToast message={`Successfully booked ${venueName}`} />
      )}
    </form>
  );
}
