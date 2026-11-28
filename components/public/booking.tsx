"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { business, colour, cuts, mostBooked, stylists } from "@/lib/data";
import { Eyebrow, Reveal } from "./motion/reveal";
import { ScrubHeading } from "./motion/scrub-heading";

// Booking (PUB-12): request form, client-side only. Validates every
// field; on submit shows a success toast and a confirmation state.
// No backend, no booking is created — the note under the button says so,
// as on the board. Mondays are rejected: the studio is closed.
const timeSlots: string[] = [];
for (let h = 9; h < 20; h++) {
  timeSlots.push(`${h}:00`, `${h}:30`);
}
timeSlots.pop(); // last slot 19:30, chairs close at 20:00

type Form = {
  name: string;
  phone: string;
  email: string;
  service: string;
  stylist: string;
  date: string;
  time: string;
};

const emptyForm: Form = {
  name: "",
  phone: "",
  email: "",
  service: "",
  stylist: "No preference",
  date: "",
  time: "",
};

export function Booking() {
  const [form, setForm] = useState<Form>(emptyForm);
  const [errors, setErrors] = useState<Partial<Record<keyof Form, string>>>({});
  const [sent, setSent] = useState<Form | null>(null);

  // Today's date, read on the client after mount — reading it during
  // render would break the static prerender (cacheComponents). The effect
  // is intentional: it is the only client-only read on this form.
  const [today, setToday] = useState("");
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setToday(new Date().toISOString().slice(0, 10));
  }, []);

  function set<K extends keyof Form>(key: K, value: Form[K]) {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const next: Partial<Record<keyof Form, string>> = {};
    if (form.name.trim().length < 2) next.name = "Please tell us your name.";
    if (form.phone.replace(/\D/g, "").length < 7)
      next.phone = "Please enter a phone number we can reach you on.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      next.email = "Please enter a valid email address.";
    if (!form.service) next.service = "Please pick a service.";
    if (!form.date) next.date = "Please pick a date.";
    else if (new Date(`${form.date}T12:00:00`).getDay() === 1)
      next.date = "We are closed on Mondays — please pick another day.";
    if (!form.time) next.time = "Please pick a time.";
    setErrors(next);
    if (Object.keys(next).length > 0) {
      toast.error("A few details are missing — check the form and try again.");
      return;
    }
    setSent(form);
    toast.success("Request received — we will confirm your time within the hour.");
  }

  const inputClass = (bad?: string) =>
    `h-12 w-full rounded-[12px] border bg-[#FFFCF8] px-4 text-[15px] text-[#1C1917] outline-none transition-colors placeholder:text-[#A8A29E] focus:border-[#92745B] ${
      bad ? "border-[#DC2626]" : "border-[#E7E0D6]"
    }`;

  return (
    <section id="booking" className="bg-[#F7F5F0]">
      <div className="mx-auto max-w-[1440px] px-5 py-24 md:px-10 md:py-28">
        <Reveal>
          <Eyebrow index="11" label="Booking" />
        </Reveal>
        <ScrubHeading
          lines={["Book your", "tan:chair."]}
          className="mt-6 text-[40px] font-extrabold leading-[1.08] tracking-tight md:text-[56px]"
        />
        <Reveal delay={0.1}>
          <p className="mt-4 text-lg text-[#78716C]">
            Send a request and we will confirm your time within the hour.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-[1fr_400px]">
          <Reveal>
            <div className="rounded-[28px] border border-[#E7E0D6] bg-white p-7 md:p-9">
              {sent ? (
                <div>
                  <p className="flex h-12 w-12 items-center justify-center rounded-full bg-[#DCFCE7] text-xl text-[#16A34A]">
                    ✓
                  </p>
                  <h3 className="mt-5 text-2xl font-bold text-[#1C1917]">
                    Request received, {sent.name.split(" ")[0]}.
                  </h3>
                  <p className="mt-3 max-w-[520px] text-base leading-relaxed text-[#78716C]">
                    {sent.service} with {sent.stylist} on {sent.date} at {sent.time}. We will
                    confirm your time within the hour — by phone at {sent.phone} or email at{" "}
                    {sent.email}. This is a request, not a confirmed booking.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSent(null);
                      setForm(emptyForm);
                    }}
                    className="btn-wipe btn-wipe-outline mt-7 flex h-11 items-center rounded-full px-6 text-[15px] font-semibold"
                  >
                    Send another request
                  </button>
                </div>
              ) : (
                <form onSubmit={submit} noValidate>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field label="Name" error={errors.name}>
                      <input
                        className={inputClass(errors.name)}
                        placeholder="Your name"
                        value={form.name}
                        onChange={(e) => set("name", e.target.value)}
                        autoComplete="name"
                      />
                    </Field>
                    <Field label="Phone" error={errors.phone}>
                      <input
                        className={inputClass(errors.phone)}
                        placeholder="(718) 555 0000"
                        value={form.phone}
                        onChange={(e) => set("phone", e.target.value)}
                        autoComplete="tel"
                        inputMode="tel"
                      />
                    </Field>
                    <Field label="Email" error={errors.email}>
                      <input
                        className={inputClass(errors.email)}
                        placeholder="you@example.com"
                        value={form.email}
                        onChange={(e) => set("email", e.target.value)}
                        autoComplete="email"
                        inputMode="email"
                      />
                    </Field>
                    <Field label="Service" error={errors.service}>
                      <select
                        className={inputClass(errors.service)}
                        value={form.service}
                        onChange={(e) => set("service", e.target.value)}
                      >
                        <option value="">Choose a service</option>
                        <optgroup label="Cuts">
                          {cuts.map((s) => (
                            <option key={s.name} value={`${s.name} — $${s.price}, ${s.duration}`}>
                              {s.name} — ${s.price}, {s.duration}
                            </option>
                          ))}
                        </optgroup>
                        <optgroup label="Colour">
                          {colour.map((s) => (
                            <option key={s.name} value={`${s.name} — $${s.price}, ${s.duration}`}>
                              {s.name} — ${s.price}, {s.duration}
                            </option>
                          ))}
                        </optgroup>
                        <option
                          value={`${mostBooked.name} — from $${mostBooked.priceFrom}, ${mostBooked.duration}`}
                        >
                          {mostBooked.name} — from ${mostBooked.priceFrom},{" "}
                          {mostBooked.duration} (most booked)
                        </option>
                      </select>
                    </Field>
                    <Field label="Stylist" error={errors.stylist}>
                      <select
                        className={inputClass(errors.stylist)}
                        value={form.stylist}
                        onChange={(e) => set("stylist", e.target.value)}
                      >
                        <option value="No preference">No preference</option>
                        {stylists.map((s) => (
                          <option key={s.name} value={s.name}>
                            {s.name} — {s.role}
                          </option>
                        ))}
                      </select>
                    </Field>
                    <Field label="Date" error={errors.date}>
                      <input
                        type="date"
                        className={inputClass(errors.date)}
                        value={form.date}
                        min={today}
                        onChange={(e) => set("date", e.target.value)}
                      />
                    </Field>
                    <div className="sm:col-span-2">
                      <Field label="Time" error={errors.time}>
                        <select
                          className={inputClass(errors.time)}
                          value={form.time}
                          onChange={(e) => set("time", e.target.value)}
                        >
                          <option value="">Choose a time</option>
                          {timeSlots.map((t) => (
                            <option key={t} value={t}>
                              {t}
                            </option>
                          ))}
                        </select>
                      </Field>
                    </div>
                  </div>
                  <button
                    type="submit"
                    className="btn-wipe btn-wipe-dark mt-8 flex h-12 items-center rounded-full px-7 text-[15px] font-semibold"
                  >
                    Request an appointment →
                  </button>
                  <p className="mt-4 text-sm text-[#78716C]">
                    Requests are confirmed within the hour — this sends a request, not a
                    confirmed booking.
                  </p>
                </form>
              )}
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="rounded-[28px] border border-[#E7E0D6] bg-white p-7 md:p-9">
              <h3 className="text-2xl font-bold text-[#1C1917]">Visit the studio</h3>
              <p className="mt-4 text-base font-semibold text-[#1C1917]">{business.address}</p>
              <p className="mt-1 text-sm text-[#78716C]">{business.hoursShort}</p>
              <p className="mt-4 text-base font-bold text-[#1C1917]">{business.phone}</p>
              <p className="mt-1 text-sm text-[#78716C]">{business.email}</p>
              <p className="mt-5 rounded-[16px] bg-[#FEF3C7] px-4 py-3 text-[13px] font-semibold leading-relaxed text-[#92400E]">
                {business.phoneNote}
              </p>
              <Link
                href={`tel:${business.phone.replace(/[^0-9]/g, "")}`}
                className="btn-wipe btn-wipe-dark mt-6 flex h-11 w-fit items-center rounded-full px-6 text-[15px] font-semibold"
              >
                Call the studio →
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-semibold text-[#78716C]">{label}</span>
      {children}
      {error && <span className="mt-1.5 block text-[13px] font-medium text-[#DC2626]">{error}</span>}
    </label>
  );
}
