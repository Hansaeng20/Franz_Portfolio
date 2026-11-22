/** Small geometric accents. Purely decorative, so all are hidden from screen readers. Colour via `currentColor`. */

type DecorProps = { className?: string }

export function Zigzag({ className }: DecorProps) {
    return (
        <svg viewBox="0 0 40 12" fill="none" aria-hidden="true" className={className}>
            <path d="M1 2l6.5 8L14 2l6.5 8L27 2l6.5 8L39 2" stroke="currentColor" strokeWidth="1.5" />
        </svg>
    )
}

export function Steps({ className }: DecorProps) {
    return (
        <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" className={className}>
            <path d="M1 1v14h16v16h16v16h16v16" stroke="currentColor" strokeWidth="1.5" />
        </svg>
    )
}

export function Diamonds({ className }: DecorProps) {
    return (
        <svg viewBox="0 0 16 136" aria-hidden="true" className={className}>
            <rect x="2" y="2" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.5" />
            {[40, 72, 104, 128].map((y) => (
                <rect key={y} x="8" y={y - 5} width="7" height="7" transform={`rotate(45 8 ${y - 1.5})`} fill="currentColor" />
            ))}
        </svg>
    )
}

export function Curve({ className }: DecorProps) {
    return (
        <svg viewBox="0 0 300 900" fill="none" aria-hidden="true" className={className}>
            <path
                d="M-40 120C80 260 110 420 70 560 30 700 60 820 200 840c80 12 110 60 100 140"
                stroke="currentColor"
                strokeWidth="1.25"
            />
        </svg>
    )
}
