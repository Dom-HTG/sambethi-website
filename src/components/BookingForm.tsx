import { Fragment, useRef, useState } from "react";
import type { FormEvent, ReactNode } from "react";
import { Arrow } from "./UI";
import { services } from "../content/services";
import { site } from "../content/site";

const occasions = [
  "Wedding or traditional ceremony",
  "Engagement",
  "Birthday or milestone",
  "Anniversary or proposal",
  "Baby shower or bridal shower",
  "Corporate event or conference",
  "Funeral or celebration of life",
  "Something else",
];

const budgetOptions = [
  "Under ₦3 million",
  "₦3 – ₦10 million",
  "₦10 – ₦30 million",
  "₦30 million +",
  "Prefer not to say",
];

const steps = ["The occasion", "Your details", "Review"];

const stepTitles = [
  "Tell us about the occasion.",
  "Your details & the brief.",
  "Review before you send.",
];

type Values = {
  occasion: string;
  date: string;
  guests: string;
  location: string;
  services: string[];
  budget: string;
  name: string;
  email: string;
  phone: string;
  message: string;
};

const empty: Values = {
  occasion: "",
  date: "",
  guests: "",
  location: "",
  services: [],
  budget: "",
  name: "",
  email: "",
  phone: "",
  message: "",
};

function Field({
  label,
  htmlFor,
  error,
  children,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={htmlFor} className="lbl">
        {label}
      </label>
      {children}
      {error ? (
        <p role="alert" className="mt-2 text-[13px] text-err">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function BookingForm() {
  const [step, setStep] = useState(0);
  const [values, setValues] = useState<Values>(empty);
  const [errors, setErrors] = useState<Partial<Record<keyof Values, string>>>({});
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const topRef = useRef<HTMLDivElement>(null);

  const set = (key: keyof Values) => (e: { target: { value: string } }) => {
    setValues((v) => ({ ...v, [key]: e.target.value }));
    if (errors[key]) setErrors((err) => ({ ...err, [key]: undefined }));
  };

  const toggleService = (title: string) => {
    setValues((v) => ({
      ...v,
      services: v.services.includes(title)
        ? v.services.filter((s) => s !== title)
        : [...v.services, title],
    }));
    if (errors.services) setErrors((err) => ({ ...err, services: undefined }));
  };

  function validate(stepIndex: number): boolean {
    const next: Partial<Record<keyof Values, string>> = {};
    if (stepIndex === 0) {
      if (!values.occasion) next.occasion = "Please choose the kind of occasion.";
    }
    if (stepIndex === 1) {
      if (values.services.length === 0) next.services = "Select at least one discipline.";
      if (!values.name.trim()) next.name = "Please tell us your name.";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))
        next.email = "Please enter a valid email address.";
      if (values.message.trim().length < 10)
        next.message = "A few more words help us reply properly.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function goTo(next: number) {
    setStep(next);
    topRef.current?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
      block: "start",
    });
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (step < 2) {
      if (!validate(step)) return;
      goTo(step + 1);
      return;
    }
    if (submitting) return;

    setSubmitting(true);
    setSubmitError(null);
    setErrors({});
    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          occasion: values.occasion,
          date: values.date,
          guests: values.guests,
          location: values.location,
          services: values.services,
          budget: values.budget,
          name: values.name,
          email: values.email,
          phone: values.phone,
          message: values.message,
        }),
      });
      const data = await response.json().catch(() => null);

      if (!response.ok) {
        const fields =
          data && typeof data === "object" && data.fields
            ? (data.fields as Partial<Record<keyof Values, string>>)
            : {};
        if (Object.keys(fields).length > 0) {
          setErrors(fields);
          const first = Object.keys(fields)[0] as keyof Values;
          goTo(first === "occasion" ? 0 : 1);
        }
        setSubmitError(
          (data && typeof data === "object" && data.error) ||
            "We could not send your request. Please try again.",
        );
        return;
      }

      setSent(true);
    } catch {
      setSubmitError(
        "We could not reach the booking desk. Please check your connection and try again.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  function reset() {
    setValues(empty);
    setErrors({});
    setStep(0);
    setSent(false);
    setSubmitError(null);
  }

  const inputCls = "field";
  const aria = (key: keyof Values) => ({ "aria-invalid": !!errors[key] });

  const summary: [string, string][] = [
    ["Occasion", values.occasion],
    ["Date / season", values.date || "Flexible"],
    ["Guests", values.guests || "To be confirmed"],
    ["Location", values.location || "To be decided"],
    ["Services", values.services.join(", ")],
    ["Budget", values.budget || "Prefer not to say"],
    ["Name", values.name],
    ["Email", values.email],
    ["Telephone", values.phone || "—"],
    ["About it", values.message],
  ];

  return (
    <div ref={topRef} className="scroll-mt-24">
      {sent ? (
        <div className="step-in border-t border-line pt-12" role="status">
          <p className="serif text-[clamp(2rem,4vw,3.2rem)] font-light leading-tight tracking-[-0.01em]">
            Thank you, {values.name.split(" ")[0]}
            <span className="text-bronze">.</span>
          </p>
          <p className="mt-4 text-sm text-muted">
            We&apos;ve noted: {values.occasion}
            {values.date ? `, ${values.date}` : ", dates flexible"},{" "}
            {values.guests ? `${values.guests} guests` : "guest count TBC"}.
          </p>
          <p className="mt-6 max-w-md leading-relaxed text-muted">
            Your enquiry is with us. Someone from Sambeth and Sons will reply within a working day
            — by email or WhatsApp, from {site.email}.
          </p>
          <button
            type="button"
            onClick={reset}
            className="mt-10 text-[11px] font-medium uppercase tracking-[0.22em] text-muted underline underline-offset-4 transition-colors hover:text-ink"
          >
            Start another request
          </button>
        </div>
      ) : (
        <form onSubmit={onSubmit} noValidate>
          <p className="text-[10px] uppercase tracking-[0.26em] text-clay">Booking request</p>

          {/* ————— Progress ————— */}
          <ol className="mt-5 flex items-center gap-4 border-b border-line pb-6">
            {steps.map((label, i) => {
              const done = i < step;
              const active = i === step;
              return (
                <Fragment key={label}>
                  {i > 0 && (
                    <span aria-hidden className={`h-px flex-1 ${done ? "bg-clay/50" : "bg-line"}`} />
                  )}
                  <li
                    aria-current={active ? "step" : undefined}
                    className={`flex items-center gap-2.5 text-[10px] uppercase tracking-[0.2em] ${
                      active ? "text-ink" : done ? "text-bronze-deep" : "text-muted"
                    }`}
                  >
                    <span className={`serif text-lg ${done || active ? "text-clay" : "text-muted"}`}>
                      0{i + 1}
                    </span>
                    <span className="hidden sm:inline">{label}</span>
                  </li>
                </Fragment>
              );
            })}
          </ol>

          <div className="mt-10">
            <p className="text-[10px] uppercase tracking-[0.22em] text-muted">Step {step + 1} of 3</p>
            <h3 className="serif mt-3 text-3xl font-light tracking-[-0.01em]">{stepTitles[step]}</h3>
          </div>

          <div key={step} className="step-in mt-9 space-y-9">
            {step === 0 ? (
              <>
                <Field label="What are we planning? *" htmlFor="occasion" error={errors.occasion}>
                  <select
                    id="occasion"
                    className={inputCls}
                    value={values.occasion}
                    onChange={set("occasion")}
                    {...aria("occasion")}
                  >
                    <option value="">Choose one…</option>
                    {occasions.map((o) => (
                      <option key={o} value={o}>
                        {o}
                      </option>
                    ))}
                  </select>
                </Field>
                <div className="grid gap-9 sm:grid-cols-2">
                  <Field label="When (date or season)" htmlFor="date">
                    <input
                      id="date"
                      type="text"
                      className={inputCls}
                      value={values.date}
                      onChange={set("date")}
                      placeholder="March 2027, or flexible"
                    />
                  </Field>
                  <Field label="Guest count" htmlFor="guests">
                    <input
                      id="guests"
                      type="text"
                      className={inputCls}
                      value={values.guests}
                      onChange={set("guests")}
                      placeholder="320, or a rough number"
                    />
                  </Field>
                </div>
                <Field label="Where" htmlFor="location">
                  <input
                    id="location"
                    type="text"
                    className={inputCls}
                    value={values.location}
                    onChange={set("location")}
                    placeholder="Lekki, Lagos — or somewhere else…"
                  />
                </Field>
              </>
            ) : null}

            {step === 1 ? (
              <>
                <fieldset>
                  <legend className="lbl">I need help with *</legend>
                  <div className="flex flex-wrap gap-2.5 pt-1">
                    {services.map((s) => {
                      const on = values.services.includes(s.title);
                      return (
                        <button
                          key={s.id}
                          type="button"
                          onClick={() => toggleService(s.title)}
                          aria-pressed={on}
                          className={`rounded-full border px-4 py-2 text-[11px] font-medium uppercase tracking-[0.16em] transition-[transform,background-color,border-color,color] duration-200 ease-out active:scale-[0.97] ${
                            on
                              ? "border-clay bg-clay/10 text-clay"
                              : "border-ink/20 text-muted hover:border-ink/50 hover:text-ink"
                          }`}
                        >
                          {s.title}
                        </button>
                      );
                    })}
                  </div>
                  {errors.services ? (
                    <p role="alert" className="mt-2 text-[13px] text-err">
                      {errors.services}
                    </p>
                  ) : null}
                </fieldset>
                <Field label="Budget range" htmlFor="budget">
                  <select id="budget" className={inputCls} value={values.budget} onChange={set("budget")}>
                    <option value="">Select a range…</option>
                    {budgetOptions.map((b) => (
                      <option key={b} value={b}>
                        {b}
                      </option>
                    ))}
                  </select>
                </Field>
                <div className="grid gap-9 sm:grid-cols-2">
                  <Field label="Full name *" htmlFor="name" error={errors.name}>
                    <input
                      id="name"
                      type="text"
                      autoComplete="name"
                      className={inputCls}
                      value={values.name}
                      onChange={set("name")}
                      placeholder="Adaeze Okafor"
                      {...aria("name")}
                    />
                  </Field>
                  <Field label="Email *" htmlFor="email" error={errors.email}>
                    <input
                      id="email"
                      type="email"
                      autoComplete="email"
                      className={inputCls}
                      value={values.email}
                      onChange={set("email")}
                      placeholder="adaeze@example.com"
                      {...aria("email")}
                    />
                  </Field>
                </div>
                <Field label="Telephone" htmlFor="phone" error={errors.phone}>
                  <input
                    id="phone"
                    type="tel"
                    autoComplete="tel"
                    className={inputCls}
                    value={values.phone}
                    onChange={set("phone")}
                    placeholder="+234 …"
                  />
                </Field>
                <Field label="Tell us about it *" htmlFor="message" error={errors.message}>
                  <textarea
                    id="message"
                    rows={5}
                    className={`${inputCls} resize-none`}
                    value={values.message}
                    onChange={set("message")}
                    placeholder="The occasion, the room, the feeling you are after…"
                    {...aria("message")}
                  />
                </Field>
              </>
            ) : null}

            {step === 2 ? (
              <dl>
                {summary.map(([k, v]) => (
                  <div key={k} className="grid gap-1 border-t border-line py-4 sm:grid-cols-12 sm:gap-6">
                    <dt className="text-[10px] uppercase tracking-[0.2em] text-muted sm:col-span-4">{k}</dt>
                    <dd className="text-[15px] leading-snug text-ink sm:col-span-8">{v}</dd>
                  </div>
                ))}
              </dl>
            ) : null}
          </div>

          {submitError ? (
            <p role="alert" className="mt-8 border-l-2 border-err bg-err/[0.06] px-4 py-3 text-sm text-err">
              {submitError}
            </p>
          ) : null}

          <div className="mt-10 flex flex-wrap items-center justify-between gap-6 pt-2">
            {step > 0 ? (
              <button
                type="button"
                onClick={() => goTo(step - 1)}
                className="text-[11px] font-medium uppercase tracking-[0.22em] text-muted underline underline-offset-4 transition-colors hover:text-ink"
              >
                Back
              </button>
            ) : (
              <span />
            )}
            <button
              type="submit"
              disabled={submitting}
              className="group inline-flex items-center gap-3 rounded-full bg-ink px-8 py-4 text-[12px] font-medium uppercase tracking-[0.2em] text-paper transition-[transform,background-color,opacity] duration-200 ease-out hover:bg-clay active:scale-[0.97] disabled:cursor-wait disabled:opacity-70"
            >
              <span>
                {step === 2
                  ? submitting
                    ? "Sending…"
                    : "Send booking request"
                  : "Continue"}
              </span>
              {!submitting ? (
                <Arrow className="w-3.5 transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              ) : null}
            </button>
          </div>
          <p className="mt-6 text-[11px] uppercase tracking-[0.2em] text-muted">
            Fields marked * are required · We reply to every request within a working day
          </p>
        </form>
      )}
    </div>
  );
}