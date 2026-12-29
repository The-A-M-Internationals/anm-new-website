"use client";

type Row = { text: string; textAr: string };

const box = "w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none transition-all duration-150 ease-in-out focus:border-[#C9A84C] focus:ring-2 focus:ring-[#C9A84C]/25";
const cap = "mb-1 block text-[11px] font-semibold uppercase tracking-wider text-slate-400";
const btn = "cursor-pointer rounded-lg border px-3 py-2 text-sm font-semibold transition-all duration-150 ease-in-out disabled:cursor-not-allowed disabled:opacity-40";

/** An ordered list the admin can grow: each row is one line of text (English + Arabic). Rows can be moved up, moved down or removed. */
export default function LinesInput({ value, onChange }: { value: unknown; onChange: (rows: Row[]) => void }) {
  const rows: Row[] = Array.isArray(value) ? value.map((r) => ({ text: String(r?.text ?? ""), textAr: String(r?.textAr ?? "") })) : [];
  const edit = (i: number, key: keyof Row, v: string) => onChange(rows.map((r, k) => (k === i ? { ...r, [key]: v } : r)));
  const move = (i: number, to: number) => { const next = [...rows]; next.splice(to, 0, next.splice(i, 1)[0]); onChange(next); };

  return (
    <div className="mt-2 space-y-3">
      {rows.map((r, i) => (
        <div key={i} className="grid gap-3 rounded-lg border border-slate-200 p-3 md:grid-cols-[1fr_1fr_auto] md:items-end">
          <label className="block">
            <span className={cap}>{i + 1}. English</span>
            <textarea rows={2} value={r.text} onChange={(e) => edit(i, "text", e.target.value)} className={box} />
          </label>
          <label className="block">
            <span className={cap}>العربية · Arabic</span>
            <textarea rows={2} dir="rtl" value={r.textAr} onChange={(e) => edit(i, "textAr", e.target.value)} className={box} />
          </label>
          <div className="flex gap-2">
            <button type="button" aria-label="Move up" disabled={i === 0} onClick={() => move(i, i - 1)} className={`${btn} border-slate-300 text-[#050E30] hover:bg-slate-50`}>↑</button>
            <button type="button" aria-label="Move down" disabled={i === rows.length - 1} onClick={() => move(i, i + 1)} className={`${btn} border-slate-300 text-[#050E30] hover:bg-slate-50`}>↓</button>
            <button type="button" onClick={() => onChange(rows.filter((_, k) => k !== i))} className={`${btn} border-red-200 text-red-600 hover:bg-red-50`}>Remove</button>
          </div>
        </div>
      ))}
      <button
        type="button"
        onClick={() => onChange([...rows, { text: "", textAr: "" }])}
        className="cursor-pointer rounded-lg border border-dashed border-slate-400 px-4 py-2 text-sm font-semibold text-[#050E30] transition-all duration-150 ease-in-out hover:border-[#C9A84C] hover:bg-[#FFFBED]"
      >
        + Add another
      </button>
    </div>
  );
}
