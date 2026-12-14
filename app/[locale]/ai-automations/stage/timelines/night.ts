import { all, countUp, GOLD, one, pill, type Story } from "./kit";

/** The night run: the clock moves on while each entity loads, the group consolidates, the tests pass, the report goes out. */
export const night: Story = (root, tl, say) => {
    const rows = all(root, "[data-ent]"), cells = all(root, "[data-cell]"), clock = one(root, "[data-clock]"), sent = one(root, "[data-sent]"), o = { m: 0 };
    const state = (row: HTMLElement, key: "queued" | "run" | "end") => () => {
        const label = row.querySelector<HTMLElement>("[data-state]");
        if (label) label.textContent = row.dataset[key] ?? "";
        row.classList.toggle("is-run", key === "run"); row.classList.toggle("is-done", key === "end");
    };
    rows.forEach((row) => tl.call(state(row, "queued"), [], 0));
    tl.set(all(root, "[data-bar]"), { scaleX: 0 }, 0).set(cells, { backgroundColor: "#e6e9f0" }, 0).set(sent, { autoAlpha: 0, y: 10 }, 0);
    tl.call(say, [0], 0); pill(tl, root, "a", 0); pill(tl, root, "b", 0.5);
    tl.fromTo(o, { m: 0 }, { m: 360, duration: 8, ease: "none", onUpdate: () => {
        const m = Math.floor(o.m / 5) * 5;
        if (clock) clock.textContent = String(Math.floor(m / 60)).padStart(2, "0") + ":" + String(m % 60).padStart(2, "0");
    } }, 0.2);

    rows.forEach((row, i) => {
        const at = 0.6 + i * 0.85;
        if (i === rows.length - 1) tl.call(say, [1], at);
        tl.call(state(row, "run"), [], at).to(row.querySelector("[data-bar]"), { scaleX: 1, duration: 0.8, ease: "power2.inOut" }, at).call(state(row, "end"), [], at + 0.82);
        countUp(tl, row.querySelector<HTMLElement>("[data-count]"), at, 0.8);
    });
    tl.to(cells, { backgroundColor: GOLD, duration: 0.2, stagger: 0.052 }, 5);
    countUp(tl, one(root, ".ais-tests [data-count]"), 5, 2.6);
    tl.call(say, [2], 7.8).to(sent, { autoAlpha: 1, y: 0, duration: 0.6, ease: "expo.out" }, 7.8);
    pill(tl, root, "c", 8.2); tl.call(say, [3], 8.4);
};
