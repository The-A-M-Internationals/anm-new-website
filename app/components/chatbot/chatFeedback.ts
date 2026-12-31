/**
 * Saves a visitor's rating of an answer ("up" / "down"), or a question that was passed on to the team ("team"),
 * so the team can see which answers need work. Read in the admin portal under "Chatbot feedback".
 * Nothing is saved until the chatFeedback rule in firestore.rules is published; a refused save is ignored.
 */
export type FeedbackKind = "up" | "down" | "team";

export async function saveFeedback(kind: FeedbackKind, question: string, answer: string) {
  try {
    // loaded only when a rating is given, so the database code stays out of every page's first load
    const [{ addDoc, collection, Timestamp }, { db }] = await Promise.all([import("firebase/firestore"), import("@/lib/firebaseConfig")]);
    await addDoc(collection(db, "chatFeedback"), {
      kind,
      question: question.slice(0, 2000),
      answer: answer.slice(0, 4000),
      page: window.location.pathname.slice(0, 200),
      createdAt: Timestamp.now(),
    });
  } catch { /* feedback is optional: never interrupt the chat */ }
}
