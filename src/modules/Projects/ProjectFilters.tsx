import type { FC } from "react";
import Box from "@mui/material/Box";
import Chip from "@mui/material/Chip";
import type { ProjectFilterOption } from "./useProjectFilter";

type ProjectFiltersProps = {
    options: ProjectFilterOption[];
    activeFilter: string;
    onChange: (filter: string) => void;
};

export const ProjectFilters: FC<ProjectFiltersProps> = ({ options, activeFilter, onChange }) => (
    <Box
        role="group"
        aria-label="Filtrar proyectos por categoría"
        sx={{ display: "flex", flexWrap: "wrap", gap: 1, mb: 4 }}
    >
        {options.map((option) => {
            const isActive = option.value === activeFilter;

            return (
                <Chip
                    key={option.value}
                    label={`${option.label} (${option.count})`}
                    clickable
                    aria-pressed={isActive}
                    color={isActive ? "primary" : "default"}
                    variant={isActive ? "filled" : "outlined"}
                    onClick={() => onChange(option.value)}
                    sx={{ fontWeight: 600 }}
                />
            );
        })}
    </Box>
);
