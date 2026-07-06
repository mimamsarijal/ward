// ============================================================
// Chapter 7 - Writing Good Error Messages
// ============================================================
// A good error message is:
//   1. SPECIFIC - names the field
//   2. ACTIONABLE - tells the user what to do
//   3. POLITE - does not blame the user
//
// ❌ "Invalid"     ✅ "Email address is required"
// ❌ "Error"       ✅ "Password must be at least 8 characters"
// ❌ "Wrong"       ✅ "Phone number must be 10 digits"
// ❌ "Bad format"  ✅ "Date must look like YYYY-MM-DD"
//
// We can use helper functions to keep messages consistent.
//
// TODO: Complete the helper functions and validation rules.
// ============================================================

import { useState } from "react";

// ============================================================
// TODO: Complete these message helper functions
// ============================================================

// TODO: return "Please enter your {label}."
function requiredMessage(label: string): string {
  return /* ________ */;
}

// TODO: return "{label} must be at least {length} characters long."
function tooShortMessage(label: string, length: number): string {
  return /* ________ */;
}

// TODO: return "{label} must look like {example}."
function formatMessage(label: string, example: string): string {
  return /* ________ */;
}

// ============================================================
// Form Types
// ============================================================

type PatientFormState = {
  fullName: string;
  age: string;
  email: string;
  phone: string;
};

type FormErrors = Partial<Record<keyof PatientFormState, string>>;

const emptyPatient: PatientFormState = {
  fullName: "",
  age: "",
  email: "",
  phone: "",
};

// ============================================================
// TODO: Complete the validate function with GOOD messages
// ============================================================

function validatePatientForm(values: PatientFormState): FormErrors {
  const errors: FormErrors = {};

  // TODO: Use the helper functions for consistent messages
  if (!values.fullName.trim()) {
    errors.fullName = requiredMessage("Full name");
  } else if (values.fullName.trim().length < 2) {
    errors.fullName = tooShortMessage("Full name", 2);
  }

  if (!values.age) {
    errors.age = requiredMessage("Age");
  } else {
    const age = Number(values.age);
    if (Number.isNaN(age)) {
      errors.age = "Age must be a number.";
    } else if (age < 0 || age > 120) {
      errors.age = "Age must be between 0 and 120.";
    }
  }

  if (!values.email.trim()) {
    errors.email = requiredMessage("Email");
    // TODO: Check if email looks like name@example.com using a regex
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = formatMessage("Email", "name@example.com");
  }

  if (!values.phone.trim()) {
    errors.phone = requiredMessage("Phone");
    // TODO: Check phone format (digits, spaces, hyphens, parentheses, plus sign, 7-20 chars)
  } else if (!/^[0-9+\-\s()]{7,20}$/.test(values.phone.trim())) {
    errors.phone = formatMessage("Phone", "98XXXXXXXX");
  }

  return errors;
}

// ============================================================
// Form Component
// ============================================================

function Field({
  id, name, label, type = "text", value, error, onChange
}: {
  id: string; name: string; label: string; type?: string;
  value: string; error?: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}) {
  return (
    <div>
      <label htmlFor={id}>{label}</label>
      <input
        id={id} name={name} type={type}
        value={value} onChange={onChange}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
      />
      {error && <p id={`${id}-error`} role="alert" style={{ color: "red" }}>{error}</p>}
    </div>
  );
}

export function PatientForm() {
  const [form, setForm] = useState<PatientFormState>(emptyPatient);
  const [errors, setErrors] = useState<FormErrors>({});

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const nextErrors = validatePatientForm(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    console.log("Submitted:", form);
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <Field id="fullName" name="fullName" label="Full name" value={form.fullName} onChange={handleChange} error={errors.fullName} />
      <Field id="age"      name="age"      label="Age"      type="number" value={form.age} onChange={handleChange} error={errors.age} />
      <Field id="email"    name="email"    label="Email"    type="email"  value={form.email} onChange={handleChange} error={errors.email} />
      <Field id="phone"    name="phone"    label="Phone"    value={form.phone} onChange={handleChange} error={errors.phone} />
      <button type="submit">Save patient</button>
    </form>
  );
}
