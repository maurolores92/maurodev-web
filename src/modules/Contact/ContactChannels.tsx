import type { FC, ReactNode } from "react";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import Typography from "@mui/material/Typography";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import AlternateEmailRoundedIcon from "@mui/icons-material/AlternateEmailRounded";
import LocationOnRoundedIcon from "@mui/icons-material/LocationOnRounded";
import { FadeIn } from "@utils/animations/FadeIn";
import { CONTACT, SITE, getWhatsAppUrl } from "@data/site";

type Channel = {
    label: string;
    value: string;
    icon: ReactNode;
    href?: string;
    external?: boolean;
};

const iconSx = { fontSize: "2rem", color: "primary.main" };

const CHANNELS: Channel[] = [
    {
        label: "WhatsApp",
        value: CONTACT.phoneDisplay,
        icon: <WhatsAppIcon sx={iconSx} />,
        href: getWhatsAppUrl("Hola Mauro! Quiero consultar por un proyecto."),
        external: true,
    },
    {
        label: "Correo Electrónico",
        value: CONTACT.email,
        icon: <AlternateEmailRoundedIcon sx={iconSx} />,
        href: `mailto:${CONTACT.email}`,
    },
    {
        label: "Ubicación",
        value: `${SITE.author.location} · Trabajo remoto`,
        icon: <LocationOnRoundedIcon sx={iconSx} />,
    },
];

export const ContactChannels: FC = () => (
    <Box
        component="ul"
        sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "repeat(3, 1fr)" },
            gap: 3,
            maxWidth: 1000,
            mx: "auto",
            p: 0,
            listStyle: "none",
        }}
    >
        {CHANNELS.map((channel, index) => (
            <li key={channel.label}>
                <FadeIn delay={0.1 * (index + 1)}>
                    <Card
                        component={channel.href ? "a" : "div"}
                        href={channel.href}
                        target={channel.external ? "_blank" : undefined}
                        rel={channel.external ? "noopener noreferrer" : undefined}
                        sx={{
                            textDecoration: "none",
                            color: "inherit",
                            p: 2.5,
                            borderRadius: "12px",
                            display: "flex",
                            alignItems: "center",
                            gap: 2,
                            height: "100%",
                            transition: "transform 0.2s ease, border-color 0.2s ease",
                            "&:hover": channel.href
                                ? { transform: "translateY(-3px)", borderColor: "primary.main" }
                                : undefined,
                        }}
                    >
                        {channel.icon}
                        <Box sx={{ minWidth: 0 }}>
                            <Typography variant="caption" sx={{ color: "text.secondary", display: "block" }}>
                                {channel.label}
                            </Typography>
                            <Typography variant="body2" sx={{ fontWeight: 700, overflowWrap: "anywhere" }}>
                                {channel.value}
                            </Typography>
                        </Box>
                    </Card>
                </FadeIn>
            </li>
        ))}
    </Box>
);
