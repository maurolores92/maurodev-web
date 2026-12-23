import type { FC } from "react";
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import Typography from "@mui/material/Typography";
import { alpha, type Theme } from "@mui/material/styles";
import ExpandMoreRoundedIcon from "@mui/icons-material/ExpandMoreRounded";
import type { FAQItem } from "./data";

type FAQAccordionItemProps = {
    item: FAQItem;
    isOpen: boolean;
    onToggle: (id: string, isExpanded: boolean) => void;
};

export const FAQAccordionItem: FC<FAQAccordionItemProps> = ({ item, isOpen, onToggle }) => (
    <Accordion
        expanded={isOpen}
        onChange={(_event, isExpanded) => onToggle(item.id, isExpanded)}
        disableGutters
        slotProps={{ heading: { component: "h2" } }}
        sx={{
            borderRadius: "14px !important",
            overflow: "hidden",
            border: (theme: Theme) =>
                `1px solid ${isOpen ? theme.palette.secondary.main : theme.palette.divider}`,
            backgroundColor: (theme: Theme) =>
                theme.palette.mode === "dark" ? alpha(theme.palette.background.paper, 0.75) : theme.palette.background.paper,
            boxShadow: (theme: Theme) =>
                isOpen
                    ? `0 8px 24px ${alpha(theme.palette.secondary.main, 0.12)}`
                    : `0 2px 8px ${alpha("#000", 0.04)}`,
            "&:before": { display: "none" },
            transition: "border-color 0.2s ease, box-shadow 0.2s ease",
        }}
    >
        <AccordionSummary
            id={`${item.id}-header`}
            aria-controls={`${item.id}-content`}
            expandIcon={<ExpandMoreRoundedIcon sx={{ color: isOpen ? "primary.main" : "text.secondary" }} />}
            sx={{ px: 3, py: 1.5 }}
        >
            <Typography component="span" variant="subtitle1" sx={{ fontWeight: 700, fontSize: "1.02rem" }}>
                {item.question}
            </Typography>
        </AccordionSummary>
        <AccordionDetails id={`${item.id}-content`} sx={{ px: 3, pb: 3, pt: 0 }}>
            <Typography variant="body1" sx={{ color: "text.secondary", lineHeight: 1.7, fontSize: "0.95rem" }}>
                {item.answer}
            </Typography>
        </AccordionDetails>
    </Accordion>
);
