import type { FC } from "react";
import Box from "@mui/material/Box";
import Chip from "@mui/material/Chip";
import TextField from "@mui/material/TextField";
import InputAdornment from "@mui/material/InputAdornment";
import { alpha, type Theme } from "@mui/material/styles";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import { FAQ_CATEGORIES, type FAQCategoryFilter } from "./useFAQFilter";

type FAQSearchBarProps = {
    searchQuery: string;
    onSearchChange: (query: string) => void;
    selectedCategory: FAQCategoryFilter;
    onCategoryChange: (category: FAQCategoryFilter) => void;
};

export const FAQSearchBar: FC<FAQSearchBarProps> = ({
    searchQuery,
    onSearchChange,
    selectedCategory,
    onCategoryChange,
}) => (
    <Box sx={{ mb: 4 }}>
        <TextField
            fullWidth
            type="search"
            label="Buscar en las preguntas frecuentes"
            placeholder="Ej. propiedad, pagos, tiempos, ERP..."
            value={searchQuery}
            onChange={(event) => onSearchChange(event.target.value)}
            sx={{ mb: 3 }}
            slotProps={{
                input: {
                    startAdornment: (
                        <InputAdornment position="start">
                            <SearchRoundedIcon sx={{ color: "text.secondary" }} />
                        </InputAdornment>
                    ),
                    sx: {
                        borderRadius: 3,
                        backgroundColor: (theme: Theme) =>
                            theme.palette.mode === "dark"
                                ? alpha(theme.palette.background.paper, 0.7)
                                : theme.palette.background.paper,
                    },
                },
            }}
        />

        <Box
            role="group"
            aria-label="Filtrar por categoría"
            sx={{ display: "flex", flexWrap: "wrap", gap: 1, justifyContent: "center" }}
        >
            {FAQ_CATEGORIES.map((category) => {
                const isActive = selectedCategory === category.id;

                return (
                    <Chip
                        key={category.id}
                        label={category.label}
                        clickable
                        aria-pressed={isActive}
                        onClick={() => onCategoryChange(category.id)}
                        color={isActive ? "primary" : "default"}
                        variant={isActive ? "filled" : "outlined"}
                        sx={{ fontWeight: 600, py: 1.8 }}
                    />
                );
            })}
        </Box>
    </Box>
);
