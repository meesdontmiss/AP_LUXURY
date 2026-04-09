"use client";

import { useState, useTransition } from "react";
import {
  consultationInitialValues,
  type ConsultationPayload,
  validateConsultationPayload,
} from "@/lib/validation";

type ConsultationFormProps = {
  compact?: boolean;
};

type ApiResponse =
  | { ok: true; message: string }
  | { ok: false; errors?: Partial<Record<keyof ConsultationPayload, string>>; message: string };

const propertyTypes = [
  "Single-family home",
  "Condo or townhouse",
  "Estate property",
  "Furnished rental / Airbnb",
  "Other",
];

const occupancyOptions = [
  "Primary residence with frequent travel",
  "Second home",
  "Absentee / out-of-town",
  "Overseas owner",
  "Rental / guest property",
];

const services = [
  "Home Watch & Readiness",
  "Maintenance & Vendor Coordination",
  "Project Oversight",
  "Household Admin & Logistics",
  "Airbnb / Guest Turnover Support",
];

const schedules = [
  "As soon as possible",
  "Within 2 weeks",
  "Within 30 days",
  "Planning ahead",
];

const budgetRanges = [
  "$500-$1,500 / month",
  "$1,500-$3,000 / month",
  "$3,000-$6,000 / month",
  "$6,000+ / month",
  "Project-based / one-time support",
];

export function ConsultationForm({ compact = false }: ConsultationFormProps) {
  const [values, setValues] = useState(consultationInitialValues);
  const [errors, setErrors] = useState<Partial<Record<keyof ConsultationPayload, string>>>({});
  const [serverMessage, setServerMessage] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  function handleChange(
    key: keyof ConsultationPayload,
    value: ConsultationPayload[keyof ConsultationPayload],
  ) {
    setValues((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setServerMessage(null);

    const validation = validateConsultationPayload(values);

    if (!validation.success) {
      setErrors(validation.errors);
      return;
    }

    startTransition(async () => {
      const response = await fetch("/api/consultation", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(validation.data),
      });

      const result = (await response.json()) as ApiResponse;

      if (!response.ok || !result.ok) {
        setServerMessage(result.message);
        if ("errors" in result && result.errors) {
          setErrors(result.errors);
        }
        return;
      }

      setValues(consultationInitialValues);
      setErrors({});
      setServerMessage(result.message);
    });
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={`surface rounded-[2rem] border border-white/60 ${compact ? "p-6 sm:p-8" : "p-6 sm:p-10"}`}
    >
      <div className={compact ? "mb-7" : "mb-8"}>
        <p className="text-xs uppercase tracking-[0.2em] text-[var(--gold)]">
          Consultation intake
        </p>
        <h2 className="mt-4 font-[family-name:var(--font-editorial)] text-4xl leading-none tracking-[-0.05em]">
          Tell us about the property
        </h2>
        <p className="mt-4 text-sm leading-7 text-[var(--ink-muted)]">
          Your submission can flow to HubSpot or a custom webhook through the
          CRM layer in `src/lib/crm.ts`. Until credentials are added, the form
          stores submissions through a development stub.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <Field
          label="Full name"
          name="fullName"
          value={values.fullName}
          error={errors.fullName}
          onChange={handleChange}
          placeholder="Atala Perez"
        />
        <Field
          label="Email"
          name="email"
          value={values.email}
          error={errors.email}
          onChange={handleChange}
          placeholder="you@example.com"
          type="email"
        />
        <Field
          label="Phone"
          name="phone"
          value={values.phone}
          error={errors.phone}
          onChange={handleChange}
          placeholder="(310) 555-0142"
        />
        <Field
          label="Property neighborhood"
          name="neighborhood"
          value={values.neighborhood}
          error={errors.neighborhood}
          onChange={handleChange}
          placeholder="Brentwood"
        />
        <SelectField
          label="Property type"
          name="propertyType"
          value={values.propertyType}
          error={errors.propertyType}
          onChange={handleChange}
          options={propertyTypes}
        />
        <SelectField
          label="Occupancy status"
          name="occupancyStatus"
          value={values.occupancyStatus}
          error={errors.occupancyStatus}
          onChange={handleChange}
          options={occupancyOptions}
        />
        <SelectField
          label="Service needed"
          name="serviceNeeded"
          value={values.serviceNeeded}
          error={errors.serviceNeeded}
          onChange={handleChange}
          options={services}
        />
        <SelectField
          label="Preferred schedule"
          name="preferredSchedule"
          value={values.preferredSchedule}
          error={errors.preferredSchedule}
          onChange={handleChange}
          options={schedules}
        />
        <div className="md:col-span-2">
          <SelectField
            label="Budget range"
            name="budgetRange"
            value={values.budgetRange}
            error={errors.budgetRange}
            onChange={handleChange}
            options={budgetRanges}
          />
        </div>
        <div className="md:col-span-2">
          <label className="field-label" htmlFor="notes">
            Notes
          </label>
          <textarea
            id="notes"
            className="field min-h-36 resize-y"
            placeholder="Tell us about the home, any current vendor or maintenance needs, and what level of support would be most helpful."
            value={values.notes}
            onChange={(event) => handleChange("notes", event.target.value)}
          />
          {errors.notes ? <p className="mt-2 text-sm text-[#9c4e3f]">{errors.notes}</p> : null}
        </div>
      </div>

      <div className="mt-8 flex flex-col gap-4 border-t border-[var(--line)] pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="fine-print max-w-xl">
          Automation path: form submission, CRM capture, confirmation email,
          internal alert, and booking link handoff.
        </p>
        <button type="submit" className="button-primary" disabled={isPending}>
          {isPending ? "Submitting..." : "Request a Consultation"}
        </button>
      </div>

      {serverMessage ? (
        <p className="mt-4 text-sm text-[var(--ink-muted)]">{serverMessage}</p>
      ) : null}
    </form>
  );
}

type SharedFieldProps = {
  label: string;
  name: keyof ConsultationPayload;
  value: string;
  error?: string;
  onChange: (
    key: keyof ConsultationPayload,
    value: ConsultationPayload[keyof ConsultationPayload],
  ) => void;
};

function Field({
  label,
  name,
  value,
  error,
  onChange,
  placeholder,
  type = "text",
}: SharedFieldProps & { placeholder: string; type?: string }) {
  return (
    <div>
      <label className="field-label" htmlFor={name}>
        {label}
      </label>
      <input
        id={name}
        type={type}
        className="field"
        placeholder={placeholder}
        value={value}
        onChange={(event) => onChange(name, event.target.value)}
      />
      {error ? <p className="mt-2 text-sm text-[#9c4e3f]">{error}</p> : null}
    </div>
  );
}

function SelectField({
  label,
  name,
  value,
  error,
  onChange,
  options,
}: SharedFieldProps & { options: string[] }) {
  return (
    <div>
      <label className="field-label" htmlFor={name}>
        {label}
      </label>
      <select
        id={name}
        className="field"
        value={value}
        onChange={(event) => onChange(name, event.target.value)}
      >
        <option value="">Select an option</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
      {error ? <p className="mt-2 text-sm text-[#9c4e3f]">{error}</p> : null}
    </div>
  );
}
