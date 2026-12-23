import { type FC, useEffect, useId, useRef } from "react";
import { styled } from "@mui/material/styles";
import { keyframes } from "@emotion/react";

/** How far the pupils travel, in SVG units. */
const MAX_LOOK = 3.2;
/** Cursor distance (px) at which the pupils reach the edge of the eye. */
const FULL_LOOK_DISTANCE = 260;

const blink = keyframes`
  0%, 94%, 100% { transform: scaleY(1); }
  97% { transform: scaleY(0.08); }
`;

const lookAround = keyframes`
  0%, 20%, 100% { transform: translate(0, 0); }
  28%, 44% { transform: translate(-2.6px, 0.6px); }
  52%, 70% { transform: translate(2.6px, -0.8px); }
  78% { transform: translate(0, 1.6px); }
`;

const Face = styled("svg")({
    display: "block",
    overflow: "visible",
    "& .bot-head": {
        transform: "rotate(calc(var(--look-x, 0) * 1.6deg)) translate(calc(var(--look-x, 0) * 0.35px), calc(var(--look-y, 0) * 0.35px))",
        transformOrigin: "36px 58px",
        transition: "transform 0.18s ease-out",
    },
    "& .bot-pupils": {
        transform: "translate(calc(var(--look-x, 0) * 1px), calc(var(--look-y, 0) * 1px))",
        transition: "transform 0.09s ease-out",
    },
    "&.bot-animated .bot-eyes": {
        transformOrigin: "36px 37px",
        animation: `${blink} 5s ease-in-out infinite`,
    },
    // No cursor to follow on touch screens: the robot looks around by itself.
    "@media (hover: none)": {
        "&.bot-animated .bot-pupils": { animation: `${lookAround} 8s ease-in-out infinite` },
    },
    "@media (prefers-reduced-motion: reduce)": {
        "&.bot-animated .bot-eyes, &.bot-animated .bot-pupils": { animation: "none" },
    },
});

type BotFaceProps = {
    size: number;
    /** Follow the cursor and blink. Leave it off for the small avatars. */
    animated?: boolean;
};

/** MauroDev's robot. Decorative: the control that contains it carries the label. */
export const BotFace: FC<BotFaceProps> = ({ size, animated = false }) => {
    const ref = useRef<SVGSVGElement | null>(null);
    const gradientId = useId();

    useEffect(() => {
        if (!animated) return;
        const canFollow = window.matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)");
        if (!canFollow.matches) return;

        let frame = 0;
        const handleMove = (event: PointerEvent) => {
            cancelAnimationFrame(frame);
            frame = requestAnimationFrame(() => {
                const face = ref.current;
                if (!face) return;
                const box = face.getBoundingClientRect();
                const dx = event.clientX - (box.left + box.width / 2);
                const dy = event.clientY - (box.top + box.height / 2);
                const distance = Math.hypot(dx, dy) || 1;
                const reach = Math.min(distance / FULL_LOOK_DISTANCE, 1) * MAX_LOOK;
                face.style.setProperty("--look-x", ((dx / distance) * reach).toFixed(2));
                face.style.setProperty("--look-y", ((dy / distance) * reach).toFixed(2));
            });
        };

        window.addEventListener("pointermove", handleMove, { passive: true });
        return () => {
            cancelAnimationFrame(frame);
            window.removeEventListener("pointermove", handleMove);
        };
    }, [animated]);

    return (
        <Face
            ref={ref}
            className={animated ? "bot-animated" : undefined}
            viewBox="0 0 72 72"
            width={size}
            height={size}
            aria-hidden="true"
            focusable="false"
        >
            <defs>
                <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stopColor="#60A5FA" />
                    <stop offset="1" stopColor="#1D4ED8" />
                </linearGradient>
            </defs>
            <g className="bot-head">
                <path d="M36 18V9" stroke="#93C5FD" strokeWidth="3" strokeLinecap="round" />
                <circle cx="36" cy="7" r="4.5" fill="#22C55E" />
                <rect x="4" y="31" width="9" height="16" rx="4.5" fill="#1E40AF" />
                <rect x="59" y="31" width="9" height="16" rx="4.5" fill="#1E40AF" />
                <rect x="9" y="16" width="54" height="46" rx="17" fill={`url(#${gradientId})`} />
                <rect x="15" y="25" width="42" height="24" rx="12" fill="#0B1226" />
                <g className="bot-eyes">
                    <circle cx="27" cy="37" r="7" fill="#F8FAFC" />
                    <circle cx="45" cy="37" r="7" fill="#F8FAFC" />
                    <g className="bot-pupils">
                        <circle cx="27" cy="37" r="3.6" fill="#1D4ED8" />
                        <circle cx="45" cy="37" r="3.6" fill="#1D4ED8" />
                        <circle cx="28.3" cy="35.7" r="1.1" fill="#FFFFFF" />
                        <circle cx="46.3" cy="35.7" r="1.1" fill="#FFFFFF" />
                    </g>
                </g>
                <path d="M30 54q6 4 12 0" stroke="#DBEAFE" strokeWidth="2.5" strokeLinecap="round" fill="none" />
            </g>
        </Face>
    );
};
