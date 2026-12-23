import type { FC } from "react";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import { alpha, type Theme } from "@mui/material/styles";
import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import LocationOnRoundedIcon from "@mui/icons-material/LocationOnRounded";
import CheckRoundedIcon from "@mui/icons-material/CheckRounded";
import { Button } from "@components/Button";
import { SITE, SOCIAL_LINKS } from "@data/site";
import { AUTHOR_COMMITMENTS } from "./data";

const AUTHOR_INITIALS = SITE.author.name
    .split(" ")
    .map((part) => part[0])
    .join("");

/** "Who is behind the site": builds trust by putting a real person in front of the services. */
export const AuthorIntro: FC = () => (
    <Card
        component="aside"
        aria-label="Sobre el desarrollador"
        sx={{
            mb: 8,
            p: { xs: 3, md: 4 },
            borderRadius: "20px",
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "auto 1fr auto" },
            gap: { xs: 3, md: 4 },
            alignItems: "center",
            background: (theme: Theme) =>
                `linear-gradient(135deg, ${alpha(theme.palette.primary.main, 0.1)} 0%, ${alpha(theme.palette.background.paper, 0.8)} 60%)`,
        }}
    >
        <Box
            aria-hidden="true"
            sx={{
                width: 88,
                height: 88,
                borderRadius: "50%",
                display: "grid",
                placeItems: "center",
                fontSize: "2rem",
                fontWeight: 800,
                color: "#FFFFFF",
                background: "linear-gradient(135deg, #3B82F6 0%, #1F4E79 100%)",
                boxShadow: (theme: Theme) => `0 12px 30px ${alpha(theme.palette.primary.main, 0.35)}`,
            }}
        >
            {AUTHOR_INITIALS}
        </Box>

        <Box>
            <Typography component="p" variant="overline" sx={{ color: "primary.main", fontWeight: 700, letterSpacing: 1.4 }}>
                Quién está detrás de {SITE.name}
            </Typography>
            <Typography component="p" variant="h5" sx={{ fontWeight: 800, mb: 0.5 }}>
                Soy {SITE.author.name}, {SITE.author.jobTitle.toLowerCase()}
            </Typography>
            <Typography
                component="p"
                variant="body2"
                sx={{ display: "flex", alignItems: "center", gap: 0.5, color: "text.secondary", mb: 1.5 }}
            >
                <LocationOnRoundedIcon aria-hidden="true" sx={{ fontSize: "1rem" }} />
                {SITE.author.location} · Disponible para proyectos remotos
            </Typography>
            <Box component="ul" sx={{ p: 0, m: 0, listStyle: "none", display: "grid", gap: 0.8 }}>
                {AUTHOR_COMMITMENTS.map((commitment) => (
                    <Box component="li" key={commitment} sx={{ display: "flex", gap: 1, alignItems: "flex-start" }}>
                        <CheckRoundedIcon aria-hidden="true" sx={{ fontSize: "1.1rem", color: "success.main", mt: "2px" }} />
                        <Typography variant="body2" sx={{ color: "text.primary" }}>
                            {commitment}
                        </Typography>
                    </Box>
                ))}
            </Box>
        </Box>

        <Box sx={{ display: "flex", flexDirection: { xs: "row", md: "column" }, gap: 1.5, alignItems: { md: "flex-end" } }}>
            <Button link="/contact/" variant="contained">
                Hablemos
            </Button>
            <Box sx={{ display: "flex", gap: 1 }}>
                <IconButton
                    component="a"
                    href={SOCIAL_LINKS.github}
                    target="_blank"
                    rel="noopener noreferrer me"
                    aria-label="Ver perfil de GitHub"
                    sx={{ border: (theme: Theme) => `1px solid ${theme.palette.divider}` }}
                >
                    <GitHubIcon />
                </IconButton>
                <IconButton
                    component="a"
                    href={SOCIAL_LINKS.linkedin}
                    target="_blank"
                    rel="noopener noreferrer me"
                    aria-label="Ver perfil de LinkedIn"
                    sx={{ border: (theme: Theme) => `1px solid ${theme.palette.divider}` }}
                >
                    <LinkedInIcon />
                </IconButton>
            </Box>
        </Box>
    </Card>
);
