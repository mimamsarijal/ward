// ============================================================
// Chapter 12 - Form Best Practices (FINAL VERSION)
// ============================================================
// This is the COMPLETE PatientForm — the final version that
// the student built incrementally across all 12 chapters.
//
// It demonstrates ALL the concepts taught in this module:
//   ✓ Controlled components (Ch.1)
//   ✓ One state object, one handler (Ch.2)
//   ✓ Multi-field form with TypeScript (Ch.3)
//   ✓ Reusable handler for text/select/textarea (Ch.4)
//   ✓ Form validation with pure function (Ch.5)
//   ✓ Errors shown next to each field (Ch.6)
//   ✓ Good, actionable error messages (Ch.7)
//   ✓ Full submission flow: idle → submitting → success/error (Ch.8)
//   ✓ event.preventDefault() (Ch.9)
//   ✓ Reset on success + manual reset button (Ch.10)
//   ✓ Reusable validators (Ch.11)
//   ✓ Best practices: aria, autocomplete, fieldset, focus (Ch.12)
//
// No blanks here — this is the reference implementation.
// ============================================================

import { useState, useRef } from "react";
import {
  required,
  minLength,
  email,
  phone,
  integerInRange,
  validateForm,
  type ValidatorResult,
} from "./ch11-reusable-validators";

// ============================================================
// Types
// ============================================================

type PatientFormState = {
  fullName: string;
  age: string;
  email: string;
  phone: string;
  reasonForVisit: string;
};

type Status = "idle" | "submitting" | "success" | "error";

// ============================================================
// Field-level validators declaration
// ============================================================

const patientValidators = {
  fullName: [
    (v: string): ValidatorResult => required(v, "Full name"),
    (v: string): ValidatorResult => minLength(v, 2, "Full name"),
  ],
  age: [(v: string): ValidatorResult => integerInRange(v, 0, 120, "Age")],
  email: [(v: string): ValidatorResult => email(v)],
  phone: [(v: string): ValidatorResult => phone(v)],
  reasonForVisit: [
    (v: string): ValidatorResult => required(v, "Reason for visit"),
    (v: string): ValidatorResult => minLength(v, 5, "Reason for visit"),
  ],
};

// ============================================================
// Initial state constant (lives outside the component)
// ============================================================

const emptyPatient: PatientFormState = {
  fullName: "",
  age: "",
  email: "",
  phone: "",
  reasonForVisit: "",
};

// ============================================================
// Reusable Field component
// ============================================================

type FieldProps = {
  id: string;
  name: string;
  label: string;
  type?: string;
  required?: boolean;
  autoComplete?: string;
  value: string;
  error?: string;
  onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => void;
};

function Field({
  id, name, label, type = "text", required: isRequired,
  autoComplete, value, error, onChange,
}: FieldProps) {
  const errorId = `${id}-error`;
  return (
    <div className="field">
      <label htmlFor={id}>
        {label}
        {isRequired && <span aria-hidden="true"> *</span>}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        autoComplete={autoComplete}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        className={error ? "input input-error" : "input"}
      />
      {error && (
        <p id={errorId} className="error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

// ============================================================
// PatientForm component — THE FINAL VERSION
// ============================================================

type PatientFormProps = {
  onSubmit: (patient: PatientFormState) => Promise<void>;
};

export function PatientForm({ onSubmit }: PatientFormProps) {
  const [form, setForm] = useState<PatientFormState>(emptyPatient);
  const [errors, setErrors] = useState<Partial<Record<keyof PatientFormState, string>>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [submitError, setSubmitError] = useState<string | null>(null);

  const firstFieldRef = useRef<HTMLInputElement>(null);

  const isSubmitting = status === "submitting";

  // Generic handler for all input types
  function handleChange(
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) {
    const target = event.target;

    if (target.type === "checkbox") {
      const { name, checked } = target;
      setForm((prev) => ({ ...prev, [name]: checked }));
      return;
    }

    const { name, value } = target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  // Reset everything
  function handleReset() {
    setForm(emptyPatient);
    setErrors({});
    setStatus("idle");
    setSubmitError(null);
    firstFieldRef.current?.focus();
  }

  // Full submission flow
  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setStatus("submitting");
    setSubmitError(null);

    // Validate using the reusable validators
    const nextErrors = validateForm(form, patientValidators);
    setErrors(nextErrors);

    const hasErrors = Object.keys(nextErrors).length > 0;
    if (hasErrors) {
      setStatus("idle");
      // Focus the first invalid field for keyboard users
      const firstErrorField = Object.keys(nextErrors)[0];
      document.getElementById(firstErrorField)?.focus();
      return;
    }

    try {
      await onSubmit(form);
      setStatus("success");
      setForm(emptyPatient);
      firstFieldRef.current?.focus();
    } catch (error) {
      setStatus("error");
      setSubmitError(error instanceof Error ? error.message : "An unexpected error occurred. Please try again.");
    }
  }

  return (
    <form onSubmit={handleSubmit} onReset={handleReset} noValidate aria-busy={isSubmitting}>
      {/* Status messages */}
      {status === "success" && (
        <p className="success-message" role="status">
          Patient saved successfully.
        </p>
      )}
      {submitError && (
        <p className="error-message" role="alert">
          {submitError}
        </p>
      )}

      {/* Form fields grouped in a fieldset that disables on submit */}
      <fieldset disabled={isSubmitting}>
        <legend>Patient details</legend>

        <Field
          id="fullName"
          name="fullName"
          label="Full name"
          required
          autoComplete="name"
          value={form.fullName}
          onChange={handleChange}
          error={errors.fullName}
        />

        <Field
          id="age"
          name="age"
          label="Age"
          type="number"
          required
          autoComplete="bday-year"
          value={form.age}
          onChange={handleChange}
          error={errors.age}
        />

        <Field
          id="email"
          name="email"
          label="Email"
          type="email"
          required
          autoComplete="email"
          value={form.email}
          onChange={handleChange}
          error={errors.email}
        />

        <Field
          id="phone"
          name="phone"
          label="Phone"
          type="tel"
          required
          autoComplete="tel"
          value={form.phone}
          onChange={handleChange}
          error={errors.phone}
        />

        <div className="field">
          <label htmlFor="reasonForVisit">
            Reason for visit <span aria-hidden="true"> *</span>
          </label>
          <textarea
            id="reasonForVisit"
            name="reasonForVisit"
            value={form.reasonForVisit}
            onChange={handleChange}
            aria-invalid={Boolean(errors.reasonForVisit)}
            aria-describedby={errors.reasonForVisit ? "reasonForVisit-error" : undefined}
            placeholder="Briefly describe the reason for your visit"
            rows={3}
          />
          {errors.reasonForVisit && (
            <p id="reasonForVisit-error" className="error" role="alert">
              {errors.reasonForVisit}
            </p>
          )}
        </div>
      </fieldset>

      {/* Action buttons */}
      <div className="actions">
        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Saving patient..." : "Save patient"}
        </button>
        <button type="reset" disabled={isSubmitting}>
          Reset form
        </button>
      </div>
    </form>
  );
}
