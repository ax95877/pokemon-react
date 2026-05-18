import { useEffect, useRef } from "react";
import gsap from "gsap";

interface FloatingTextProps {
    text: string;
    className: string;
    delay?: number;
    stagger?: number;
    /** word is split by space or char */
    split?: "space" | "char";
    as?: keyof React.JSX.IntrinsicElements;
}

export function FloatingText({
    text,
    className = "",
    delay = 0,
    stagger = 0.05,
    split = "space",
    as: Tag = "p" }: FloatingTextProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const tokens = split === "space" ? text.split(" ") : text.split("");
    useEffect(() => {
        const el = containerRef.current;
        const spans = el.querySelectorAll<HTMLElement>(".float-token");
        if (!el) return;
        const ctx = gsap.context(() => {
            gsap.fromTo(spans,
                { y: 40, opacity: 0, filter: "blur(5px)" },
                {
                    y: 0,
                    opacity: 1,
                    filter: "blur(0px)",
                    duration: 0.7,
                    stagger,
                    delay,
                    ease: "power3.out"
                })
        }, el);
        return () => ctx.revert();
    }, [delay, stagger, text])


    return (
        // @ts-expect-error - dynamic tag
        <Tag ref={containerRef} className={className} aria-label={text}>
            {/*Add floating text*/}
            {tokens.map((token, index) => (
                <span key={`${token}-${index}`}
                    style={{ opacity: 0, willChange: "opacity, transform" }}
                    className="float-token inline-block">
                    {token}
                </span>
            ))}
        </Tag>
    );
}