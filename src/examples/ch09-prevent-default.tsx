// ============================================================
// Chapter 9 - Preventing Default Browser Behaviour
// ============================================================
// When you press Enter or click Submit in an HTML form, the
// browser automatically reloads the page. This destroys all
// React state and unsaved input.
//
// The fix is ONE line at the VERY START of every submit handler:
//   event.preventDefault()
//
// This must run BEFORE any await, because it must be synchronous.
//
// TODO: Fix the broken forms below by adding preventDefault.
// ============================================================

import { useState } from "react";

// ============================================================
// Exercise 1: Add the missing preventDefault
// ============================================================

export function SimpleForm() {
  const [name, setName] = useState("");

  function handleSubmit(event:React.FormEvent<HTMLFormElement>) {
    // TODO: Add event.preventDefault() here as the FIRST line
    // ________
    alert(`Hello, ${name}`);
  }

  return (
    <form onSubmit={handleSubmit}>
      <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" />
      <button type="submit">Greet</button>
    </form>
  );
}

// ============================================================
// Exercise 2: The preventDefault is AFTER the await — fix it!
// ============================================================

export function BrokenForm() {
  const [form, setForm] = useState({ name: "", message: "" });

  function handleChange(event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    // BUG: The await runs BEFORE preventDefault!
    // By the time preventDefault runs, the page has already reloaded.
    // TODO: Move event.preventDefault() to the correct position
    await new Promise((resolve) => setTimeout(resolve, 100));
    event.preventDefault(); // TOO LATE! Move me!

    console.log("Form data:", form);
  }

  return (
    <form onSubmit={handleSubmit}>
      <input name="name" value={form.name} onChange={handleChange} placeholder="Name" />
      <textarea name="message" value={form.message} onChange={handleChange} placeholder="Message" />
      <button type="submit">Send</button>
    </form>
  );
}

// ============================================================
// Exercise 3: Complete the full submit handler with validation
// ============================================================

export function PatientForm() {
  const [form, setForm] = useState({ fullName: "", age: "", phone: "" });
  const [errors, setErrors] = useState<{ fullName?: string; age?: string; phone?: string }>({});

  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function validate(values: { fullName: string; age: string; phone: string }) {
    const errs: { fullName?: string; age?: string; phone?: string } = {};
    if (!values.fullName.trim()) errs.fullName = "Full name is required";
    if (!values.age) errs.age = "Age is required";
    if (!values.phone) errs.phone = "Phone is required";
    return errs;
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    // TODO: Step 1 - preventDefault (always first!)
    // ________

    // TODO: Step 2 - Run validation and set errors
    // const nextErrors = ________;
    // setErrors(________);

    // TODO: Step 3 - If errors exist, stop here
    // if (________) return;

    console.log("Valid form submitted:", form);
  }

  return (
    <form onSubmit={handleSubmit}>
      <input name="fullName" value={form.fullName} onChange={handleChange} />
      {errors.fullName && <p role="alert">{errors.fullName}</p>}

      <input name="age" value={form.age} onChange={handleChange} />
      {errors.age && <p role="alert">{errors.age}</p>}

      <input name="phone" value={form.phone} onChange={handleChange} />
      {errors.phone && <p role="alert">{errors.phone}</p>}

      <button type="submit">Save</button>
    </form>
  );
}
