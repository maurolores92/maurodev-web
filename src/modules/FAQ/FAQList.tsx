import type { FC } from "react";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Chip from "@mui/material/Chip";
import { alpha, type Theme } from "@mui/material/styles";
import HelpOutlineRoundedIcon from "@mui/icons-material/HelpOutlineRounded";
import { ThemeRegistry } from "@components/ThemeRegistry";
import { FAQAccordionItem } from "./FAQAccordionItem";
import { FAQSearchBar } from "./FAQSearchBar";
import { FAQCta } from "./FAQCta";
import { useFAQFilter } from "./useFAQFilter";

export const FAQList: FC = () => {
    const {
        searchQuery,
        setSearchQuery,
        selectedCategory,
        setSelectedCategory,
        expandedId,
        toggleItem,
        filteredFaqs,
    } = useFAQFilter();

    return (
        <ThemeRegistry>
            <Box component="section" aria-labelledby="faq-title" sx={{ py: { xs: 8, md: 12 }, minHeight: "80vh" }}>
                <Container maxWidth="md">
                    <Box sx={{ textAlign: "center", mb: 6 }}>
                        <Chip
                            icon={<HelpOutlineRoundedIcon sx={{ fontSize: "1rem !important", color: "inherit !important" }} />}
                            label="Centro de Respuestas"
                            size="small"
                            sx={{
                                fontWeight: 700,
                                fontSize: "0.8rem",
                                mb: 1.5,
                                color: "secondary.main",
                                bgcolor: (theme: Theme) => alpha(theme.palette.secondary.main, 0.12),
                                border: (theme: Theme) => `1px solid ${alpha(theme.palette.secondary.main, 0.3)}`,
                            }}
                        />
                        <Typography
                            id="faq-title"
                            variant="h1"
                            sx={{ fontWeight: 800, fontSize: { xs: "2.1rem", sm: "2.8rem", md: "3.2rem" }, letterSpacing: "-0.8px", mb: 2 }}
                        >
                            Preguntas Frecuentes
                        </Typography>
                        <Typography variant="body1" sx={{ color: "text.secondary", maxWidth: 640, mx: "auto", fontSize: "1.05rem" }}>
                            Todo lo que necesitas saber sobre mi forma de trabajo, tiempos de entrega,
                            propiedad del código y cotizaciones.
                        </Typography>
                    </Box>

                    <FAQSearchBar
                        searchQuery={searchQuery}
                        onSearchChange={setSearchQuery}
                        selectedCategory={selectedCategory}
                        onCategoryChange={setSelectedCategory}
                    />

                    <Box aria-live="polite" sx={{ display: "grid", gap: 2, mb: 6 }}>
                        {filteredFaqs.length === 0 ? (
                            <Typography variant="body1" sx={{ color: "text.secondary", textAlign: "center", py: 6 }}>
                                No encontré respuestas que coincidan con tu búsqueda. Escríbeme y te
                                respondo directamente.
                            </Typography>
                        ) : (
                            filteredFaqs.map((item) => (
                                <FAQAccordionItem
                                    key={item.id}
                                    item={item}
                                    isOpen={expandedId === item.id}
                                    onToggle={toggleItem}
                                />
                            ))
                        )}
                    </Box>

                    <FAQCta />
                </Container>
            </Box>
        </ThemeRegistry>
    );
};
