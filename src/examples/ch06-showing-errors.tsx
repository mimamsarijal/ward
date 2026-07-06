// ============================================================
// Chapter 6 - Showing Errors Where They Happen
// ============================================================
// Errors should appear NEXT to the field that caused them.
// We also use accessibility attributes:
//   - aria-invalid  : tells screen readers the field has an error
//   - aria-describedby : links the input to the error message
//   - role="alert"  : announces the error immediately
//   - noValidate    : disables browser's built-in validation
//
// We can extract a reusable <Field> component to keep the form clean.
//
// TODO: Fill in the blanks. Syntax is on screen.
// ============================================================

import { useState } from "react";

// TODO: Complete this reusable Field component
type FieldProps = {
  id: string;
  name: string;
  label: string;
  type?: string;
  value: string;
  error?: string;
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
};

function Field({ id, name, label, type = "text", value, error, onChange }: FieldProps) {
  // TODO: Create a unique error ID using the field's id
  const errorId = `${id}-error`;

  return (
    <div className="field">
      <label htmlFor={id}>
        {label}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        // TODO: Set aria-invalid to true when there's an error
        aria-invalid={/* ________ */ ? true : undefined}
        // TODO: Link to the error message via aria-describedby
        aria-describedby={/* ________ */ ? errorId : undefined}
      />
      {/* TODO: Only render the error paragraph when error exists */}
      {error && (
        <p id={errorId} className="error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

// ============================================================
// PatientForm using the reusable Field component
// ============================================================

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

  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // TODO: Validate the form and set errors
    const nextErrors = validatePatientForm(form);
    setErrors(nextErrors);

    // TODO: If there are errors, don't submit
    if (Object.keys(nextErrors).length > 0) return;

    console.log("Form submitted:", form);
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <Field id="fullName" name="fullName" label="Full name" value={form.fullName} onChange={handleChange} error={errors.fullName} />
      <Field id="age"      name="age"      label="Age"      type="number" value={form.age} onChange={handleChange} error={errors.age} />
      <Field id="phone"    name="phone"    label="Phone"    value={form.phone} onChange={handleChange} error={errors.phone} />
      <Field id="email"    name="email"    label="Email"    type="email" value={form.email} onChange={handleChange} error={errors.email} />
      <button type="submit">Save patient</button>
    </form>
  );
}
