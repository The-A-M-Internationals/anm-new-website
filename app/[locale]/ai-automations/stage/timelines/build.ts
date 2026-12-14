import { all, countUp, one, pill, typeInto, type Story } from "./kit";

/** You ask; the new dimension joins the app and its members build; forms and rules are checked. */
export const build: Story = (root, tl, say) => {
    const counts = all(root, "[data-count]"), fresh = one(root, "[data-new]"), card = one(root, "[data-card]");
    tl.set(fresh, { height: 0, paddingBlock: 0, autoAlpha: 0 }, 0).set(card, { autoAlpha: 0, y: 12 }, 0).set(one(root, "[data-meter]"), { scaleX: 0 }, 0);
    tl.set(all(root, "[data-member]"), { autoAlpha: 0, x: -8 }, 0).set(all(root, "[data-chip]"), { autoAlpha: 0, y: 10 }, 0);
    tl.call(say, [0], 0); pill(tl, root, "a", 0);
    typeInto(tl, one(root, "[data-type]"), 0.3, 1.4);

    tl.call(say, [1], 2); pill(tl, root, "b", 2);
    tl.to(fresh, { height: "auto", paddingBlock: "0.42em", autoAlpha: 1, duration: 0.7, ease: "expo.out" }, 2.1).to(card, { autoAlpha: 1, y: 0, duration: 0.7, ease: "expo.out" }, 2.1);
    tl.to(one(root, "[data-meter]"), { scaleX: 1, duration: 2.6, ease: "power2.inOut" }, 2.4);
    countUp(tl, counts[2], 2.4, 2.6);
    tl.to(all(root, "[data-member]"), { autoAlpha: 1, x: 0, duration: 0.5, ease: "expo.out", stagger: 0.23 }, 2.5);

    tl.call(say, [2], 5.4);
    countUp(tl, counts[0], 5.4, 0.6); countUp(tl, counts[1], 5.4, 0.6);
    tl.to(all(root, "[data-chip]"), { autoAlpha: 1, y: 0, duration: 0.6, ease: "expo.out", stagger: 0.38 }, 5.6);
    pill(tl, root, "c", 6.8); tl.call(say, [3], 6.9);
};
