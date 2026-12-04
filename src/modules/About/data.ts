import type { SvgIconComponent } from "@mui/icons-material";
import CodeRoundedIcon from "@mui/icons-material/CodeRounded";
import SpeedRoundedIcon from "@mui/icons-material/SpeedRounded";
import SecurityRoundedIcon from "@mui/icons-material/SecurityRounded";
import VerifiedRoundedIcon from "@mui/icons-material/VerifiedRounded";

export type EngineeringPillar = {
    icon: SvgIconComponent;
    title: string;
    description: string;
    color: string;
};

export const ENGINEERING_PILLARS: EngineeringPillar[] = [
    {
        icon: CodeRoundedIcon,
        title: "Clean Architecture & Modularidad",
        description:
            "Desacoplamiento estricto, inyección de dependencias y patrones de diseño (Domain-Driven Design) para garantizar que el código sea testeable y fácil de escalar.",
        color: "#3B82F6",
    },
    {
        icon: SpeedRoundedIcon,
        title: "Rendimiento Extremo & Core Web Vitals",
        description:
            "Tiempos de carga mínimos (< 1s), optimización de bundles, consultas SQL indexadas y uso estratégico de SSR y SSG para la mejor experiencia de usuario.",
        color: "#10B981",
    },
    {
        icon: SecurityRoundedIcon,
        title: "Seguridad Robusta & Resiliencia Cloud",
        description:
            "Validación estricta de datos con Zod, control de acceso basado en roles (RBAC), sanitización exhaustiva de inputs y contenedores Docker para producción.",
        color: "#F59E0B",
    },
    {
        icon: VerifiedRoundedIcon,
        title: "Testing, Calidad & Entrega Continua (CI/CD)",
        description:
            "Pruebas unitarias e integración, tipado estricto con TypeScript en toda la aplicación y pipelines automatizados para despliegues sin tiempo de inactividad.",
        color: "#8B5CF6",
    },
];

/** What a client gets by working directly with the developer (no agency layer). */
export const AUTHOR_COMMITMENTS = [
    "Hablas directamente con quien diseña y programa tu solución",
    "Código y cuentas 100% a tu nombre, sin dependencias cautivas",
    "Trabajo remoto con clientes de Argentina y Estados Unidos",
];
