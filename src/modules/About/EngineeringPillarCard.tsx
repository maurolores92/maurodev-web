import type { FC } from "react";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import { alpha, type Theme } from "@mui/material/styles";
import type { EngineeringPillar } from "./data";

export const EngineeringPillarCard: FC<{ pillar: EngineeringPillar }> = ({ pillar }) => (
    <Card
        component="li"
        sx={{
            borderRadius: "14px",
            bgcolor: (theme: Theme) =>
                alpha(theme.palette.background.paper, theme.palette.mode === "dark" ? 0.6 : 0.8),
            backdropFilter: "blur(10px)",
            transition: "transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease",
            "&:hover": {
                borderColor: pillar.color,
                transform: "translateX(6px)",
                boxShadow: `0 8px 24px ${alpha(pillar.color, 0.12)}`,
            },
        }}
    >
        <CardContent sx={{ p: "18px !important" }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 1 }}>
                <Box
                    aria-hidden="true"
                    sx={{
                        width: 36,
                        height: 36,
                        flexShrink: 0,
                        borderRadius: "8px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        backgroundColor: alpha(pillar.color, 0.08),
                        color: pillar.color,
                    }}
                >
                    <pillar.icon sx={{ fontSize: "1.3rem" }} />
                </Box>
                <Typography component="h3" variant="subtitle1" sx={{ fontWeight: 700, fontSize: "1.02rem" }}>
                    {pillar.title}
                </Typography>
            </Box>
            <Typography variant="body2" sx={{ color: "text.secondary", lineHeight: 1.55, fontSize: "0.88rem", pl: "48px" }}>
                {pillar.description}
            </Typography>
        </CardContent>
    </Card>
);
