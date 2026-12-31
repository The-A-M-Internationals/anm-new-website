import { all, ask, chip, countUp, mark, one, point, reset, show, type Story } from "./kit";

/** You ask and approve the plan; the new dimension opens inside the grid; forms and rules are checked. */
export const build: Story = (root, tl, say) => {
    const go = one(root, "[data-go]"), rows = all(root, "[data-cc]"), counts = all(root, "[data-chip] [data-count]");
    reset(tl, root, 0);
    tl.call(say, [0], 0);
    ask(tl, root, 0, 0.4);
    show(tl, root, "plan", 3.5);
    tl.fromTo(go, { autoAlpha: 0, scale: 0.9 }, { autoAlpha: 1, scale: 1, duration: 0.3, immediateRender: false }, 3.7);
    point(tl, root, go, 4.3);
    tl.to(go, { autoAlpha: 0, duration: 0.25 }, 5.6);

    tl.call(say, [1], 5.8);
    show(tl, root, "building", 5.8); chip(tl, root, "members", 5.9); chip(tl, root, "forms", 6);
    countUp(tl, counts[0], 5.9, 2.2);
    tl.to(rows, { height: "1.62em", autoAlpha: 1, duration: 0.55, ease: "expo.out", stagger: 0.5 }, 6.1);
    rows.forEach((row, i) => tl.fromTo(all(row, "[data-v]"), { backgroundColor: "rgba(201,161,59,.5)" }, { backgroundColor: "rgba(201,161,59,0)", duration: 0.8, immediateRender: false, clearProps: "backgroundColor" }, 6.1 + i * 0.5));

    tl.call(say, [2], 8.2);
    countUp(tl, counts[1], 8.2, 0.7); countUp(tl, counts[2], 8.2, 0.7);
    show(tl, root, "built", 9); mark(tl, root, '[data-chip="members"], [data-chip="forms"]', "is-ok", true, 9);
    tl.call(say, [3], 9.6);
};
