import type { FC } from "react";
import Box from "@mui/material/Box";
import IconButton from "@mui/material/IconButton";
import { alpha, type Theme } from "@mui/material/styles";
import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import EmailRoundedIcon from "@mui/icons-material/EmailRounded";
import PhoneRoundedIcon from "@mui/icons-material/PhoneRounded";
import { CONTACT, SOCIAL_LINKS } from "@data/site";
import { FooterColumnTitle } from "./FooterColumnTitle";

const contactLinkSx = {
    display: "flex",
    alignItems: "center",
    gap: 1,
    color: "text.secondary",
    textDecoration: "none",
    fontSize: "0.9rem",
    width: "fit-content",
    "&:hover": { color: "primary.main" },
} as const;

const socialButtonSx = {
    border: (theme: Theme) => `1px solid ${alpha(theme.palette.text.primary, 0.1)}`,
    color: "text.primary",
    "&:hover": { bgcolor: "primary.main", color: "primary.contrastText" },
} as const;

const SOCIALS = [
    { label: "GitHub de Mauricio Lores", href: SOCIAL_LINKS.github, Icon: GitHubIcon },
    { label: "LinkedIn de Mauricio Lores", href: SOCIAL_LINKS.linkedin, Icon: LinkedInIcon },
];

export const FooterContact: FC = () => (
    <Box>
        <FooterColumnTitle>Contacto Directo</FooterColumnTitle>
        <Box component="address" sx={{ fontStyle: "normal", display: "flex", flexDirection: "column", gap: 1.2, mb: 2 }}>
            <Box component="a" href={`mailto:${CONTACT.email}`} sx={contactLinkSx}>
                <EmailRoundedIcon aria-hidden="true" sx={{ fontSize: "1.1rem" }} />
                {CONTACT.email}
            </Box>
            <Box component="a" href={CONTACT.phoneHref} sx={contactLinkSx}>
                <PhoneRoundedIcon aria-hidden="true" sx={{ fontSize: "1.1rem" }} />
                {CONTACT.phoneDisplay}
            </Box>
        </Box>

        <Box sx={{ display: "flex", gap: 1 }}>
            {SOCIALS.map(({ label, href, Icon }) => (
                <IconButton
                    key={href}
                    component="a"
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer me"
                    aria-label={label}
                    sx={socialButtonSx}
                >
                    <Icon sx={{ fontSize: "1.2rem" }} />
                </IconButton>
            ))}
        </Box>
    </Box>
);
