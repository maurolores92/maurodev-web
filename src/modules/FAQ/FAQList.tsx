import { useState, useMemo, type FC } from "react";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import TextField from "@mui/material/TextField";
import InputAdornment from "@mui/material/InputAdornment";
import Chip from "@mui/material/Chip";
import Stack from "@mui/material/Stack";
import Button from "@mui/material/Button";
import ExpandMoreRoundedIcon from "@mui/icons-material/ExpandMoreRounded";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import HelpOutlineRoundedIcon from "@mui/icons-material/HelpOutlineRounded";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import { ThemeRegistry } from "@components/ThemeRegistry";
import { FAQ_DATA } from "./data";
import { WHATSAPP_NUMBER } from "@modules/ChatBot/chatbotData";

const categories = [
    { id: "all", label: "Todas" },
    { id: "general", label: "Metodología & General" },
    { id: "desarrollo", label: "Desarrollo Web & Apps" },
    { id: "ia", label: "Inteligencia Artificial" },
    { id: "costos", label: "Presupuestos & Pagos" },
];

export const FAQList: FC = () => {
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("all");
    const [expanded, setExpanded] = useState<string | false>("faq-1");

    const filteredFaqs = useMemo(() => {
        return FAQ_DATA.filter((item) => {
            const matchesCategory =
                selectedCategory === "all" || item.category === selectedCategory;
            const matchesQuery =
                item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
                item.answer.toLowerCase().includes(searchQuery.toLowerCase());
            return matchesCategory && matchesQuery;
        });
    }, [searchQuery, selectedCategory]);

    const handleAccordionChange =
        (panelId: string) => (_event: React.SyntheticEvent, isExpanded: boolean) => {
            setExpanded(isExpanded ? panelId : false);
        };

    return (
        <ThemeRegistry>
            <Box component="section" sx={{ py: { xs: 8, md: 12 }, minHeight: "80vh" }}>
                <Container maxWidth="md">
                    {/* Header */}
                    <Box sx={{ textAlign: "center", mb: 6 }}>
                        <Chip
                            icon={<HelpOutlineRoundedIcon sx={{ fontSize: "1rem !important" }} />}
                            label="Centro de Respuestas"
                            size="small"
                            sx={{
                                fontWeight: 700,
                                fontSize: "0.8rem",
                                mb: 1.5,
                                color: "#3B82F6",
                                bgcolor: "rgba(59, 130, 246, 0.12)",
                                border: "1px solid rgba(59, 130, 246, 0.3)",
                            }}
                        />
                        <Typography
                            variant="h1"
                            sx={{
                                fontWeight: 800,
                                fontSize: { xs: "2.1rem", sm: "2.8rem", md: "3.2rem" },
                                letterSpacing: "-0.8px",
                                mb: 2,
                            }}
                        >
                            Preguntas Frecuentes
                        </Typography>
                        <Typography
                            variant="body1"
                            sx={{ color: "text.secondary", maxWidth: 640, mx: "auto", fontSize: "1.05rem" }}
                        >
                            Todo lo que necesitas saber sobre nuestra forma de trabajo, tiempos de entrega,
                            propiedad del código y cotizaciones.
                        </Typography>
                    </Box>

                    {/* Search Bar */}
                    <Box sx={{ mb: 4 }}>
                        <TextField
                            fullWidth
                            placeholder="Buscar preguntas (ej. propiedad, pagos, tiempos, ERP)..."
                            value={searchQuery}
                            onChange={(e: any) => setSearchQuery(e.target.value)}
                            InputProps={{
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <SearchRoundedIcon sx={{ color: "text.secondary" }} />
                                    </InputAdornment>
                                ),
                                sx: {
                                    borderRadius: 3,
                                    backgroundColor: (theme: any) =>
                                        theme.palette.mode === "dark"
                                            ? "rgba(17, 24, 39, 0.7)"
                                            : "#FFFFFF",
                                },
                            } as any}
                        />
                    </Box>

                    {/* Category Filter Chips */}
                    <Stack direction="row" spacing={1} flexWrap="wrap" gap={1} sx={{ mb: 4 }} justifyContent="center">
                        {categories.map((cat) => (
                            <Chip
                                key={cat.id}
                                label={cat.label}
                                onClick={() => setSelectedCategory(cat.id)}
                                color={selectedCategory === cat.id ? "primary" : "default"}
                                variant={selectedCategory === cat.id ? "filled" : "outlined"}
                                sx={{ fontWeight: 600, py: 1.8 }}
                            />
                        ))}
                    </Stack>

                    {/* FAQ Accordions */}
                    <Stack spacing={2} sx={{ mb: 6 }}>
                        {filteredFaqs.length === 0 ? (
                            <Box sx={{ textAlign: "center", py: 6 }}>
                                <Typography variant="body1" sx={{ color: "text.secondary" }}>
                                    No encontramos respuestas que coincidan con tu búsqueda.
                                </Typography>
                            </Box>
                        ) : (
                            filteredFaqs.map((faq) => {
                                const isOpen = expanded === faq.id;
                                return (
                                    <Accordion
                                        key={faq.id}
                                        expanded={isOpen}
                                        onChange={handleAccordionChange(faq.id)}
                                        sx={{
                                            borderRadius: "14px !important",
                                            overflow: "hidden",
                                            border: (theme: any) =>
                                                isOpen
                                                    ? "1px solid #3B82F6"
                                                    : theme.palette.mode === "dark"
                                                    ? "1px solid rgba(255, 255, 255, 0.08)"
                                                    : "1px solid rgba(0, 0, 0, 0.08)",
                                            backgroundColor: (theme: any) =>
                                                theme.palette.mode === "dark"
                                                    ? "rgba(17, 24, 39, 0.75)"
                                                    : "#FFFFFF",
                                            boxShadow: isOpen
                                                ? "0 8px 24px rgba(59, 130, 246, 0.12)"
                                                : "0 2px 8px rgba(0, 0, 0, 0.04)",
                                            "&:before": { display: "none" },
                                            transition: "all 0.2s ease",
                                        }}
                                    >
                                        <AccordionSummary
                                            expandIcon={<ExpandMoreRoundedIcon sx={{ color: isOpen ? "primary.main" : "text.secondary" }} />}
                                            sx={{ px: 3, py: 1.5 }}
                                        >
                                            <Typography variant="subtitle1" sx={{ fontWeight: 700, fontSize: "1.02rem" }}>
                                                {faq.question}
                                            </Typography>
                                        </AccordionSummary>
                                        <AccordionDetails sx={{ px: 3, pb: 3, pt: 0 }}>
                                            <Typography variant="body1" sx={{ color: "text.secondary", lineHeight: 1.7, fontSize: "0.95rem" }}>
                                                {faq.answer}
                                            </Typography>
                                        </AccordionDetails>
                                    </Accordion>
                                );
                            })
                        )}
                    </Stack>

                    {/* Bottom CTA Card */}
                    <Box
                        sx={{
                            p: 4,
                            borderRadius: 4,
                            textAlign: "center",
                            background: (theme: any) =>
                                theme.palette.mode === "dark"
                                    ? "linear-gradient(135deg, rgba(30, 41, 59, 0.7) 0%, rgba(15, 23, 42, 0.9) 100%)"
                                    : "linear-gradient(135deg, #F1F5F9 0%, #E2E8F0 100%)",
                            border: (theme: any) =>
                                theme.palette.mode === "dark"
                                    ? "1px solid rgba(255, 255, 255, 0.1)"
                                    : "1px solid rgba(0, 0, 0, 0.08)",
                        }}
                    >
                        <Typography variant="h5" sx={{ fontWeight: 800, mb: 1 }}>
                            ¿Tienes una consulta específica para tu empresa?
                        </Typography>
                        <Typography variant="body2" sx={{ color: "text.secondary", maxWidth: 500, mx: "auto", mb: 3 }}>
                            Conversemos directamente. Respondemos en el día para analizar la viabilidad de tu idea.
                        </Typography>
                        <Button
                            component="a"
                            href={`https://wa.me/${WHATSAPP_NUMBER}?text=Hola%20MauroDev!%20Tengo%20una%20consulta%20adicional%20sobre%20un%20proyecto.`}
                            target="_blank"
                            rel="noopener noreferrer"
                            variant="contained"
                            color="primary"
                            startIcon={<WhatsAppIcon />}
                            sx={{
                                px: 4,
                                py: 1.3,
                                borderRadius: 2.5,
                                fontWeight: 700,
                                background: "linear-gradient(135deg, #10B981 0%, #059669 100%)",
                            }}
                        >
                            Preguntar por WhatsApp
                        </Button>
                    </Box>
                </Container>
            </Box>
        </ThemeRegistry>
    );
};

export default FAQList;
