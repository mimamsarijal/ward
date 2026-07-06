// ============================================================
// Chapter 4 - Reusable Handlers and the Spread Operator
// ============================================================
// The basic handler works for text inputs. But what about
// checkboxes (boolean) and radio buttons? We need to handle
// different input types in ONE function.
//
// Key insight: event.target gives us:
//   - name   : the field name
//   - type   : "text", "checkbox", "radio", etc.
//   - value  : the text value (checkbox value is "on", not checked!)
//   - checked: the boolean state (only for checkboxes)
//
// TODO: Fill in the blanks. Syntax is on screen.
// ============================================================

import { useState } from "react";

export function NewsletterForm() {
  const [form, setForm] = useState({ email: "", agreed: false });

  // TODO: Complete this handler to work with BOTH text and checkbox inputs
  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    // TODO: Destructure name, type, value, and checked from event.target
    const { name, type, value, checked } = event.target;
    console.log(type)
    const newValue=                              

    // TODO: For checkboxes, store `checked` instead of `value`
    // Hint: check event.target.type to decide what to store
    const newValue = event.target.value;

    setForm((prev) => ({ ...prev, [name]: newValue }));
  }

  return (
    <form>
      <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="Email" />
      <label>
        <input type="checkbox" name="agreed" checked={form.agreed} onChange={handleChange} />
        I agree to receive newsletter
      </label>
    </form>
  );
}

// ============================================================
// Advanced: Multi-type form with radio buttons and arrays
// ============================================================

type ProfileFormState = {
  fullName: string;
  age: string;
  agreed: boolean;
  contactMethod: "phone" | "email" | "sms";
  hobbies: string[];
};

const emptyProfile: ProfileFormState = {
  fullName: "",
  age: "",
  agreed: false,
  contactMethod: "phone",
  hobbies: [],
};

export function ProfileForm() {
  const [form, setForm] = useState<ProfileFormState>(emptyProfile);

  // Generic handler for text, checkbox, radio, and select
  function handleChange(
    event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) {
    const target = event.target;

    // Handle checkboxes separately (store checked, not value)
    if (target.type === "checkbox") {
      const checkboxTarget = target as HTMLInputElement;
      const { name, checked } = checkboxTarget;
      setForm((prev) => ({ ...prev, [name]: checked }));
      return;
    }

    // For everything else, store the value
    const { name, value } = target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  // Separate handler for hobbies (array of strings)
  function handleHobbiesChange(event: React.ChangeEvent<HTMLInputElement>) {
    const { value, checked } = event.target;
    setForm((prev) => {
      if (checked) {
        // TODO: Add the hobby to the array (use spread)
        return { ...prev, hobbies: [...prev.hobbies, value] };
      } else {
        // TODO: Remove the hobby from the array (use .filter)
        return { ...prev, hobbies: prev.hobbies.filter((h) => h !== value) };
      }
    });
  }

  return (
    <form onSubmit={(e) => { e.preventDefault(); console.log(form); }}>
      <input name="fullName" value={form.fullName} onChange={handleChange} placeholder="Full name" />
      <input name="age" type="number" value={form.age} onChange={handleChange} placeholder="Age" />

      <label>
        <input type="checkbox" name="agreed" checked={form.agreed} onChange={handleChange} />
        I confirm the information is correct
      </label>

      <select name="contactMethod" value={form.contactMethod} onChange={handleChange}>
        <option value="phone">Phone</option>
        <option value="email">Email</option>
        <option value="sms">SMS</option>
      </select>

      <fieldset>
        <legend>Hobbies</legend>
        <label><input type="checkbox" value="reading" onChange={handleHobbiesChange} /> Reading</label>
        <label><input type="checkbox" value="sports"  onChange={handleHobbiesChange} /> Sports</label>
        <label><input type="checkbox" value="music"   onChange={handleHobbiesChange} /> Music</label>
      </fieldset>

      <button type="submit">Save profile</button>
    </form>
  );
}
