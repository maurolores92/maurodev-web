import AutoAwesomeRoundedIcon from "@mui/icons-material/AutoAwesomeRounded";
import CloudQueueRoundedIcon from "@mui/icons-material/CloudQueueRounded";
import SpeedRoundedIcon from "@mui/icons-material/SpeedRounded";
import SecurityRoundedIcon from "@mui/icons-material/SecurityRounded";
import type { CodeLine } from "./types";

export const HERO_BADGE = { label: "Software, IA & Automatizaciones", Icon: AutoAwesomeRoundedIcon };

export const HERO_TITLE = {
    lead: "Desarrollo Full Stack &",
    highlight: "Soluciones con IA & Automatización",
};

export const HERO_CAPABILITIES = [
    { label: "Ultra Rendimiento", Icon: SpeedRoundedIcon },
    { label: "Arquitectura Cloud", Icon: CloudQueueRoundedIcon },
    { label: "Código Limpio & Tipado", Icon: SecurityRoundedIcon },
];

export const CODE_FILE_NAME = "solutions.architecture.ts";

export const CODE_BUILD_RESULT = "✓ Build exitoso · 0 errores · deploy listo";

export const CODE_LINES: CodeLine[] = [
    {
        tokens: [
            { text: "const ", tone: "keyword" },
            { text: "softwareEngineering", tone: "name" },
            { text: " = {", tone: "punct" },
        ],
    },
    {
        indent: true,
        tokens: [
            { text: "services: ", tone: "key" },
            { text: '["Web Apps & SaaS", "Automatizaciones", "WhatsApp IA"]', tone: "string" },
            { text: ",", tone: "punct" },
        ],
    },
    {
        indent: true,
        tokens: [
            { text: "aiIntegration: ", tone: "key" },
            { text: '["LLM Agents", "RAG Systems", "Cognitive Workflows"]', tone: "array" },
            { text: ",", tone: "punct" },
        ],
    },
    {
        indent: true,
        tokens: [
            { text: "architecture: ", tone: "key" },
            { text: '"Modular Clean Code & Scalable APIs"', tone: "ok" },
            { text: ",", tone: "punct" },
        ],
    },
    {
        indent: true,
        tokens: [
            { text: "performance: ", tone: "key" },
            { text: '"100% Core Web Vitals & Cloud Ready"', tone: "ok" },
        ],
    },
    { tokens: [{ text: "};", tone: "punct" }] },
];
