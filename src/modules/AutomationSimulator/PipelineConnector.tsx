import type { FC } from "react";
import * as S from "./styled";

type PipelineConnectorProps = {
    state: S.ConnectorState;
    /** Color of the step the data leaves from. */
    color: string;
    travelMs: number;
};

export const PipelineConnector: FC<PipelineConnectorProps> = ({ state, color, travelMs }) => (
    <S.Connector aria-hidden="true" state={state} color={color} travelMs={travelMs} />
);
