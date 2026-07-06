// ============================================================
// Chapter 1 - Controlled Components: React Owns the Input
// ============================================================
// A controlled component is an input whose value is owned by
// React state. The three ingredients are:
//   1. useState to store the value
//   2. value prop that reads from state
//   3. onChange handler that updates state
//
// TODO: Fill in the blanks below.
// The syntax will be on screen — look at the slides and
// complete the missing pieces.
// ============================================================

import { useState } from "react";

export function NameField() {
  // TODO: Create a state variable called `name` with initial value ""
  // Hint: const [name, setName] = useState(???);
  const [name, setName] = useState("");

  return (
    <label>
      Full name
      <input
        type="text"
        // TODO: Set the value prop to read from the `name` state
        value={name}
        // TODO: Write the onChange handler that updates `name`
        // Hint: event.target.value gives you the typed text
        onChange={(event) => setName(event.target.value)}
      />
    </label>
  );
}

// ============================================================
// Exercise 1: Add a character counter
// ============================================================
// Below the <input>, show a <p> tag that displays:
//   "Characters typed: {count}"
// Hint: name.length gives you the number of characters.

export function PhoneField() {
  const [phone, setPhone] = useState("");

  return (
    <div>
      <label htmlFor="phone">Phone number</label>
      <input
        id="phone"
        type="tel"
        value={phone}
        onChange={(event) => setPhone(event.target.value)}
        placeholder="98XXXXXXXX"
      />
      {/* TODO: Show character count here  */}
        <p>Characters typed: {phone.length}</p>
     
    </div>
  );
}
