"use client";

import { useEffect, useRef, useState } from "react";
import type { AppLocale } from "@/types/locale";
import type { GuideKey } from "./guide.content";
import { PLACES, PROBLEMS, TOUR, searchPlaces } from "./guideKnow";

export type Msg = { id: number; who: "guide" | "you"; text: string };
export type Opt = { label: string; run: () => void };
type Field = "name" | "company" | "email" | "need";
const FIELDS: Field[] = ["name", "company", "email", "need"];
const ASK: Record<Field, GuideKey> = { name: "askName", company: "askCompany", email: "askEmail", need: "askNeed" };
const HINT: Record<Field, GuideKey> = { name: "phName", company: "phCompany", email: "phEmail", need: "phNeed" };
const MAX_TYPED = 40;                                                   // a cap per visit, so the box can't be hammered

/** The guide's conversation: what it has said, the choices on offer, and what typing means right now. */
export function useGuide(say: (k: GuideKey) => string, locale: AppLocale, go: (path: string) => void) {
    const [msgs, setMsgs] = useState<Msg[]>([]);
    const [opts, setOpts] = useState<Opt[]>([]);
    const [field, setField] = useState<Field | null>(null);
    const log = useRef<Msg[]>([]), lead = useRef<Record<string, string>>({}), timers = useRef<number[]>([]), typedCount = useRef(0), started = useRef(false);
    useEffect(() => () => timers.current.forEach(clearTimeout), []);

    const push = (who: Msg["who"], text: string) => { log.current = [...log.current, { id: log.current.length + 1, who, text }]; setMsgs(log.current); };
    /** the guide speaks after a short pause, then runs the next step */
    const guide = (text: string, then?: () => void, wait = 380) => { setOpts([]); timers.current.push(window.setTimeout(() => { push("guide", text); then?.(); }, wait)); };
    const place = (id: string) => PLACES.find((p) => p.id === id);

    const home = () => setOpts([{ label: say("optWhat"), run: what }, { label: say("optFind"), run: find }, { label: say("optTour"), run: () => tour(0) }, { label: say("optTalk"), run: talk }]);
    const again = () => guide(say("again"), home);
    const talk = () => { lead.current = {}; guide(say("askName"), () => setField("name")); };
    const show = (id: string) => {
        const p = place(id); if (!p) return again();
        go(p.path);
        guide(`${say("hereItIs")} ${p.title[locale]}.`, () => setOpts([{ label: say("talkAbout"), run: talk }, { label: say("showElse"), run: again }, { label: say("thanksRead"), run: () => guide(say("imHere")) }]), 650);
    };
    const what = () => guide(say("whatAnswer"), () => guide(say("whatAsk"), () => setOpts([
        ...["finance", "ai", "method"].map((id) => ({ label: place(id)?.title[locale] ?? id, run: () => show(id) })), { label: say("somethingElse"), run: again }])));
    const find = () => guide(say("findAsk"), () => setOpts([
        ...PROBLEMS.map((pr) => ({ label: pr.label[locale], run: () => guide(`${say("pointsTo")} ${pr.module[locale]}.`, () => setOpts([{ label: say("takeMe"), run: () => show(pr.place) }, { label: say("talkAbout"), run: talk }, { label: say("startAgain"), run: again }])) })),
        { label: say("none"), run: talk }]));
    const tour = (i: number) => {
        const stop = TOUR[i];
        go(stop.path ?? place(stop.place)?.path ?? "/");
        guide(stop.line[locale], () => (i < TOUR.length - 1
            ? setOpts([{ label: say("tourNext"), run: () => tour(i + 1) }, { label: say("tourStop"), run: again }])
            : guide(say("tourEnd"), () => setOpts([{ label: say("optTalk"), run: talk }, { label: say("optFind"), run: find }]))), 700);
    };

    const answer = (text: string, f: Field) => {
        if (f === "email" && !/^\S+@\S+\.\S+$/.test(text)) return guide(say("badEmail"));
        lead.current[f] = text;
        const next = FIELDS[FIELDS.indexOf(f) + 1];
        if (next) { setField(next); return guide(say(ASK[next])); }
        setField(null);
        const l = lead.current, transcript = log.current.map((m) => `${m.who === "you" ? "Visitor" : "Guide"}: ${m.text}`).join("\n");
        guide(say("sending"), () => {
            import("./guideLead").then(({ sendLead }) => sendLead({ name: l.name, company: l.company, email: l.email, need: l.need, transcript }))
                .catch(() => false)
                .then((ok) => guide(ok ? `${say("sent")} ${l.email}.` : say("sendFail"), () => setOpts([{ label: say("optTour"), run: () => tour(0) }, { label: say("done"), run: () => guide(say("thanksVisit")) }])));
        });
    };

    const typed = (raw: string) => {
        const text = raw.trim().slice(0, 500);
        if (!text) return;
        push("you", text);
        if (++typedCount.current > MAX_TYPED) return guide(say("limit"));
        if (field) return answer(text, field);
        const hits = searchPlaces(text);
        if (!hits.length) return guide(say("notFound"), () => setOpts([{ label: say("optTalk"), run: talk }, { label: say("optTour"), run: () => tour(0) }]));
        guide(say(hits.length === 1 ? "closest" : "closestMany"), () => setOpts([...hits.map((p) => ({ label: p.title[locale], run: () => show(p.id) })), { label: say("noneTalk"), run: talk }]));
    };

    return {
        msgs, opts, typed,
        hint: say(field ? HINT[field] : "placeholder"),
        pick: (o: Opt) => { push("you", o.label); setOpts([]); o.run(); },
        start: () => { if (started.current) return; started.current = true; guide(say("hello"), () => guide(say("start"), home, 500)); },
    };
}
