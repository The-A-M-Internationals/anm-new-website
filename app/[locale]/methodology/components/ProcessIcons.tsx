/**
 * Line drawings for "Why Process Matters". Shapes marked data-draw are drawn in by useProcessDraw;
 * the gold shape in each is the point being made. Decorative, so hidden from screen readers.
 */
const ink = { fill: "none", stroke: "#0b1433", strokeWidth: 1.4, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
const gold = { ...ink, stroke: "#C9A84C", strokeWidth: 2.2 };

const SHAPES = [
    // A bumpy line settles onto a steady one
    <>
        <path data-draw {...ink} d="M10 70 q20 -40 40 0 t40 0 t40 0 t40 0" />
        <path data-draw {...gold} d="M10 70 H200" />
        <path {...ink} d="M10 96 H200" strokeDasharray="2 6" />
    </>,
    // A clock, then an arrow that moves on
    <>
        <circle data-draw {...ink} cx="70" cy="62" r="46" />
        <path data-draw {...ink} d="M70 30 V62 L94 76" />
        <path data-draw {...gold} d="M124 62 H206 M186 44 L206 62 L186 80" />
    </>,
    // Two frames with a solid piece set inside them
    <>
        <rect data-draw {...ink} x="14" y="14" width="96" height="96" rx="4" />
        <rect data-draw {...ink} x="38" y="38" width="96" height="96" rx="4" />
        <rect data-draw {...gold} x="62" y="62" width="48" height="48" rx="4" />
    </>,
];

export default function ProcessIcon({ index }: { index: number }) {
    return (
        <svg viewBox="0 0 220 140" aria-hidden className="mb-4 mt-1 h-auto w-[150px] overflow-visible md:mb-6 md:mt-1 md:w-[min(100%,300px)] rtl:-scale-x-100">
            {SHAPES[index % SHAPES.length]}
        </svg>
    );
}
