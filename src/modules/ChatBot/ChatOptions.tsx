import type { FC } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import type { Theme } from "@mui/material/styles";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import EmailRoundedIcon from "@mui/icons-material/EmailRounded";
import LanguageRoundedIcon from "@mui/icons-material/LanguageRounded";
import RestartAltRoundedIcon from "@mui/icons-material/RestartAltRounded";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import AutoAwesomeRoundedIcon from "@mui/icons-material/AutoAwesomeRounded";
import type { ChatOption } from "./types";

interface ChatOptionsProps {
    options: ChatOption[];
    onSelectOption: (option: ChatOption) => void;
}

const getOptionIcon = (iconType?: ChatOption["iconType"], variant?: ChatOption["variant"]) => {
    switch (iconType) {
        case "whatsapp":
            return <WhatsAppIcon sx={{ fontSize: 18, color: "#22c55e" }} />;
        case "email":
            return <EmailRoundedIcon sx={{ fontSize: 18 }} />;
        case "web":
            return <LanguageRoundedIcon sx={{ fontSize: 18 }} />;
        case "refresh":
            return <RestartAltRoundedIcon sx={{ fontSize: 18 }} />;
        default:
            return variant === "primary" ? (
                <AutoAwesomeRoundedIcon sx={{ fontSize: 16 }} />
            ) : (
                <ArrowForwardRoundedIcon sx={{ fontSize: 16, opacity: 0.7 }} />
            );
    }
};

export const ChatOptions: FC<ChatOptionsProps> = ({ options, onSelectOption }) => {
    if (!options || options.length === 0) return null;

    return (
        <Stack spacing={1} sx={{ mt: 1, width: "100%" }}>
            {options.map((opt, idx) => {
                const isLink = Boolean(opt.url);
                const isPrimary = opt.variant === "primary";
                const isSecondary = opt.variant === "secondary";

                return (
                    <Button
                        key={`${opt.label}-${idx}`}
                        variant={isPrimary ? "contained" : isSecondary ? "contained" : "outlined"}
                        component={isLink ? "a" : "button"}
                        href={opt.url}
                        target={opt.isExternal ? "_blank" : undefined}
                        rel={opt.isExternal ? "noopener noreferrer" : undefined}
                        onClick={!isLink ? () => onSelectOption(opt) : undefined}
                        startIcon={getOptionIcon(opt.iconType, opt.variant)}
                        size="small"
                        sx={{
                            justifyContent: "flex-start",
                            textAlign: "left",
                            py: 0.9,
                            px: 1.5,
                            borderRadius: 2,
                            fontSize: "0.82rem",
                            lineHeight: 1.35,
                            textTransform: "none",
                            fontWeight: isPrimary ? 600 : 500,
                            ...(isPrimary && {
                                background: (theme: Theme) =>
                                    theme.palette.mode === "dark"
                                        ? "linear-gradient(135deg, #10b981 0%, #059669 100%)"
                                        : "linear-gradient(135deg, #16a34a 0%, #15803d 100%)",
                                color: "#FFFFFF",
                                boxShadow: "0 3px 10px rgba(16, 185, 129, 0.3)",
                                "&:hover": {
                                    boxShadow: "0 5px 16px rgba(16, 185, 129, 0.45)",
                                    transform: "translateY(-1px)",
                                },
                            }),
                            ...(isSecondary && {
                                background: (theme: Theme) =>
                                    theme.palette.mode === "dark" ? "#1E293B" : "#E2E8F0",
                                color: (theme: Theme) =>
                                    theme.palette.mode === "dark" ? "#93C5FD" : "#1E3A8A",
                                "&:hover": {
                                    background: (theme: Theme) =>
                                        theme.palette.mode === "dark" ? "#334155" : "#CBD5E1",
                                },
                            }),
                            ...(!isPrimary &&
                                !isSecondary && {
                                    borderColor: (theme: Theme) =>
                                        theme.palette.mode === "dark"
                                            ? "rgba(255, 255, 255, 0.12)"
                                            : "rgba(0, 0, 0, 0.12)",
                                    color: (theme: Theme) =>
                                        theme.palette.mode === "dark" ? "#E2E8F0" : "#334155",
                                    "&:hover": {
                                        borderColor: (theme: Theme) =>
                                            theme.palette.mode === "dark" ? "#60A5FA" : "#1F4E79",
                                        backgroundColor: (theme: Theme) =>
                                            theme.palette.mode === "dark"
                                                ? "rgba(96, 165, 250, 0.08)"
                                                : "rgba(31, 78, 121, 0.05)",
                                    },
                                }),
                        }}
                    >
                        <Box component="span" sx={{ flex: 1 }}>
                            {opt.label}
                        </Box>
                    </Button>
                );
            })}
        </Stack>
    );
};
