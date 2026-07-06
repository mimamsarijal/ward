// ============================================================
// Chapter 8 - The Submission Flow: Validate, Send, Confirm, Reset
// ============================================================
// When the user clicks "Submit", the application must do four
// things in ORDER:
//   1. Stop the browser from reloading (preventDefault)
//   2. Run validation
//   3. If valid: send data to server; if invalid: show errors
//   4. After server accepts: confirm success and reset
//
// We use a STATUS union type instead of separate booleans.
// The form can be idle, submitting, success, or error.
//
// TODO: Fill in the blanks. Syntax is on screen.
// ============================================================

import { useState } from "react";

// TODO: Define the Status union type
type Status = /* ________ */;

type PatientFormState = {
  fullName: string;
  age: string;
  phone: string;
  email: string;
};

type FormErrors = Partial<Record<keyof PatientFormState, string>>;

const emptyPatient: PatientFormState = {
  fullName: "",
  age: "",
  phone: "",
  email: "",
};

function validatePatientForm(values: PatientFormState): FormErrors {
  const errors: FormErrors = {};
  if (!values.fullName.trim()) errors.fullName = "Full name is required";
  if (!values.age) errors.age = "Age is required";
  if (!values.phone.trim()) errors.phone = "Phone is required";
  if (!values.email.trim()) errors.email = "Email is required";
  return errors;
}

export function PatientForm() {
  const [form, setForm] = useState<PatientFormState>(emptyPatient);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [submitError, setSubmitError] = useState<string | null>(null);

  function handleChange(
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    // TODO: Step 1 - Prevent the browser from reloading
    event.preventDefault();

    // TODO: Step 2 - Set status to "submitting" and clear previous errors
    setStatus(/* ________ */);
    setSubmitError(/* ________ */);

    // TODO: Step 3 - Run validation
    const nextErrors = validatePatientForm(form);
    setErrors(nextErrors);

    // TODO: Step 4 - If validation fails, go back to idle and stop
    if (Object.keys(nextErrors).length > 0) {
      setStatus(/* ________ */);
      return;
    }

    // TODO: Step 5 - Send data to the server (fetch POST to /api/patients)
    try {
      const response = await fetch(/* ________ */, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      // TODO: Step 6 - Handle server error
      if (/* ________ */) {
        throw new Error(`Server error: ${response.status}`);
      }

      // TODO: Step 7 - On success: show message and reset form
      setStatus(/* ________ */);
      setForm(emptyPatient);
    } catch (error) {
      // TODO: Step 8 - On error: show the error message
      setStatus(/* ________ */);
      setSubmitError(error instanceof Error ? error.message : "Unknown error");
    }
  }

  const isSubmitting = status === "submitting";

  return (
    <form onSubmit={handleSubmit} noValidate>
      {/* TODO: Show success message when status is "success" */}
      {status === "success" && <p role="status">Patient saved successfully.</p>}

      {/* TODO: Show error message when there's a submit error */}
      {submitError && <p role="alert">{submitError}</p>}

      <div className="field">
        <label htmlFor="fullName">Full name</label>
        <input id="fullName" name="fullName" value={form.fullName} onChange={handleChange} aria-invalid={Boolean(errors.fullName)} />
        {errors.fullName && <p role="alert">{errors.fullName}</p>}
      </div>

      <div className="field">
        <label htmlFor="age">Age</label>
        <input id="age" name="age" type="number" value={form.age} onChange={handleChange} aria-invalid={Boolean(errors.age)} />
        {errors.age && <p role="alert">{errors.age}</p>}
      </div>

      <div className="field">
        <label htmlFor="phone">Phone</label>
        <input id="phone" name="phone" value={form.phone} onChange={handleChange} aria-invalid={Boolean(errors.phone)} />
        {errors.phone && <p role="alert">{errors.phone}</p>}
      </div>

      <div className="field">
        <label htmlFor="email">Email</label>
        <input id="email" name="email" type="email" value={form.email} onChange={handleChange} aria-invalid={Boolean(errors.email)} />
        {errors.email && <p role="alert">{errors.email}</p>}
      </div>

      {/* TODO: Disable button while submitting, change label */}
      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Saving patient..." : "Save patient"}
      </button>
    </form>
  );
}
