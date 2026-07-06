// ============================================================
// Chapter 5 - Form Validation: Why Bad Data Is Expensive
// ============================================================
// Validation is the act of refusing bad data BEFORE the form
// is accepted. We write a PURE function that takes the form
// values and returns an errors object.
//
//   function validate(values) {
//     const errors = {};
//     if (!values.fullName) errors.fullName = "...";
//     return errors;
//   }
//
// If the errors object is empty, the form is valid.
//
// TODO: Fill in the validation rules below.
// ============================================================

import { useState } from "react";

export function ContactForm() {
  const [form, setForm] = useState({ fullName: "", email: "" });
 
const [errors, setErrors] = useState<{ fullName?: string; email?: string }>({});

  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  // TODO: Complete this validation function
  function validate(values: { fullName: string; email: string }) {
    const nextErrors: { fullName?: string; email?: string } = {};

    // TODO: Check if fullName is empty (remember to trim!)
    if (errors.fullName= "") {
      nextErrors.fullName = "Full name is required";
    }

    // TODO: Check if email is empty
    if () {
      nextErrors.email = "Email is required";
    }

    return nextErrors;
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // TODO: Call validate and store the result in state
    const nextErrors = validate();
    setErrors(nextErrors);

    // TODO: If there are errors, stop here
    if () return;

    // send data here
    console.log("Form submitted:", form);
  }

  return (
    <form onSubmit={handleSubmit}>
      <input name="fullName" value={form.fullName} onChange={handleChange} placeholder="Full name" />
      {errors.fullName && <p role="alert">{errors.fullName}</p>}

      <input name="email" value={form.email} onChange={handleChange} placeholder="Email" />
      {errors.email && <p role="alert">{errors.email}</p>}

      <button type="submit">Send</button>
    </form>
  );
}

// ============================================================
// Exercise: Add age and phone validation
// ============================================================

export function PatientForm() {
  const [form, setForm] = useState({ fullName: "", age: "", phone: "" });
  const [errors, setErrors] = useState<{ fullName?: string; age?: string; phone?: string }>({});

  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function validate(values: { fullName: string; age: string; phone: string }) {
    const nextErrors: { fullName?: string; age?: string; phone?: string } = {};

    if (!values.fullName.trim()) {
      nextErrors.fullName = "Full name is required";
    }

    if (!values.age) {
      nextErrors.age = "Age is required";
    } else {
      // TODO: Check that age is a valid number between 0 and 120
      const age = Number(values.age);
      if () {
        nextErrors.age = "Age must be a number between 0 and 120";
      }
    }

    if (!values.phone) {
      nextErrors.phone = "Phone is required";
      // TODO: Check that phone is at least 7 characters
    } else if (/* ________ */) {
      nextErrors.phone = "Phone is too short";
    }

    return nextErrors;
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    console.log("Form submitted:", form);
  }

  return (
    <form onSubmit={handleSubmit}>
      <input name="fullName" value={form.fullName} onChange={handleChange} placeholder="Full name" />
      {errors.fullName && <p role="alert">{errors.fullName}</p>}

      <input name="age" value={form.age} onChange={handleChange} placeholder="Age" />
      {errors.age && <p role="alert">{errors.age}</p>}

      <input name="phone" value={form.phone} onChange={handleChange} placeholder="Phone" />
      {errors.phone && <p role="alert">{errors.phone}</p>}

      <button type="submit">Save</button>
    </form>
  );
}
