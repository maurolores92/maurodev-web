import { useCallback, useState } from "react";
import Box from "@mui/material/Box";
import useMediaQuery from "@mui/material/useMediaQuery";
import Zoom from "@mui/material/Zoom";
import { ThemeRegistry } from "@components/ThemeRegistry";
import { ChatTrigger } from "./ChatTrigger";
import { ChatWindow } from "./ChatWindow";
import { AI_ENABLED, useChatConversation } from "./useChatConversation";

/** The window grows out of the robot, with a slight bounce. */
const BOUNCE = "cubic-bezier(0.34, 1.4, 0.64, 1)";
const transitionSx = { gridArea: "1 / 1", justifySelf: "end", alignSelf: "end", transformOrigin: "calc(100% - 38px) calc(100% - 38px)" };

export const Chatbot = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [hasBeenClosed, setHasBeenClosed] = useState(false);
    const { messages, options, isTyping, selectOption, ask, reset } = useChatConversation({ withMenu: true });
    const prefersReducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");

    const handleOpen = useCallback(() => setIsOpen(true), []);
    const handleClose = useCallback(() => {
        setHasBeenClosed(true);
        setIsOpen(false);
    }, []);

    return (
        <ThemeRegistry>
            <Box sx={{ display: "grid", pointerEvents: "none", "& > *": { pointerEvents: "auto" } }}>
                <Zoom
                    in={isOpen}
                    timeout={prefersReducedMotion ? 0 : { enter: 420, exit: 200 }}
                    easing={{ enter: BOUNCE, exit: "ease-in" }}
                    mountOnEnter
                    unmountOnExit
                >
                    <Box sx={transitionSx}>
                        <ChatWindow
                            messages={messages}
                            currentOptions={options}
                            isTyping={isTyping}
                            onClose={handleClose}
                            onReset={reset}
                            onSelectOption={selectOption}
                            onAsk={AI_ENABLED ? ask : undefined}
                        />
                    </Box>
                </Zoom>
                <Zoom
                    in={!isOpen}
                    timeout={prefersReducedMotion ? 0 : { enter: 350, exit: 180 }}
                    easing={{ enter: BOUNCE, exit: "ease-in" }}
                    unmountOnExit
                >
                    <Box sx={transitionSx}>
                        <ChatTrigger onClick={handleOpen} autoFocus={hasBeenClosed} />
                    </Box>
                </Zoom>
            </Box>
        </ThemeRegistry>
    );
};

export default Chatbot;
