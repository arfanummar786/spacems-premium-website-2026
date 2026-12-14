/** Shared enquiry validation, used by the client form and the API route. */

export type EnquiryInput = {
  name: string;
  company: string;
  email: string;
  phone: string;
  message: string;
  product?: string;
  /** Honeypot field – must stay empty. */
  website?: string;
};

export type EnquiryErrors = Partial<Record<keyof EnquiryInput, string>>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE = /^[+()\d\s-]{7,20}$/;

export function validateEnquiry(input: Partial<EnquiryInput>): EnquiryErrors {
  const e: EnquiryErrors = {};
  const name = (input.name ?? "").trim();
  const email = (input.email ?? "").trim();
  const phone = (input.phone ?? "").trim();
  const message = (input.message ?? "").trim();
  const company = (input.company ?? "").trim();

  if (name.length < 2) e.name = "Please enter your full name.";
  else if (name.length > 100) e.name = "Name is too long.";
  if (company.length > 120) e.company = "Company name is too long.";
  if (!email) e.email = "Please enter your email address.";
  else if (!EMAIL.test(email)) e.email = "Please enter a valid email address.";
  if (!phone) e.phone = "Please enter your phone number.";
  else if (!PHONE.test(phone) || phone.replace(/\D/g, "").length < 7) e.phone = "Please enter a valid phone number.";
  if (message.length < 10) e.message = "Please tell us a little more (at least 10 characters).";
  else if (message.length > 3000) e.message = "Message is too long (3000 characters maximum).";
  return e;
}
