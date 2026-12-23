import type { FC } from "react";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import { alpha, type Theme } from "@mui/material/styles";
import { ThemeRegistry } from "@components/ThemeRegistry";
import { GRID_ITEMS, Reveal } from "@utils/animations/Reveal";
import { servicesData } from "./data";
import { ServiceCard } from "./ServiceCard";
import { ServicesHeader } from "./ServicesHeader";
import { ServicesCta } from "./ServicesCta";

/** The last two services (WhatsApp IA & AI Apps) take wider columns. */
const WIDE_SERVICES_FROM_INDEX = 3;

type ServicesProps = {
    headingLevel?: "h1" | "h2";
};

export const Services: FC<ServicesProps> = ({ headingLevel = "h2" }) => (
    <ThemeRegistry>
        <Box
            component="section"
            id="servicios"
            aria-labelledby="services-title"
            sx={{
                py: { xs: 9, md: 14 },
                backgroundColor: "background.default",
                position: "relative",
                overflow: "hidden",
            }}
        >
            <Box
                aria-hidden="true"
                sx={{
                    position: "absolute",
                    top: "10%",
                    left: "50%",
                    transform: "translateX(-50%)",
                    width: { xs: 300, md: 700 },
                    height: { xs: 300, md: 450 },
                    background: (theme: Theme) =>
                        `radial-gradient(circle, ${alpha(theme.palette.secondary.main, theme.palette.mode === "dark" ? 0.08 : 0.06)} 0%, transparent 70%)`,
                    pointerEvents: "none",
                    zIndex: 0,
                }}
            />

            <Container maxWidth="lg" sx={{ position: "relative", zIndex: 1 }}>
                <Reveal variant="mask">
                    <ServicesHeader headingLevel={headingLevel} />
                </Reveal>

                <Reveal variant="scale" stagger={GRID_ITEMS}>
                    <Grid container spacing={3.5}>
                        {servicesData.map((service, index) => (
                            <Grid
                                key={service.id}
                                sx={{ display: "flex" }}
                                size={{
                                    xs: 12,
                                    md: index >= WIDE_SERVICES_FROM_INDEX ? 6 : 4,
                                }}
                            >
                                <ServiceCard service={service} />
                            </Grid>
                        ))}
                    </Grid>
                </Reveal>

                <ServicesCta />
            </Container>
        </Box>
    </ThemeRegistry>
);
