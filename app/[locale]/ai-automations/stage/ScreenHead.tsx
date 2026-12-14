type Props = { title: string; sub: string; badge?: string | null; status: { value: string }[]; children?: React.ReactNode };

/** Top bar of a screen: its name, what it is working on, and a status pill the story moves through (three texts). */
export default function ScreenHead({ title, sub, badge, status, children }: Props) {
    return (
        <header className="ais-head">
            <b>{title}</b>
            <span>{sub}</span>
            {badge && <em>{badge}</em>}
            {children}
            <div data-pill data-a={status[0].value} data-b={status[1].value} data-c={status[2].value} className="ais-pill">{status[2].value}</div>
        </header>
    );
}
