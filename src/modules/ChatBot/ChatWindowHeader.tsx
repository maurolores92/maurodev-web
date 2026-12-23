import type { FC } from "react";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import Avatar from "@mui/material/Avatar";
import Tooltip from "@mui/material/Tooltip";
import { alpha, type Theme } from "@mui/material/styles";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import RestartAltRoundedIcon from "@mui/icons-material/RestartAltRounded";
import SmartToyRoundedIcon from "@mui/icons-material/SmartToyRounded";

type ChatWindowHeaderProps = {
    titleId: string;
    onClose: () => void;
    onReset: () => void;
};

const actionButtonSx = {
    color: "text.secondary",
    "&:hover": { color: "text.primary" },
} as const;

export const ChatWindowHeader: FC<ChatWindowHeaderProps> = ({ titleId, onClose, onReset }) => (
    <Box
        sx={{
            px: 2,
            py: 1.6,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderBottom: (theme: Theme) => `1px solid ${theme.palette.divider}`,
            background: (theme: Theme) =>
                theme.palette.mode === "dark"
                    ? `linear-gradient(180deg, ${alpha("#1E293B", 0.7)} 0%, ${alpha("#0F172A", 0.5)} 100%)`
                    : "linear-gradient(180deg, #F8FAFC 0%, #F1F5F9 100%)",
        }}
    >
        <Stack
            direction="row"
            spacing={1.5}
            sx={{
                alignItems: "center",
            }}
        >
            <Avatar
                aria-hidden="true"
                sx={{
                    width: 38,
                    height: 38,
                    bgcolor: (theme: Theme) => (theme.palette.mode === "dark" ? "#2563EB" : theme.palette.primary.main),
                    color: "#FFFFFF",
                    boxShadow: `0 2px 8px ${alpha("#2563EB", 0.4)}`,
                }}
            >
                <SmartToyRoundedIcon sx={{ fontSize: 22 }} />
            </Avatar>
            <Box>
                <Typography
                    id={titleId}
                    component="h2"
                    variant="subtitle2"
                    sx={{ fontWeight: 700, fontSize: "0.92rem", lineHeight: 1.2 }}
                >
                    Asistente de MauroDev
                </Typography>
                <Stack
                    direction="row"
                    spacing={0.8}
                    sx={{
                        alignItems: "center",
                        mt: 0.3,
                    }}
                >
                    <Box
                        aria-hidden="true"
                        sx={{ width: 8, height: 8, borderRadius: "50%", bgcolor: "success.main" }}
                    />
                    <Typography
                        variant="caption"
                        sx={{ fontSize: "0.72rem", color: "text.secondary", fontWeight: 500 }}
                    >
                        En línea • Respuestas instantáneas
                    </Typography>
                </Stack>
            </Box>
        </Stack>

        <Stack direction="row" spacing={0.5}>
            <Tooltip title="Reiniciar conversación">
                <IconButton size="small" onClick={onReset} aria-label="Reiniciar conversación" sx={actionButtonSx}>
                    <RestartAltRoundedIcon fontSize="small" />
                </IconButton>
            </Tooltip>
            <Tooltip title="Cerrar chat">
                <IconButton size="small" onClick={onClose} aria-label="Cerrar chat" sx={actionButtonSx}>
                    <CloseRoundedIcon fontSize="small" />
                </IconButton>
            </Tooltip>
        </Stack>
    </Box>
);
