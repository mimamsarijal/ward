// ============================================================
// Chapter 11 - Reusable Validation Functions
// ============================================================
// Instead of writing validation rules inside each form component,
// we extract them into pure functions in a separate file. This
// way the same rule (e.g. "is valid email") is shared across
// every form in the application.
//
// Each validator takes a value and returns a string | null
//   - null means "valid, no error"
//   - a string means "invalid, here's the message"
//
// We can also compose multiple validators for one field.
//
// TODO: Complete the validator library below.
// ============================================================

// ============================================================
// Validator Library
// TODO: Complete each validator function
// ============================================================

// The standard return type for validators
export type ValidatorResult = string | null;

/**
 * Check that a value is not empty (after trimming)
 * Returns null if valid, or a message if empty.
 */
export function required(value: string, label = "This field"): ValidatorResult {
  // TODO: Return null if value.trim() is truthy, otherwise return the message
  return /* ________ */;
}

/**
 * Check that a value meets a minimum length.
 */
export function minLength(value: string, length: number, label = "This field"): ValidatorResult {
  return value.trim().length >= length
    ? null
    : `${label} must be at least ${length} characters`;
}

/**
 * Check that a value looks like an email address.
 */
export function email(value: string): ValidatorResult {
  // TODO: Use a regex to check email format
  // Hint: look for @ and domain in the value
  return /* ________ */
    ? null
    : "Email must look like name@example.com";
}

/**
 * Check that a value looks like a phone number.
 * Allows digits, spaces, hyphens, parentheses, and leading plus sign.
 * Length must be between 7 and 20 characters.
 */
export function phone(value: string): ValidatorResult {
  // TODO: Complete the phone validator (digits, spaces, hyphens, parens, 7-20 chars)
  // Hint: use a regex pattern similar to email validation
  return /* ________ */
    ? null
    : "Phone number format looks invalid";
}

/**
 * Check that a value is a whole number within a range.
 */
export function integerInRange(value: string, min: number, max: number, label: string): ValidatorResult {
  const parsed = Number(value);
  if (!Number.isInteger(parsed)) return `${label} must be a whole number`;
  if (parsed < min || parsed > max) return `${label} must be between ${min} and ${max}`;
  return null;
}

// ============================================================
// Compose helper: runs multiple validators and returns the first error
// ============================================================

export function composeValidators<T>(
  value: T,
  validators: Array<(value: T) => ValidatorResult>
): ValidatorResult {
  for (const validator of validators) {
    const result = validator(value);
    if (result) return result;
  }
  return null;
}

// ============================================================
// Generic form validator: declares rules per field
// ============================================================

type Validators<T> = Partial<Record<keyof T, Array<(value: string) => ValidatorResult>>>;

export function validateForm<T extends Record<string, string>>(
  values: T,
  validators: Validators<T>
): Partial<Record<keyof T, string>> {
  const errors: Partial<Record<keyof T, string>> = {};
  (Object.keys(validators) as Array<keyof T>).forEach((field) => {
    const rules = validators[field] ?? [];
    for (const rule of rules) {
      const result = rule(values[field] ?? "");
      if (result) {
        errors[field] = result;
        return;
      }
    }
  });
  return errors;
}

// ============================================================
// Usage Example (commented out - students will create this)
// ============================================================
/*
import { required, minLength, email, phone, integerInRange, validateForm } from "./ch11-reusable-validators";

type PatientFormState = {
  fullName: string;
  age: string;
  email: string;
  phone: string;
};

const validators = {
  fullName: [
    (v: string) => required(v, "Full name"),
    (v: string) => minLength(v, 2, "Full name"),
  ],
  age: [(v: string) => integerInRange(v, 0, 120, "Age")],
  email: [(v: string) => email(v)],
  phone: [(v: string) => phone(v)],
};

// In the form component:
// const errors = validateForm(form, validators);
*/
