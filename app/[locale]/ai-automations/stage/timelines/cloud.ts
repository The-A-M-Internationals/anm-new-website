import { all, ask, chip, one, reset, show, sweep, type Story } from "./kit";

/** Your sources are connected; you ask; the agent reads the grid, marks what is over plan and answers. Nothing leaves Oracle. */
export const cloud: Story = (root, tl, say) => {
    reset(tl, root, 2);
    tl.call(say, [0], 0);
    show(tl, root, "connected", 0.4); chip(tl, root, "sources", 0.6);

    tl.call(say, [1], 2.2);
    ask(tl, root, 2, 2.3);
    show(tl, root, "reading", 5.4);
    sweep(tl, root, 1, 5.4);
    tl.call(() => all(root, "[data-var]").forEach((v) => { const n = Number(v.dataset.pct); v.classList.toggle("is-hot", n >= 20); v.classList.toggle("is-warm", n >= 8 && n < 20); }), [], 6.5);

    tl.call(say, [2], 7.3);
    tl.fromTo(one(root, "[data-col]"), { autoAlpha: 0, scaleY: 0.92 }, { autoAlpha: 1, scaleY: 1, duration: 0.7, ease: "expo.out", immediateRender: false }, 7.3);
    tl.call(() => one(root, "[data-hot]")?.classList.add("is-hot"), [], 7.6);
    tl.to(one(root, '[data-chip="sources"]'), { autoAlpha: 0, duration: 0.2 }, 7.8).set(one(root, '[data-chip="sources"]'), { display: "none" }, 8.05);
    show(tl, root, "answer", 8.1); chip(tl, root, "none", 8.4);
    tl.call(say, [3], 9);
};
