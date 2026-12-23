import type { FC } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { alpha, type Theme } from "@mui/material/styles";
import { Button } from "@components/Button";

export const ProjectsCta: FC = () => (
    <Box
        sx={{
            mt: 6,
            py: 4,
            px: 2,
            textAlign: "center",
            bgcolor: (theme: Theme) => alpha(theme.palette.primary.main, 0.04),
            borderBlock: (theme: Theme) => `1px solid ${theme.palette.divider}`,
        }}
    >
        <Typography
            component="p"
            variant="h6"
            sx={{ fontWeight: 700, mb: 1, fontSize: { xs: "1.1rem", sm: "1.3rem" } }}
        >
            ¿Tienes en mente un proyecto o necesitas escalar tu arquitectura?
        </Typography>
        <Typography variant="body2" sx={{ color: "text.secondary", mb: 2.5, maxWidth: 500, mx: "auto" }}>
            Trabajemos juntos para llevar tu plataforma digital al siguiente nivel con tecnologías
            modernas y código mantenible.
        </Typography>
        <Button link="/contact/" variant="contained" size="large">
            Cotizar o Iniciar Proyecto
        </Button>
    </Box>
);
