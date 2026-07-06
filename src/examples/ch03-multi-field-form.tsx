// ============================================================
// Chapter 3 - Multi-Field Forms: One Object for the Whole Form
// ============================================================
// A real patient registration form has many fields. We use a
// single TypeScript type to describe the form, a constant for
// the empty state, and ONE generic handleChange.
//
// This pattern works for <input>, <textarea>, and <select>.
//
// TODO: Fill in the blanks. Syntax is on screen.
// ============================================================

import { useState } from "react";

// TODO: Define the TypeScript type for our form
// Hint: Every field is a string
type PatientFormState = {
  fullName: string;
age: string;     // age
gender: string;    // gender
phone: string;    // phone
email: string;    // email
address: string;    // address
 emergencyContactName: string;    // emergencyContactName
emergencyContactPhone: string;    // emergencyContactPhone
   reasonForVisit: string;    // reasonForVisit
};

// TODO: Create a constant with the empty initial state
const emptyPatient: PatientFormState = {
  fullName: "",
  age: "" ,
  gender:"",
   phone:"",
  email: "",
  address: "",
   emergencyContactName: "",
   emergencyContactPhone: "",
   reasonForVisit: "",
};

type PatientFormProps = {
  onSubmit: (patient: PatientFormState) => Promise<void> | void;
};

export function PatientForm({ onSubmit }: PatientFormProps) {
  const [form, setForm] = useState<PatientFormState>(emptyPatient);

  // This handleChange works for inputs, selects, AND textareas
  function handleChange(
    event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSubmit(form);
  }

  return (
    <form onSubmit={handleSubmit}>
      <input name="fullName" value={form.fullName} onChange={handleChange} placeholder="Full name" />
      <input name="age"      value={form.age}      onChange={handleChange} placeholder="Age" />

      {/* TODO: Add a <select> for gender */}
      
      <select name="gender" value={form.gender} onChange={handleChange}>
        <option value="">Select gender</option>
        <option value="female">Female</option>
        <option value="male">Male</option>
        <option value="other">Other</option>
      </select>
     

      <input name="phone"   value={form.phone}   onChange={handleChange} placeholder="Phone" />
      <input name="email"   value={form.email}   onChange={handleChange} placeholder="Email" />
      <input name="address" value={form.address} onChange={handleChange} placeholder="Address" />

      {/* TODO: Add emergency contact fields */}
      {/*
      <input name="emergencyContactName"  value={form.emergencyContactName}  onChange={handleChange} placeholder="Emergency contact name" />
      <input name="emergencyContactPhone" value={form.emergencyContactPhone} onChange={handleChange} placeholder="Emergency contact phone" />
      */}

      {/* TODO: Add a <textarea> for reason for visit */}
      
      <textarea name="reasonForVisit" value={form.reasonForVisit} onChange={handleChange} placeholder="Reason for visit" />
     

      <button type="submit">Save patient</button>
    </form>
  );
}
