"use client";

import { useState, type FormEvent } from "react";
import { IconClinic, IconHome, IconVideo } from "./icons";

const modes = [
  { value: "home", label: "Home Visit", Icon: IconHome, amount: 800 },
  { value: "clinic", label: "Clinic", Icon: IconClinic, amount: 500 },
  { value: "online", label: "Tele-Rehab", Icon: IconVideo, amount: 300 },
] as const;

const times = [
  "10:00 AM",
  "11:30 AM",
  "02:00 PM",
  "04:30 PM",
  "06:00 PM",
];

const inputClass =
  "mt-1 w-full rounded-xl border border-navy-500 bg-navy-900 px-4 py-3 text-white placeholder:text-navy-300 focus:border-gold-400 focus:outline-none";

const labelClass = "block text-sm font-semibold text-navy-100";

function todayInPatna() {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

export default function HeroForm() {
  const [step, setStep] = useState(1);
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");
  const [mode, setMode] = useState<(typeof modes)[number]["value"] | "">("");
  const [appointmentDate, setAppointmentDate] = useState("");
  const [appointmentTime, setAppointmentTime] = useState("");
  const [locationDetails, setLocationDetails] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [requestReceived, setRequestReceived] = useState(false);

  function showStep(nextStep: number) {
    setError("");
    setStep(nextStep);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;

    setError("");

    if (step === 1) {
      if (!name.trim()) {
        setError("Please enter your name.");
        return;
      }

      if (!/^[6-9]\d{9}$/.test(mobile)) {
        setError("Please enter a valid 10-digit Indian mobile number.");
        return;
      }

      showStep(2);
      return;
    }

    const selectedMode = modes.find((option) => option.value === mode);

    if (!selectedMode) {
      setError("Please choose a consultation mode.");
      return;
    }

    if (step === 2) {
      showStep(3);
      return;
    }

    if (
      !appointmentDate ||
      appointmentDate < todayInPatna() ||
      !times.includes(appointmentTime)
    ) {
      setError("Please select a valid preferred date and time.");
      return;
    }

    if (mode === "home" && !locationDetails.trim()) {
      setError("Please enter your locality for the home visit.");
      return;
    }

    setSubmitting(true);

    try {
      const response = await fetch("/api/admin/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          patientName: name.trim(),
          mobile,
          mode,
          appointmentDate,
          appointmentTime,
          locationDetails:
            mode === "home" ? locationDetails.trim() : undefined,
          amount: selectedMode.amount,
        }),
      });

      const result = await response.json().catch(() => null);

      if (!response.ok || result?.success !== true) {
        const message =
          typeof result?.message === "string"
            ? result.message
            : "We could not save your request. Please try again.";

        setError(message);
        return;
      }

      setRequestReceived(true);
    } catch {
      setError(
        "We could not check whether your request was saved. Please contact Urban Rehab before submitting again.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  if (requestReceived) {
    return (
      <div role="status" className="px-6 py-10 text-center sm:px-8">
        <span
          aria-hidden="true"
          className="mx-auto mb-4 grid size-12 place-items-center rounded-full bg-gold-400/15 text-xl text-gold-300"
        >
          ✓
        </span>
        <h3 className="font-serif text-2xl font-bold text-white">
          Request received
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-navy-100">
          Our team will contact you to confirm availability, timing and charges.
        </p>
      </div>
    );
  }

  const heading =
    step === 1
      ? "Request an Appointment"
      : step === 2
        ? "Choose Your Consultation"
        : "Choose a Preferred Time";

  return (
    <form
      onSubmit={handleSubmit}
      aria-labelledby="hero-booking-heading"
      className="p-6 sm:p-8"
    >
      <div className="mb-6 text-center">
        <p className="mb-2 text-xs font-semibold text-gold-300">
          Step {step} of 3
        </p>
        <h3
          id="hero-booking-heading"
          className="font-serif text-2xl font-bold text-white"
        >
          {heading}
        </h3>
      </div>

      {step === 1 && (
        <div className="space-y-4">
          <label className={labelClass}>
            Full name
            <input
              className={inputClass}
              autoComplete="name"
              maxLength={120}
              value={name}
              onChange={(event) => setName(event.target.value)}
            />
          </label>

          <label className={labelClass}>
            Mobile number
            <input
              type="tel"
              inputMode="numeric"
              autoComplete="tel-national"
              className={inputClass}
              value={mobile}
              onChange={(event) =>
                setMobile(event.target.value.replace(/\D/g, "").slice(0, 10))
              }
            />
          </label>

          <div className="grid grid-cols-2 gap-3">
            <label className={labelClass}>
              Age (optional)
              <input
                type="number"
                min={0}
                max={120}
                className={inputClass}
                value={age}
                onChange={(event) => setAge(event.target.value)}
              />
            </label>

            <label className={labelClass}>
              Gender (optional)
              <select
                className={inputClass}
                value={gender}
                onChange={(event) => setGender(event.target.value)}
              >
                <option value="">Select</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
                <option value="prefer_not_to_say">Prefer not to say</option>
              </select>
            </label>
          </div>
        </div>
      )}

      {step === 2 && (
        <fieldset className="grid grid-cols-3 gap-2">
          <legend className="sr-only">Consultation mode</legend>
          {modes.map(({ value, label, Icon }) => (
            <label key={value} className="cursor-pointer">
              <input
                type="radio"
                name="consultationMode"
                value={value}
                checked={mode === value}
                onChange={() => setMode(value)}
                className="peer sr-only"
              />
              <span className="flex h-full flex-col items-center justify-center gap-2 rounded-xl border border-navy-500 px-2 py-4 text-center text-xs font-bold text-white peer-checked:border-gold-400 peer-checked:bg-gold-400/10 peer-checked:text-gold-300 peer-focus-visible:outline-2 peer-focus-visible:outline-gold-400">
                <Icon size={20} />
                {label}
              </span>
            </label>
          ))}
        </fieldset>
      )}

      {step === 3 && (
        <div className="space-y-4">
          <div className="grid gap-3 sm:grid-cols-2">
            <label className={labelClass}>
              Preferred date
              <input
                type="date"
                min={todayInPatna()}
                value={appointmentDate}
                onChange={(event) => setAppointmentDate(event.target.value)}
                className={`${inputClass} [color-scheme:dark]`}
              />
            </label>

            <label className={labelClass}>
              Preferred time (IST)
              <select
                className={inputClass}
                value={appointmentTime}
                onChange={(event) => setAppointmentTime(event.target.value)}
              >
                <option value="">Select time</option>
                {times.map((time) => (
                  <option key={time} value={time}>
                    {time}
                  </option>
                ))}
              </select>
            </label>
          </div>

          {mode === "home" && (
            <label className={labelClass}>
              Locality in Patna
              <input
                className={inputClass}
                maxLength={200}
                value={locationDetails}
                onChange={(event) => setLocationDetails(event.target.value)}
              />
            </label>
          )}

          <p className="text-xs leading-relaxed text-navy-100">
            We’ll confirm your preferred time by phone based on availability.
          </p>
        </div>
      )}

      {error && (
        <p role="alert" className="mt-4 rounded-lg bg-red-950/60 p-3 text-sm text-red-200">
          {error}
        </p>
      )}

      <div className="mt-6 flex gap-3">
        {step > 1 && (
          <button
            type="button"
            disabled={submitting}
            onClick={() => showStep(step - 1)}
            className="rounded-xl border border-navy-500 px-4 py-3 text-sm font-bold text-white disabled:opacity-50"
          >
            Back
          </button>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="flex-1 rounded-xl bg-gold-400 px-4 py-3 text-sm font-extrabold text-navy-950 transition-colors hover:bg-gold-300 disabled:cursor-wait disabled:opacity-60"
        >
          {submitting ? "Sending…" : step === 3 ? "Send Request" : "Next Step"}
        </button>
      </div>
    </form>
  );
}
