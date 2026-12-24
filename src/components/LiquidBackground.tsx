"use client";

export default function LiquidBackground() {
    return (
        <div
            aria-hidden="true"
            className="fixed inset-0 z-[-1] overflow-hidden bg-black pointer-events-none"
            style={{
                backgroundImage: [
                    "radial-gradient(circle at 15% 15%, rgba(212, 175, 55, 0.14) 0%, transparent 45%)",
                    "radial-gradient(circle at 85% 35%, rgba(128, 0, 0, 0.18) 0%, transparent 50%)",
                    "radial-gradient(circle at 35% 85%, rgba(255, 191, 0, 0.1) 0%, transparent 45%)",
                ].join(", "),
            }}
        />
    );
}
