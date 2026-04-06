"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export const LOADING_DONE_EVENT = "bezaleel:loadingDone";

// The three cinematic words
const WORDS = ["Wisdom.", "Craft.", "Intelligence."];

export default function LoadingScreen() {
    const overlayRef = useRef<HTMLDivElement>(null);
    const pixelGridRef = useRef<HTMLDivElement>(null);
    const word0Ref = useRef<HTMLDivElement>(null);
    const word1Ref = useRef<HTMLDivElement>(null);
    const word2Ref = useRef<HTMLDivElement>(null);
    const taglineRef = useRef<HTMLDivElement>(null);
    const lineRef = useRef<HTMLDivElement>(null);

    const [done, setDone] = useState(false);

    const gridCols = 8;
    const gridRows = 6;
    const totalPixels = gridCols * gridRows;

    const wordRefs = [word0Ref, word1Ref, word2Ref];

    useEffect(() => {
        document.body.style.overflow = "hidden";

        // Set initial states — everything hidden
        gsap.set([word0Ref.current, word1Ref.current, word2Ref.current, taglineRef.current, lineRef.current], {
            opacity: 0,
            y: 60,
            filter: "blur(12px)",
        });
        gsap.set(".pixel-block", { opacity: 0 });

        const tl = gsap.timeline();

        // ── INTRO PAUSE ──────────────────────────────────────────────
        tl.to({}, { duration: 0.4 });

        // ── WORD 1: "Wisdom." ─────────────────────────────────────────
        tl.to(word0Ref.current, {
            opacity: 1, y: 0, filter: "blur(0px)",
            duration: 0.7, ease: "power4.out",
        });
        tl.to({}, { duration: 0.55 });
        tl.to(word0Ref.current, {
            opacity: 0, y: -40, filter: "blur(8px)",
            duration: 0.45, ease: "power3.in",
        });

        // ── WORD 2: "Craft." ──────────────────────────────────────────
        tl.to(word1Ref.current, {
            opacity: 1, y: 0, filter: "blur(0px)",
            duration: 0.7, ease: "power4.out",
        }, "-=0.1");
        tl.to({}, { duration: 0.55 });
        tl.to(word1Ref.current, {
            opacity: 0, y: -40, filter: "blur(8px)",
            duration: 0.45, ease: "power3.in",
        });

        // ── WORD 3: "Intelligence." ───────────────────────────────────
        tl.to(word2Ref.current, {
            opacity: 1, y: 0, filter: "blur(0px)",
            duration: 0.7, ease: "power4.out",
        }, "-=0.1");
        tl.to({}, { duration: 0.55 });
        tl.to(word2Ref.current, {
            opacity: 0, y: -40, filter: "blur(8px)",
            duration: 0.45, ease: "power3.in",
        });

        // ── TAGLINE + LINE appear together ────────────────────────────
        tl.to([lineRef.current, taglineRef.current], {
            opacity: 1, y: 0, filter: "blur(0px)",
            duration: 0.65, ease: "power3.out",
            stagger: 0.1,
        }, "-=0.05");

        // Hold tagline
        tl.to({}, { duration: 1.0 });

        // ── PIXEL CURTAIN SWEEPS DOWN ─────────────────────────────────
        tl.to([lineRef.current, taglineRef.current], {
            opacity: 0, duration: 0.25, ease: "power2.in"
        });

        tl.to(".pixel-block", {
            opacity: 1,
            duration: 0.12,
            stagger: {
                amount: 0.32,
                from: "start",
                grid: [gridRows, gridCols],
            },
        }, "-=0.1");

        // ── REVEAL: set overlay transparent, then shatter blocks ──────
        tl.set(overlayRef.current, { background: "transparent" }, "+=0.05");

        tl.to(".pixel-block", {
            opacity: 0,
            duration: 0.1,
            stagger: {
                amount: 0.4,
                from: "start",
                grid: [gridRows, gridCols],
            },
            ease: "power1.inOut",
            onStart: () => {
                window.dispatchEvent(new CustomEvent(LOADING_DONE_EVENT));
            },
        });

        // ── DONE ──────────────────────────────────────────────────────
        tl.to(overlayRef.current, {
            opacity: 0,
            duration: 0.12,
            pointerEvents: "none",
            onComplete: () => {
                setDone(true);
                document.body.style.overflow = "";
                document.documentElement.removeAttribute("data-loading");
            },
        });

        return () => {
            tl.kill();
            document.body.style.overflow = "";
        };
    }, []);

    if (done) return null;

    return (
        <div
            ref={overlayRef}
            className="fixed inset-0 z-[9999] overflow-hidden bg-[#030303]"
            style={{ isolation: "isolate" }}
        >
            {/* ── PIXEL CURTAIN ── */}
            <div
                ref={pixelGridRef}
                className="absolute inset-0 pointer-events-none z-20"
                style={{
                    display: "grid",
                    gridTemplateColumns: `repeat(${gridCols}, 1fr)`,
                    gridTemplateRows: `repeat(${gridRows}, 1fr)`,
                }}
            >
                {Array.from({ length: totalPixels }).map((_, i) => (
                    <div key={i} className="pixel-block w-full h-full" style={{ background: "#1A1A1A" }} />
                ))}
            </div>

            {/* ── STAGE — centred word area ── */}
            <div className="absolute inset-0 flex flex-col items-center justify-center z-10 select-none">
                {/* Thin horizontal accent line */}
                <div
                    ref={lineRef}
                    style={{
                        width: 48,
                        height: 2,
                        background: "#F2AF1B",
                        marginBottom: 28,
                        borderRadius: 2,
                    }}
                />

                {/* Words — all stacked at same position, only one visible at a time */}
                <div style={{ position: "relative", height: "clamp(4rem, 12vw, 9rem)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    {WORDS.map((word, i) => (
                        <div
                            key={word}
                            ref={wordRefs[i]}
                            style={{
                                position: "absolute",
                                fontFamily: "var(--font-space-grotesk), sans-serif",
                                fontSize: "clamp(3.5rem, 10vw, 8rem)",
                                fontWeight: 700,
                                letterSpacing: "-0.04em",
                                color: i === 2 ? "#F2AF1B" : "#ffffff",
                                lineHeight: 1,
                                whiteSpace: "nowrap",
                            }}
                        >
                            {word}
                        </div>
                    ))}
                </div>

                {/* Tagline beneath */}
                <div
                    ref={taglineRef}
                    style={{
                        marginTop: 28,
                        fontFamily: "var(--font-space-grotesk), sans-serif",
                        fontSize: "clamp(0.75rem, 1.5vw, 0.95rem)",
                        fontWeight: 400,
                        letterSpacing: "0.25em",
                        textTransform: "uppercase",
                        color: "rgba(255,255,255,0.35)",
                    }}
                >
                    Bezaleel Creation
                </div>
            </div>
        </div>
    );
}
