import { NIGHT } from "../epmData";
import { all, chip, countUp, mark, one, reset, show, sweep, text, type Story } from "./kit";

/** The night run: the screen goes dark, each entity loads by itself, the group consolidates, the tests pass, and morning comes. */
export const night: Story = (root, tl, say) => {
    const pills = all(root, "[data-pe]"), ent = one(root, "[data-entname]"), cmd = one(root, "[data-cmd]");
    reset(tl, root, 1);
    tl.call(say, [0], 0);
    tl.call(() => { root.classList.add("is-night"); if (cmd) cmd.textContent = cmd.dataset.night ?? ""; }, [], 0.2);
    tl.to(one(root, "[data-ents]"), { autoAlpha: 1, duration: 0.5 }, 0.4);
    show(tl, root, "started", 0.4); chip(tl, root, "tests", 0.6);

    NIGHT.forEach((e, i) => {
        const at = 1.7 + i * 1.75, name = pills[i]?.dataset.pe ?? "";
        if (i === 4) tl.call(say, [1], at);
        tl.call(() => { pills[i]?.classList.add("is-run"); if (ent) ent.textContent = name; }, [], at);
        sweep(tl, root, e.share, at);
        tl.call(() => { pills[i]?.classList.remove("is-run"); pills[i]?.classList.add("is-ok"); text(root, "[data-clock]", e.time); }, [], at + 1.05);
        show(tl, root, `ent${i}`, at + 1.05);
    });
    countUp(tl, one(root, '[data-chip="tests"] [data-count]'), 10.1, 1.1);
    mark(tl, root, '[data-chip="tests"]', "is-ok", true, 11.3);
    tl.call(() => text(root, "[data-clock]", "06:10"), [], 11.3);

    tl.call(say, [2], 12);
    tl.call(() => { root.classList.remove("is-night"); root.classList.add("is-clock"); text(root, "[data-clock]", "06:30"); }, [], 12);
    show(tl, root, "morning", 12.1); chip(tl, root, "login", 12.5);
    tl.call(say, [3], 13.2);
};
