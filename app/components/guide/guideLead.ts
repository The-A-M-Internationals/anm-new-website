import { addDoc, collection } from "firebase/firestore";
import { db } from "@/lib/firebaseConfig";
import { withTimeout } from "@/lib/withTimeout";

export type Lead = { name: string; company: string; email: string; need: string; transcript: string };

/**
 * Hands a guide enquiry to the team the same way the Contact form does: saved to the admin portal's
 * "customers" list, then emailed through /api/send-email. True if either step worked.
 */
export async function sendLead(l: Lead): Promise<boolean> {
  const data = {
    name: l.name, company: l.company, email: l.email, countryCode: "", phone: "",
    service: "Site guide enquiry",
    vision: `${l.need}\n\n--- Conversation with the site guide ---\n${l.transcript}`.slice(0, 4800),
    howHeard: "Site guide chat",
  };
  let saved = false, mailed = false;
  try {
    await withTimeout(addDoc(collection(db, "customers"), { ...data, submittedAt: new Date().toISOString() }));
    saved = true;
  } catch (err) { console.warn("Site guide: could not save the enquiry:", err); }
  try {
    const res = await fetch("/api/send-email", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ type: "consultation", data }) });
    mailed = res.ok;
  } catch (err) { console.warn("Site guide: could not email the enquiry:", err); }
  return saved || mailed;
}
