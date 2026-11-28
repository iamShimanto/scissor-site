"use client";

import { useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import type { SiteBusiness } from "@/lib/site-data";
import { Eyebrow, Reveal } from "./motion/reveal";
import { ScrubHeading } from "./motion/scrub-heading";

// Booking (research §1.11): request form, client-side only. Name, Phone
// and Email are required (marked *); Service is a custom dropdown
// button with the six broad groups (NOT the 16 menu services, and with
// no prices); Preferred stylist is a custom dropdown in the original's
// order. There is NO Time field.
//
// The submit button is NEVER disabled and its label ALWAYS reads
// "Please fill in the required fields" — even when the form is complete.
// On submit with missing required fields it shows inline errors + a
// toast and the label stays; on a valid submit it briefly reads "Sending
// your request" and the form area shows "Thanks, we will call you soon".
// No backend, no booking is created. Mondays are rejected: the studio is
// closed.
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

export function Booking({ business }: { business: SiteBusiness }) {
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

  function set<K extends keyof Form>(key: K, value: Form[K]) {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (sending) return;
    const next: Partial<Record<keyof Form, string>> = {};
    if (form.name.trim().length < 2) next.name = "Please tell us your name.";
    if (form.phone.replace(/\D/g, "").length < 7)
      next.phone = "Please enter a phone number we can reach you on.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      next.email = "Please enter a valid email address.";
    if (!form.service) next.service = "Please choose a service.";
    if (form.date && new Date(`${form.date}T12:00:00`).getDay() === 1)
      next.date = "We are closed on Mondays — please pick another day.";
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

  const inputClass = (bad?: string) =>
    `h-12 w-full rounded-[12px] border bg-[#FFFCF8] px-4 text-[15px] text-[#1C1917] outline-none transition-colors placeholder:text-[#A8A29E] focus:border-[#92745B] ${
      bad ? "border-[#DC2626]" : "border-[#E7E0D6]"
    }`;

  return (
    <section id="booking" className="bg-[#F7F5F0] scroll-mt-[120px]">
      <div className="mx-auto max-w-[1440px] px-5 py-24 md:px-10 md:py-28">
        <Reveal>
          <Eyebrow index="11" label="Booking" />
        </Reveal>
        <ScrubHeading
          lines={["Book your", "tan:chair."]}
          className="mt-6 text-[40px] font-extrabold leading-[1.08] tracking-tight md:text-[56px]"
        />
        <Reveal delay={0.1}>
          <p className="mt-4 max-w-[640px] text-lg leading-relaxed text-[#78716C]">
            Send a request and we will confirm your time within the hour. Prefer to talk? Call
            the studio.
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
                    className="btn-wipe btn-wipe-outline mt-7 flex h-[50px] items-center px-6 text-[15px] font-semibold"
                  >
                    Send another request
                  </button>
                </div>
              ) : (
                <form onSubmit={submit} noValidate>
                  <h3 className="text-2xl font-bold text-[#1C1917]">Request an appointment</h3>
                  <p className="mt-2 text-sm text-[#78716C]">
                    Fields marked with a star are required.
                  </p>
                  <div className="mt-6 grid gap-5 sm:grid-cols-2">
                    <Field label="Name *" error={errors.name}>
                      <input
                        name="name"
                        className={inputClass(errors.name)}
                        placeholder="Your full name"
                        value={form.name}
                        onChange={(e) => set("name", e.target.value)}
                        autoComplete="name"
                      />
                    </Field>
                    <Field label="Phone *" error={errors.phone}>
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
                    <Field label="Email *" error={errors.email}>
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
                    <Field label="Service *" error={errors.service}>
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
                        <textarea
                          name="message"
                          className="min-h-[96px] w-full resize-y rounded-[12px] border border-[#E7E0D6] bg-[#FFFCF8] px-4 py-3 text-[15px] text-[#1C1917] outline-none transition-colors placeholder:text-[#A8A29E] focus:border-[#92745B]"
                          placeholder="Hair type, the look you want, or questions"
                          value={form.notes}
                          onChange={(e) => set("notes", e.target.value)}
                        />
                      </Field>
                    </div>
                  </div>
                  <button
                    type="submit"
                    className="btn-wipe btn-wipe-dark mt-8 flex h-[50px] items-center px-7 text-[15px] font-semibold"
                  >
                    {sending ? "Sending your request" : "Please fill in the required fields"}
                  </button>
                </form>
              )}
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="rounded-[28px] border border-[#E7E0D6] bg-white p-7 md:p-9">
              <dl className="space-y-6">
                <div>
                  <dt className="text-sm font-bold uppercase tracking-wide text-[#78716C]">
                    Visit us
                  </dt>
                  <dd className="mt-1 text-base font-semibold text-[#1C1917]">
                    {business.address}
                  </dd>
                </div>
                <div>
                  <dt className="text-sm font-bold uppercase tracking-wide text-[#78716C]">
                    Opening hours
                  </dt>
                  <dd className="mt-1 text-base font-semibold text-[#1C1917]">
                    {business.hours}
                  </dd>
                </div>
                <div>
                  <dt className="text-sm font-bold uppercase tracking-wide text-[#78716C]">
                    Call
                  </dt>
                  <dd className="mt-1 text-base font-semibold text-[#1C1917]">
                    <a href={`tel:+1${business.phone.replace(/[^0-9]/g, "")}`}>
                      {business.phone}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-sm font-bold uppercase tracking-wide text-[#78716C]">
                    Email
                  </dt>
                  <dd className="mt-1 text-base font-semibold text-[#1C1917]">
                    <a href={`mailto:${business.email}`}>{business.email}</a>
                  </dd>
                </div>
              </dl>
              <a
                href={`tel:+1${business.phone.replace(/[^0-9]/g, "")}`}
                className="btn-wipe btn-wipe-dark mt-8 flex h-[50px] w-fit items-center px-7 text-[15px] font-semibold"
              >
                Call the studio →
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

// A custom dropdown button + popover list, as the original's Service /
// Stylist fields are buttons, not native selects. A hidden input keeps
// the field's name/value in the form data.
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
        className={`flex h-12 w-full items-center justify-between rounded-[12px] border bg-[#FFFCF8] px-4 text-left text-[15px] outline-none transition-colors focus:border-[#92745B] ${
          value ? "text-[#1C1917]" : "text-[#A8A29E]"
        } border-[#E7E0D6]`}
      >
        <span className="truncate">{value || placeholder}</span>
        <span aria-hidden className="ml-2 text-[#78716C]">
          ▾
        </span>
      </button>
      {open && (
        <ul
          role="listbox"
          className="absolute z-20 mt-2 max-h-[280px] w-full overflow-auto rounded-[12px] border border-[#E7E0D6] bg-white py-1 shadow-lg"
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
