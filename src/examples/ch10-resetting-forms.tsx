// ============================================================
// Chapter 10 - Resetting Forms the Right Way
// ============================================================
// After the user submits a form, what should happen?
//   1. RESET to empty after SUCCESS — for one-time forms
//   2. Reset to saved values after CANCEL — for editing
//   3. Do NOT reset at all — for forms that stay on screen
//
// Rules:
//   - The initial state constant should live OUTSIDE the component
//   - Reset only on SUCCESS, never on error
//   - A manual reset button is a useful affordance
//
// TODO: Fill in the blanks. Syntax is on screen.
// ============================================================

import React, { useState } from "react";

// TODO: Move the initial state OUTSIDE the component (above)
const INITIAL_FORM = { fullName: "", email: "" };

export function SimpleForm() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [success, setSuccess] = useState(false);

  function handleChange(event:React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSuccess(true);
    // TODO: Reset form to initial values after successful submit
    setForm(INITIAL_FORM);
  }

  return (
    <form onSubmit={handleSubmit}>
      {success && <p>Form submitted</p>}
      <input name="fullName" value={form.fullName} onChange={handleChange} placeholder="Full name" />
      <input name="email" value={form.email} onChange={handleChange} placeholder="Email" />
      <button type="submit">Send</button>
    </form>
  );
}

// ============================================================
// Exercise: Add a manual reset button + error handling
// ============================================================

type PatientFormState = {
  fullName: string;
  age: string;
  phone: string;
};

const emptyPatient: PatientFormState = {
  fullName: "",
  age: "",
  phone: "",
};

function validate(values: PatientFormState) {
  const errors: Partial<Record<keyof PatientFormState, string>> = {};
  if (!values.fullName.trim()) errors.fullName = "Full name is required";
  if (!values.age) errors.age = "Age is required";
  if (!values.phone) errors.phone = "Phone is required";
  return errors;
}

export function PatientForm() {
  const [form, setForm] = useState<PatientFormState>(emptyPatient);
  const [errors, setErrors] = useState<Partial<Record<keyof PatientFormState, string>>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [submitError, setSubmitError] = useState<string | null>(null);

  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  // TODO: Complete the reset handler
  function handleReset() {
    // Reset the form, errors, and status
    setForm(/* ________ */);
    setErrors(/* ________ */);
    setStatus("idle");
    setSubmitError(null);
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");
    setSubmitError(null);

    const nextErrors = validate(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setStatus("idle");
      return;
    }

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // TODO: On success, reset the form to EMPTY (not initialValues)
      setStatus("success");
      setForm(emptyPatient);
    } catch (error) {
      // BUG: Should we reset on error? NO! Keep the user's data.
      setStatus("error");
      setSubmitError(error instanceof Error ? error.message : "Unknown error");
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      {status === "success" && <p role="status">Patient saved successfully.</p>}
      {submitError && <p role="alert">{submitError}</p>}

      <div>
        <label htmlFor="fullName">Full name</label>
        <input id="fullName" name="fullName" value={form.fullName} onChange={handleChange} aria-invalid={Boolean(errors.fullName)} />
        {errors.fullName && <p role="alert">{errors.fullName}</p>}
      </div>

      <div>
        <label htmlFor="age">Age</label>
        <input id="age" name="age" type="number" value={form.age} onChange={handleChange} aria-invalid={Boolean(errors.age)} />
        {errors.age && <p role="alert">{errors.age}</p>}
      </div>

      <div>
        <label htmlFor="phone">Phone</label>
        <input id="phone" name="phone" value={form.phone} onChange={handleChange} aria-invalid={Boolean(errors.phone)} />
        {errors.phone && <p role="alert">{errors.phone}</p>}
      </div>

      <div className="actions">
        <button type="submit" disabled={status === "submitting"}>
          {status === "submitting" ? "Saving..." : "Save patient"}
        </button>
        {/* TODO: Add a Reset button that calls handleReset */}
        {/* <button type="button" onClick={________} disabled={status === "submitting"}>Reset</button> */}
      </div>
    </form>
  );
}
