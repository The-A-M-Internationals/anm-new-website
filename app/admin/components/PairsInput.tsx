"use client";

type Row = { label: string; labelAr: string; value: string };

const box = "w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none transition-all duration-150 ease-in-out focus:border-[#C9A84C] focus:ring-2 focus:ring-[#C9A84C]/25";
const cap = "mb-1 block text-[11px] font-semibold uppercase tracking-wider text-slate-400";

/** A list the admin can grow: each row is a name (English + Arabic) and a value, e.g. "Sales phone" + a number */
export default function PairsInput({ value, onChange }: { value: unknown; onChange: (rows: Row[]) => void }) {
  const rows: Row[] = Array.isArray(value)
    ? value.map((r) => ({ label: String(r?.label ?? ""), labelAr: String(r?.labelAr ?? ""), value: String(r?.value ?? "") }))
    : [];
  const edit = (i: number, key: keyof Row, v: string) => onChange(rows.map((r, k) => (k === i ? { ...r, [key]: v } : r)));

  return (
    <div className="mt-2 space-y-3">
      {rows.map((r, i) => (
        <div key={i} className="grid gap-3 rounded-lg border border-slate-200 p-3 md:grid-cols-[1fr_1fr_1fr_auto] md:items-end">
          <label className="block">
            <span className={cap}>Name</span>
            <input value={r.label} onChange={(e) => edit(i, "label", e.target.value)} placeholder="e.g. Sales phone" className={box} />
          </label>
          <label className="block">
            <span className={cap}>الاسم · Arabic name</span>
            <input dir="rtl" value={r.labelAr} onChange={(e) => edit(i, "labelAr", e.target.value)} className={box} />
          </label>
          <label className="block">
            <span className={cap}>Value</span>
            <input value={r.value} onChange={(e) => edit(i, "value", e.target.value)} placeholder="e.g. +971 50 000 0000" className={box} />
          </label>
          <button
            type="button"
            onClick={() => onChange(rows.filter((_, k) => k !== i))}
            className="cursor-pointer rounded-lg border border-red-200 px-3 py-2 text-sm font-semibold text-red-600 transition-all duration-150 ease-in-out hover:bg-red-50"
          >
            Remove
          </button>
        </div>
      ))}
      <button
        type="button"
        onClick={() => onChange([...rows, { label: "", labelAr: "", value: "" }])}
        className="cursor-pointer rounded-lg border border-dashed border-slate-400 px-4 py-2 text-sm font-semibold text-[#050E30] transition-all duration-150 ease-in-out hover:border-[#C9A84C] hover:bg-[#FFFBED]"
      >
        + Add another detail
      </button>
    </div>
  );
}
