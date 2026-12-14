import { all, one, pill, typeInto, type Story } from "./kit";

/** Inside the box: the sources connect, the pointer switches the model, a question is asked and answered with a chart. */
export const cloud: Story = (root, tl, say) => {
    const body = one(root, ".ais-body"), ptr = one(root, "[data-ptr]"), pick = one(root, "[data-pick]"), models = all(root, "[data-model]"), srcs = all(root, "[data-src]"), answer = one(root, "[data-answer]");
    const rtl = getComputedStyle(root).direction === "rtl";
    // where the pointer has to go to sit on a model's name, measured when the tween starts
    const over = (el: HTMLElement, axis: "x" | "y") => () => {
        const a = el.getBoundingClientRect(), b = body?.getBoundingClientRect() ?? a;
        return axis === "x" ? a.left - b.left + a.width * 0.55 : a.top - b.top + a.height * 0.5;
    };
    const choose = (i: number, at: number) => {
        tl.to(pick, { xPercent: (rtl ? -100 : 100) * i, duration: 0.7, ease: "expo.out" }, at);
        models.forEach((m, k) => tl.to(m, { color: k === i ? "#ffffff" : "#0b1433", duration: 0.3 }, at));
    };
    tl.call(() => srcs.forEach((s) => s.classList.remove("is-in")), [], 0);
    tl.set(pick, { xPercent: 0 }, 0).set(models, { color: "#0b1433" }, 0).set(models[0], { color: "#ffffff" }, 0);
    tl.set(all(root, "[data-bar]"), { scaleY: 0 }, 0).set([answer, one(root, ".ais-talk .ais-bubble")], { autoAlpha: 0, y: 10 }, 0).set(ptr, { autoAlpha: 0, x: 0, y: 0 }, 0);
    tl.call(say, [0], 0); pill(tl, root, "a", 0);
    srcs.forEach((s, i) => tl.call(() => s.classList.add("is-in"), [], 0.5 + i * 0.38));

    tl.call(say, [1], 1.9).set(ptr, { autoAlpha: 1, x: over(models[0], "x"), y: () => over(models[0], "y")() + 40 }, 1.9);
    [1, 2].forEach((i, n) => {
        const at = 2 + n * 1.45;
        tl.to(ptr, { x: over(models[i], "x"), y: over(models[i], "y"), duration: 0.8, ease: "expo.out" }, at);
        choose(i, at + 0.85);
    });
    tl.to(ptr, { autoAlpha: 0, duration: 0.3 }, 4.9);

    tl.call(say, [2], 5); pill(tl, root, "b", 5);
    tl.to(one(root, ".ais-talk .ais-bubble"), { autoAlpha: 1, y: 0, duration: 0.5, ease: "expo.out" }, 5);
    typeInto(tl, one(root, "[data-type]"), 5.1, 1.2);
    tl.to(all(root, "[data-bar]"), { scaleY: 1, duration: 0.9, ease: "expo.out", stagger: 0.04 }, 6.7).to(answer, { autoAlpha: 1, y: 0, duration: 0.6, ease: "expo.out" }, 6.7);
    typeInto(tl, answer, 6.8, 1.5);
    pill(tl, root, "c", 8.4); tl.call(say, [3], 8.5);
};
