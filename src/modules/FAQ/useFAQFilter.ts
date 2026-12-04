import { useMemo, useState } from "react";
import { FAQ_DATA, type FAQCategory } from "./data";

export type FAQCategoryFilter = FAQCategory | "all";

export const FAQ_CATEGORIES: { id: FAQCategoryFilter; label: string }[] = [
    { id: "all", label: "Todas" },
    { id: "general", label: "Metodología & General" },
    { id: "development", label: "Desarrollo Web & Apps" },
    { id: "ai", label: "Inteligencia Artificial" },
    { id: "pricing", label: "Presupuestos & Pagos" },
];

/** Lowercase and strip accents so "tecnologias" matches "tecnologías". */
const normalizeText = (text: string) =>
    text.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

export const useFAQFilter = () => {
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedCategory, setSelectedCategory] = useState<FAQCategoryFilter>("all");
    const [expandedId, setExpandedId] = useState<string | false>(FAQ_DATA[0]?.id ?? false);

    const filteredFaqs = useMemo(() => {
        const query = normalizeText(searchQuery.trim());

        return FAQ_DATA.filter((item) => {
            if (selectedCategory !== "all" && item.category !== selectedCategory) return false;
            if (!query) return true;
            return normalizeText(`${item.question} ${item.answer}`).includes(query);
        });
    }, [searchQuery, selectedCategory]);

    const toggleItem = (id: string, isExpanded: boolean) => setExpandedId(isExpanded ? id : false);

    return {
        searchQuery,
        setSearchQuery,
        selectedCategory,
        setSelectedCategory,
        expandedId,
        toggleItem,
        filteredFaqs,
    };
};
