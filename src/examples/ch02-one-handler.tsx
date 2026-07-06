// ============================================================
// Chapter 2 - One Field, One State, One Handler
// ============================================================
// Instead of one state variable per field, we use ONE state
// object for the whole form. A single handleChange function
// reads the input's `name` attribute and updates the right key.
//
// The pattern:
//   const [form, setForm] = useState({ field1: "", field2: "" });
//   function handleChange(event) {
//     const { name, value } = event.target;
//     setForm(prev => ({ ...prev, [name]: value }));
//   }
//
// TODO: Fill in the blanks. Syntax hints are on screen.
// ============================================================

import { useState } from "react";

export function SimpleForm() {
  // TODO: Create ONE state object with fullName and phone fields
  const [form, setForm] = useState({
    fullName: "",
    phone: "",
  });

  // TODO: Complete the handleChange function
  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    // Hint: destructure name and value from event.target
    const { name, value } = event.target;
    // TODO: Use the spread operator to preserve other fields
    // Hint: setForm(prev => ({ ...prev, [name]: value }))
    setForm((prev) => ({...prev, [name]:value}));
    
  }

  return (
    <form>
      <label>
        Name
        {/* TODO: Add name="fullName", value, and onChange */}
        <input
          name={"fullName"}
          value={form.fullName}
          onChange={handleChange}
        />
      </label>
      <label>
        Phone
        {/* TODO: Add name="phone", value, and onChange */}
        <input
           name={"phone"}
          value={form.phone}
          onChange={handleChange}
        />
      </label>
    </form>
  );
}

// ============================================================
// Exercise: Add email and address fields
// ============================================================
// Extend the state object to include "email" and "address".
// Add the corresponding <input> elements below.

export function ContactForm() {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
  });

  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  return (
    <form>
      <input name="fullName" value={form.fullName} onChange={handleChange} placeholder="Full name" />
      <input name="email"    value={form.email}    onChange={handleChange} placeholder="Email" />
      <input name="phone"    value={form.phone}    onChange={handleChange} placeholder="Phone" />
      <input name="address"  value={form.address}  onChange={handleChange} placeholder="Address" />
    </form>
  );
}
