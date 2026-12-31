"use client";

import { useEffect, useState } from "react";
import { collection, limit, onSnapshot, orderBy, query, type DocumentData } from "firebase/firestore";
import { db } from "@/lib/admin/firebase";

const KINDS: Record<string, { label: string; tone: string }> = {
  team: { label: "Sent to the team", tone: "bg-amber-50 text-amber-800" },
  down: { label: "Not helpful", tone: "bg-rose-50 text-rose-700" },
  up: { label: "Helpful", tone: "bg-emerald-50 text-emerald-700" },
};
const FILTERS = [["all", "All"], ["team", "Sent to the team"], ["down", "Not helpful"], ["up", "Helpful"]] as const;

/** Read-only list of the newest chatbot questions: ones passed on to the team, and answers visitors rated. */
export default function ChatFeedbackList() {
  const [rows, setRows] = useState<{ id: string; data: DocumentData }[] | undefined>(undefined);
  const [error, setError] = useState("");
  const [show, setShow] = useState<string>("all");

  useEffect(() => onSnapshot(
    query(collection(db, "chatFeedback"), orderBy("createdAt", "desc"), limit(200)),
    (snap) => setRows(snap.docs.map((d) => ({ id: d.id, data: d.data() }))),
    () => setError("Couldn't load the chatbot feedback. The chatFeedback rule may not be published yet."),
  ), []);

  if (error) return <p className="rounded-xl border border-slate-200/80 bg-white p-6 text-sm text-rose-700 shadow-xs">{error}</p>;
  if (!rows) return <p className="text-sm text-slate-500">Loading…</p>;
  const list = rows.filter((r) => show === "all" || r.data.kind === show);

  return (
    <section>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-lg font-bold text-[#050E30]">Chatbot feedback</h1>
          <p className="text-sm text-slate-600">The newest 200 questions that were passed on to the team or rated by a visitor.</p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {FILTERS.map(([id, label]) => (
            <button key={id} type="button" onClick={() => setShow(id)}
              className={`cursor-pointer rounded-lg border px-3 py-1.5 text-xs font-semibold transition-all duration-150 ease-in-out ${show === id ? "border-[#050E30] bg-[#050E30] text-white" : "border-slate-200 bg-white text-slate-700 hover:border-[#C9A84C]"}`}>
              {label}
            </button>
          ))}
        </div>
      </div>
      {list.length === 0 ? <p className="mt-6 text-sm text-slate-500">Nothing here yet.</p> : (
        <ul className="mt-5 space-y-3">
          {list.map(({ id, data }) => (
            <li key={id} className="rounded-xl border border-slate-200/80 bg-white p-4 shadow-xs">
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                <span className={`rounded-full px-2.5 py-0.5 font-semibold ${KINDS[data.kind]?.tone ?? "bg-slate-100 text-slate-700"}`}>{KINDS[data.kind]?.label ?? data.kind}</span>
                <span>{data.createdAt?.toDate?.().toLocaleString() ?? ""}</span>
                <span className="truncate">{data.page}</span>
              </div>
              <p className="mt-2 text-sm font-semibold text-[#050E30]">{data.question || "(no question)"}</p>
              <p className="mt-1 line-clamp-4 whitespace-pre-wrap text-sm text-slate-600">{data.answer}</p>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
