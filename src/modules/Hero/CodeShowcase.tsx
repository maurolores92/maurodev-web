import type { CSSProperties, FC } from "react";
import TerminalRoundedIcon from "@mui/icons-material/TerminalRounded";
import * as S from "./codeWindow.styled";
import { CODE_BUILD_RESULT, CODE_FILE_NAME, CODE_LINES } from "./data";
import type { CodeLine } from "./types";

const MS_PER_CHAR = 11;
const START_DELAY_MS = 400;
const PAUSE_BETWEEN_LINES_MS = 90;

type TimedLine = CodeLine & { chars: number; delayMs: number };

/** Start time of each line so they type one after another (pure, same on server and client). */
const scheduleLines = (lines: CodeLine[]) => {
    let cursorMs = START_DELAY_MS;
    const timed: TimedLine[] = lines.map((line) => {
        const chars = line.tokens.reduce((total, token) => total + token.text.length, 0);
        const delayMs = cursorMs;
        cursorMs += chars * MS_PER_CHAR + PAUSE_BETWEEN_LINES_MS;
        return { ...line, chars, delayMs };
    });
    return { timed, endMs: cursorMs };
};

const { timed: TIMED_LINES, endMs: TYPING_END_MS } = scheduleLines(CODE_LINES);

/**
 * Code window that "types" itself with pure CSS: the full code is in the HTML from the
 * server render, so it costs no JS and works without hydration or with reduced motion.
 */
export const CodeShowcase: FC = () => (
    <S.Window
        style={{ "--typing-end": `${TYPING_END_MS}ms`, "--char-ms": `${MS_PER_CHAR}ms` } as CSSProperties}
    >
        <S.TitleBar>
            <S.Dots aria-hidden="true">
                <span />
                <span />
                <span />
            </S.Dots>
            <S.FileName>
                <TerminalRoundedIcon sx={{ fontSize: "0.95rem", opacity: 0.7 }} aria-hidden="true" />
                <span className="file-name-text">{CODE_FILE_NAME}</span>
            </S.FileName>
            <S.StatusBadge>
                <span className="status-dot" aria-hidden="true" />
                <span className="status-busy" aria-hidden="true">
                    COMPILANDO…
                </span>
                <span className="status-ready">PROD READY</span>
            </S.StatusBadge>
        </S.TitleBar>

        <S.CodeBody>
            <code>
                {TIMED_LINES.map((line, index) => (
                    <S.CodeLineRow
                        key={index}
                        indent={line.indent}
                        style={{ "--chars": line.chars, "--delay": `${line.delayMs}ms` } as CSSProperties}
                    >
                        {line.tokens.map((token, tokenIndex) => (
                            <S.Token key={tokenIndex} tone={token.tone}>
                                {token.text}
                            </S.Token>
                        ))}
                        {index === TIMED_LINES.length - 1 && <S.Caret aria-hidden="true" />}
                    </S.CodeLineRow>
                ))}
            </code>
            <S.BuildResult>{CODE_BUILD_RESULT}</S.BuildResult>
        </S.CodeBody>
    </S.Window>
);
