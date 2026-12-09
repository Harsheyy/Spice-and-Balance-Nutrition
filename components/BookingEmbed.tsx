import { BOOKING_URL } from "@/lib/site";

export function BookingEmbed() {
  return (
    <>
      <div className="overflow-hidden rounded-3xl border border-ink/10 bg-white shadow-sm">
        <iframe
          src={BOOKING_URL}
          title="Book an appointment with Spice and Balance Nutrition"
          className="block h-[860px] w-full md:h-[760px]"
          allow="payment"
        />
      </div>
      <p className="mt-4 text-center text-sm text-muted">
        Calendar not loading?{" "}
        <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="font-semibold text-ink underline underline-offset-4">
          Open it in a new tab
        </a>.
      </p>
    </>
  );
}
