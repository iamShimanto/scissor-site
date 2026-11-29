"use client";

import { useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import type { SiteBusiness } from "@/lib/site-data";
import { Eyebrow } from "./motion/reveal";

// Booking (measured live from the original 29 Nov 2026, 1920px): the
// section sits on tan #E5D9CA. Two 608×623 panels side by side (24px gap):
// a dark #1F1C19 panel on the LEFT holding the "11 Booking" pill, the
// "Book your chair." heading (64px, "chair." in tan), the intro, a 2×2
// contact grid (sentence-case grey labels, cream 18px values) and a white
// "Call the studio" button; and a cream #F7F5F0 card on the RIGHT holding
// the form. Field wrappers are 264×44 tan #E5D9CA boxes (radius 2px) with
// transparent inputs inside; the service/stylist dropdown buttons are
// 264×50. Labels are 12px #302C28 with a tan asterisk. The submit is
// full-width 544×52: while the form is incomplete it reads "Please fill in
// the required fields" on #6B635B; once the form is complete it turns dark
// #302C28 and reads "Request appointment". On submit it briefly reads
// "Sending your request" and the card shows "Thanks, we will call you
// soon". The form is client-side only — no booking is stored anywhere, and
// the admin store is never written by it. Mondays are rejected: the studio
// is closed. There is NO Time field.
type Form = {
  name: string;
  phone: string;
  email: string;
  service: string;
  stylist: string;
  date: string;
  notes: string;
};

const emptyForm: Form = {
  name: "",
  phone: "",
  email: "",
  service: "",
  stylist: "No preference",
  date: "",
  notes: "",
};

const SERVICE_OPTIONS = [
  "Cut and style",
  "Skin fade",
  "Colour",
  "Balayage",
  "Beard and shave",
  "Treatment",
];

const STYLIST_OPTIONS = [
  "No preference",
  "Marcus Reid",
  "Ava Laurent",
  "Jonah Kim",
  "Priya Shah",
];

// The original spells the range out ("Tue to Sun"); the store keeps the
// short form ("Tue–Sun").
const hoursLong = (hours: string) => hours.replace("Tue–Sun", "Tue to Sun");
// The booking panel shows the street address without the ZIP.
const streetAddress = (address: string) => address.replace(/, NY \d{5}$/, "");

function isMonday(date: string) {
  return date !== "" && new Date(`${date}T12:00:00`).getDay() === 1;
}

// Pure validation, exported for the tests (item 20): the same rules the
// submit button's live complete-state and the submit handler both use.
export function validateBookingForm(form: Form): Partial<Record<keyof Form, string>> {
  const next: Partial<Record<keyof Form, string>> = {};
  if (form.name.trim().length < 2) next.name = "Please tell us your name.";
  if (form.phone.replace(/\D/g, "").length < 7)
    next.phone = "Please enter a phone number we can reach you on.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
    next.email = "Please enter a valid email address.";
  if (!form.service) next.service = "Please choose a service.";
  if (isMonday(form.date))
    next.date = "We are closed on Mondays — please pick another day.";
  return next;
}

export function Booking({
  business,
  eyebrowIndex = "11",
}: {
  business: SiteBusiness;
  eyebrowIndex?: string;
}) {
  const [form, setForm] = useState<Form>(emptyForm);
  const [errors, setErrors] = useState<Partial<Record<keyof Form, string>>>({});
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);

  // Today's date, read on the client after mount — reading it during
  // render would break the static prerender (cacheComponents). The effect
  // is intentional: it is the only client-only read on this form.
  const [today, setToday] = useState("");
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setToday(new Date().toISOString().slice(0, 10));
  }, []);

  // The submit button's complete state is live: it turns dark and reads
  // "Request appointment" as soon as every required field validates.
  const complete = Object.keys(validateBookingForm(form)).length === 0;

  function set<K extends keyof Form>(key: K, value: Form[K]) {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (sending) return;
    const next = validateBookingForm(form);
    setErrors(next);
    if (Object.keys(next).length > 0) {
      toast.error("A few details are missing — check the form and try again.");
      return;
    }
    setSending(true);
    window.setTimeout(() => {
      setSending(false);
      setSent(true);
      toast.success("Thanks, we will call you soon.");
    }, 900);
  }

  const telHref = `tel:+1${business.phone.replace(/[^0-9]/g, "")}`;

  return (
    <section id="booking" className="scroll-mt-[120px] bg-[#E5D9CA]">
      <div className="mx-auto max-w-[1240px] px-5 py-24 md:px-0 md:py-28">
        <div className="grid gap-6 xl:grid-cols-[608px_608px] xl:gap-6">
          {/* Contact panel — dark, left. */}
          <div className="flex h-[623px] flex-col rounded-[4px] bg-[#1F1C19] p-8 pt-10">
            <Eyebrow index={eyebrowIndex} label="Booking" dark />
            <h2 className="mt-2 text-[40px] font-medium leading-[1.05] tracking-tight text-[#F7F5F0] md:text-[64px]">
              Book your <span className="text-[#C9A98A]">chair.</span>
            </h2>
            <p className="mt-6 max-w-[400px] text-[18px] leading-[1.55] text-[#C2B8AB]">
              Send a request and we will confirm your time within the hour. Prefer to talk?{" "}
              <a href={telHref} className="hover:text-[#F7F5F0]">
                Call the studio
              </a>
              .
            </p>

            <dl className="mt-[88px] grid grid-cols-2 gap-x-6 gap-y-7">
              <div>
                <dt className="text-[13px] font-medium leading-[15.6px] text-[#C2B8AB]">
                  Visit us
                </dt>
                <dd className="mt-[6px] text-[18px] leading-[1.55] text-[#F7F5F0]">
                  {streetAddress(business.address)}
                </dd>
              </div>
              <div>
                <dt className="text-[13px] font-medium leading-[15.6px] text-[#C2B8AB]">
                  Opening hours
                </dt>
                <dd className="mt-[6px] text-[18px] leading-[1.55] text-[#F7F5F0]">
                  {hoursLong(business.hours)}
                </dd>
              </div>
              <div>
                <dt className="text-[13px] font-medium leading-[15.6px] text-[#C2B8AB]">
                  Call
                </dt>
                <dd className="mt-[6px] text-[18px] leading-[1.55] text-[#F7F5F0]">
                  <a href={telHref} className="hover:text-white">
                    {business.phone}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-[13px] font-medium leading-[15.6px] text-[#C2B8AB]">
                  Email
                </dt>
                <dd className="mt-[6px] text-[18px] leading-[1.55] text-[#F7F5F0]">
                  <a href={`mailto:${business.email}`} className="hover:text-white">
                    {business.email}
                  </a>
                </dd>
              </div>
            </dl>

            <a
              href={telHref}
              className="btn-wipe btn-wipe-cream mt-auto flex h-[50px] w-[186px] items-center justify-center text-[16px] font-medium"
            >
              Call the studio →
            </a>
          </div>

          {/* Form card — cream, right. */}
          <div className="rounded-[4px] bg-[#F7F5F0] p-8">
            {sent ? (
              <div>
                <p className="flex h-12 w-12 items-center justify-center rounded-full bg-[#DCFCE7] text-xl text-[#16A34A]">
                  ✓
                </p>
                <h3 className="mt-5 text-2xl font-bold text-[#1C1917]">
                  Thanks, we will call you soon
                </h3>
                <p className="mt-3 max-w-[520px] text-base leading-relaxed text-[#78716C]">
                  Your request for {form.service || "a service"} with {form.stylist}
                  {form.date ? ` on ${form.date}` : ""} is in. We will confirm your time
                  within the hour — by phone at {form.phone} or email at {form.email}.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSent(false);
                    setForm(emptyForm);
                  }}
                  className="btn-wipe btn-wipe-outline-dark mt-7 flex h-[50px] items-center px-6 text-[15px] font-semibold"
                >
                  Send another request
                </button>
              </div>
            ) : (
              <form onSubmit={submit} noValidate>
                <h3 className="text-[26px] font-semibold leading-[1.2] text-[#302C28]">
                  Request an appointment
                </h3>
                <p className="mt-2 text-sm text-[#6B635B]">
                  Fields marked with a star are required.
                </p>
                <div className="mt-10 grid gap-x-4 gap-y-7 sm:grid-cols-2">
                  <Field label="Name" required error={errors.name}>
                    <input
                      name="name"
                      className={inputClass(errors.name)}
                      placeholder="Your full name"
                      value={form.name}
                      onChange={(e) => set("name", e.target.value)}
                      autoComplete="name"
                    />
                  </Field>
                  <Field label="Phone" required error={errors.phone}>
                    <input
                      name="phone"
                      className={inputClass(errors.phone)}
                      placeholder="(718) 555 0100"
                      value={form.phone}
                      onChange={(e) => set("phone", e.target.value)}
                      autoComplete="tel"
                      inputMode="tel"
                    />
                  </Field>
                  <Field label="Email" required error={errors.email}>
                    <input
                      name="email"
                      type="email"
                      className={inputClass(errors.email)}
                      placeholder="you@email.com"
                      value={form.email}
                      onChange={(e) => set("email", e.target.value)}
                      autoComplete="email"
                      inputMode="email"
                    />
                  </Field>
                  <Field label="Preferred date" error={errors.date}>
                    <input
                      type="date"
                      name="preferred-date"
                      className={inputClass(errors.date)}
                      value={form.date}
                      min={today}
                      onChange={(e) => set("date", e.target.value)}
                    />
                  </Field>
                  <Field label="Service" required error={errors.service}>
                    <Dropdown
                      name="service"
                      placeholder="Choose a service"
                      options={SERVICE_OPTIONS}
                      value={form.service}
                      onChange={(v) => set("service", v)}
                    />
                  </Field>
                  <Field label="Preferred stylist">
                    <Dropdown
                      name="stylist"
                      placeholder="No preference"
                      options={STYLIST_OPTIONS}
                      value={form.stylist}
                      onChange={(v) => set("stylist", v)}
                    />
                  </Field>
                  <div className="sm:col-span-2">
                    <Field label="Anything we should know?">
                      <div className="rounded-[2px] border border-[#E5D9CA] bg-[#E5D9CA] px-3 py-[13px] focus-within:border-[#92745B]">
                        <textarea
                          name="message"
                          className="min-h-[80px] w-full resize-y bg-transparent text-[14px] leading-relaxed text-[#302C28] outline-none placeholder:text-[#6B635B]"
                          placeholder="Hair type, the look you want, or questions"
                          value={form.notes}
                          onChange={(e) => set("notes", e.target.value)}
                        />
                      </div>
                    </Field>
                  </div>
                </div>
                <button
                  type="submit"
                  className={`mt-8 flex h-[52px] w-full items-center justify-center rounded-[2px] text-[16px] font-medium transition-colors ${
                    sending || complete
                      ? "bg-[#302C28] text-[#F7F5F0]"
                      : "bg-[#6B635B] text-[#F7F5F0]"
                  }`}
                >
                  {sending
                    ? "Sending your request"
                    : complete
                      ? "Request appointment →"
                      : "Please fill in the required fields"}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

// One field wrapper: tan 264×44 box, radius 2px, the input itself
// transparent inside it.
const inputClass = (bad?: string) =>
  `flex h-11 w-full items-center rounded-[2px] border bg-[#E5D9CA] px-3 pr-[15px] text-[14px] text-[#302C28] outline-none transition-colors placeholder:text-[#6B635B] focus:border-[#92745B] ${
    bad ? "border-[#DC2626]" : "border-[#E5D9CA]"
  }`;

// A custom dropdown button + popover list, as the original's Service /
// Stylist fields are buttons, not native selects. A hidden input keeps
// the field's name/value in the form data. The button IS the tan wrapper
// (264×50, radius 2px).
function Dropdown({
  name,
  placeholder,
  options,
  value,
  onChange,
}: {
  name: string;
  placeholder: string;
  options: string[];
  value: string;
  onChange: (value: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent) => {
      if (box.current && !box.current.contains(e.target as Node)) setOpen(false);
    };
    const escape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("mousedown", close);
      document.removeEventListener("keydown", escape);
    };
  }, [open ]);

  return (
    <div ref={box} className="relative">
      <input type="hidden" name={name} value={value} />
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-haspopup="listbox"
        className={`flex h-[50px] w-full items-center justify-between rounded-[2px] border border-[#E5D9CA] bg-[#E5D9CA] px-3 pr-[15px] text-left text-[14px] outline-none transition-colors focus:border-[#92745B] ${
          value ? "text-[#302C28]" : "text-[#6B635B]"
        }`}
      >
        <span className="truncate">{value || placeholder}</span>
        <span aria-hidden className="ml-2 text-[#78716C]">
          ▾
        </span>
      </button>
      {open && (
        <ul
          role="listbox"
          className="absolute z-20 mt-2 max-h-[280px] w-full overflow-auto rounded-[2px] border border-[#E7E0D6] bg-white py-1 shadow-lg"
        >
          {options.map((option) => (
            <li key={option}>
              <button
                type="button"
                role="option"
                aria-selected={value === option}
                onClick={() => {
                  onChange(option);
                  setOpen(false);
                }}
                className={`w-full px-4 py-3 text-left text-[15px] transition-colors hover:bg-[#F7F5F0] ${
                  value === option ? "font-semibold text-[#1C1917]" : "text-[#78716C]"
                }`}
              >
                {option}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function Field({
  label,
  required = false,
  error,
  children,
}: {
  label: string;
  required?: boolean;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-[12px] font-medium leading-[15.6px] text-[#302C28]">
        {label}
        {required && <span className="text-[#735A45]"> *</span>}
      </span>
      {children}
      {error && <span className="mt-1.5 block text-[13px] font-medium text-[#DC2626]">{error}</span>}
    </label>
  );
}
