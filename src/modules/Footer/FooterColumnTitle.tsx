import type { FC, ReactNode } from "react";
import Typography from "@mui/material/Typography";

export const FooterColumnTitle: FC<{ children: ReactNode }> = ({ children }) => (
    <Typography
        component="p"
        variant="subtitle1"
        sx={{ fontWeight: 700, mb: 2, color: "text.primary", letterSpacing: "0.02em" }}
    >
        {children}
    </Typography>
);
