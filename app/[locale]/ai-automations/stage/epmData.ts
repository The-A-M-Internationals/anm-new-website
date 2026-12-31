/** Numbers shown in the forecast grid (USD thousands, six months), in the same order as the "rows" words. */
const rev = [4200, 4350, 4280, 4460, 4390, 4520], cos = [1890, 1940, 1930, 1990, 1975, 2010];
const sal = [820, 820, 835, 835, 840, 840], trv = [96, 104, 99, 110, 206, 112], mkt = [140, 150, 145, 160, 158, 150];
const gp = rev.map((v, i) => v - cos[i]), opex = sal.map((v, i) => v + trv[i] + mkt[i]), op = gp.map((v, i) => v - opex[i]);

/** kind: "b" is a total row, "cc" is one of the cost centre rows the Build Agent adds. pct is the gap to plan. */
export type GridRow = { values: number[]; pct: number; kind?: "b" | "cc" };
export const GRID: GridRow[] = [
    { values: rev, pct: 2 }, { values: cos, pct: 1 }, { values: gp, pct: 3, kind: "b" }, { values: sal, pct: 0 },
    { values: [205, 205, 209, 209, 210, 210], pct: 0, kind: "cc" }, { values: [370, 370, 376, 376, 378, 378], pct: 0, kind: "cc" }, { values: [245, 245, 250, 250, 252, 252], pct: 0, kind: "cc" },
    { values: trv, pct: 38 }, { values: mkt, pct: 4 }, { values: opex, pct: 9, kind: "b" }, { values: op, pct: -2, kind: "b" },
];
/** The row and month the answer points at: Travel in August. */
export const HOT = { row: 7, month: 4 };
/** Night run: each entity's share of the group, when it finishes, and how many records it loads. */
export const NIGHT = [
    { share: 0.34, time: "01:40", records: "18,240" }, { share: 0.41, time: "02:25", records: "24,615" },
    { share: 0.11, time: "03:05", records: "9,872" }, { share: 0.14, time: "03:50", records: "12,406" },
    { share: 1, time: "05:10", records: "65,133" },
];
export const fmt = (n: number) => Math.round(n).toLocaleString("en");
