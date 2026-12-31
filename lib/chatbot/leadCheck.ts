import { parsePhoneNumberFromString, validatePhoneNumberLength } from "libphonenumber-js/min";

/** Checks on the chatbot's "Leave your details" form, shared by the form and the email route. */

export type LeadProblem = "name" | "email" | "code" | "phone" | null;

// Throwaway inbox services and placeholder domains: a team reply would never reach the visitor
const FAKE_MAIL = /@(mailinator|yopmail|guerrillamail|sharklasers|10minutemail|tempmail|temp-mail|tempmailo|trashmail|getnada|maildrop|dispostable|throwawaymail|fakeinbox|moakt|mohmal|emailondeck|example|test|testing|fake|none|noemail)\./i;
const FAKE_NAME = /^(test|testing|asdf+|qwerty|abc+|xyz+|none|na|n\/a|admin|user|name|fake)$/i;

/** "00971…" and spaced or dashed numbers become "+971…" with digits only. */
export const tidyPhone = (v: string) => v.trim().replace(/^00/, "+").replace(/[\s().-]/g, "");

/** True when the number already has more digits than its country allows (used to stop typing further). */
export const phoneTooLong = (v: string) => {
  const p = tidyPhone(v);
  return p.startsWith("+") && validatePhoneNumberLength(p) === "TOO_LONG";
};

/** What is wrong with the details, if anything, and the phone number written the international way. */
export function checkLead(name: string, email: string, phoneRaw: string): { problem: LeadProblem; phone: string } {
  const n = name.trim();
  // A real name: two letters or more, no digits or links, not one repeated letter or a filler word
  if (n.replace(/[^\p{L}]/gu, "").length < 2 || /\d|https?:|www\./i.test(n) || /^(.)\1+$/u.test(n.replace(/\s/g, "")) || FAKE_NAME.test(n))
    return { problem: "name", phone: "" };
  if (FAKE_MAIL.test(email.trim())) return { problem: "email", phone: "" };

  const p = tidyPhone(phoneRaw);
  if (!p) return { problem: null, phone: "" };                       // phone is optional
  if (!p.startsWith("+")) return { problem: "code", phone: "" };
  const parsed = parsePhoneNumberFromString(p);
  // Right country code, right number of digits for that country, and not one digit repeated
  if (!parsed || !parsed.isValid() || /^(\d)\1+$/.test(parsed.nationalNumber)) return { problem: "phone", phone: "" };
  return { problem: null, phone: parsed.formatInternational() };
}
