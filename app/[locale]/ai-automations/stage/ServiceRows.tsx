import GoButton from "./GoButton";
import PointTicks from "./PointTicks";
import type { AiService } from "./types";

type Props = {
    services: AiService[];
    active: number;
    more: string;
    onPick: (i: number) => void;
    onGo: (e: React.MouseEvent, href: string) => void;
};

/**
 * The three services as ruled rows. The one in focus opens: its name grows, its description and its
 * three points appear under it and tick themselves off one after another (see PointTicks).
 * The rule above the open row fills with gold as the scroll passes through that service.
 */
export default function ServiceRows({ services, active, more, onPick, onGo }: Props) {
    return (
        <div>
            {services.map((s, i) => {
                const on = i === active;
                return (
                    <div key={s.title} className={`ais-row ${on ? "is-on" : ""}`}>
                        <button type="button" onClick={() => onPick(i)} aria-expanded={on} className="ais-name cursor-pointer">
                            <span>{s.title}{s.badge && <em>{s.badge}</em>}</span>
                            <i aria-hidden />
                        </button>
                        <div className="ais-open">
                            <div>
                                <p>{s.description}</p>
                                <PointTicks items={s.items} on={on} />
                                <GoButton href={s.href} label={more} focusable={on} onGo={onGo} />
                            </div>
                        </div>
                    </div>
                );
            })}
        </div>
    );
}
