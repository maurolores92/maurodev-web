import type { FC } from "react";
import * as S from "./styled";
import { useTimelineProgress } from "./useTimelineProgress";
import type { ProcessStep } from "./types";

type ProcessTimelineProps = {
    steps: ProcessStep[];
};

/** Decorative: the cards below carry the same numbers and titles. */
export const ProcessTimeline: FC<ProcessTimelineProps> = ({ steps }) => {
    const { timelineRef, fillRef, activeCount } = useTimelineProgress(steps.length);
    const gradient = `linear-gradient(90deg, ${steps.map((step) => step.color).join(", ")})`;
    // Nodes sit at the center of each grid column; the line runs between the outer ones.
    const columnWidth = 100 / steps.length;
    const edgeInset = `${columnWidth / 2}%`;

    return (
        <S.Timeline ref={timelineRef} aria-hidden="true">
            <S.Track style={{ left: edgeInset, right: edgeInset }}>
                <S.TrackFill ref={fillRef} gradient={gradient} />
            </S.Track>
            {steps.map((step, index) => (
                <S.Node
                    key={step.number}
                    color={step.color}
                    isActive={index < activeCount}
                    style={{ left: `${columnWidth * (index + 0.5)}%` }}
                >
                    {step.number}
                </S.Node>
            ))}
        </S.Timeline>
    );
};
