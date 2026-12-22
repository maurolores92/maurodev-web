import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import DesignServicesRoundedIcon from "@mui/icons-material/DesignServicesRounded";
import CodeRoundedIcon from "@mui/icons-material/CodeRounded";
import RocketLaunchRoundedIcon from "@mui/icons-material/RocketLaunchRounded";
import type { ProcessStep } from "./types";

export const PROCESS_STEPS: ProcessStep[] = [
    {
        number: "01",
        title: "Diagnóstico & Arquitectura",
        description:
            "Analizo tu flujo actual y defino el alcance técnico exacto. Sin sorpresas ni costos ocultos.",
        deliverables: ["Alcance detallado", "Diagrama de flujo", "Selección de stack óptimo"],
        icon: SearchRoundedIcon,
        color: "#3B82F6",
    },
    {
        number: "02",
        title: "Prototipado & MVP Ágil",
        description:
            "Creo una primera versión funcional interactiva en los primeros días para validar la solución con feedback real.",
        deliverables: ["Demo navegable", "Validación de UX", "Alineación de objetivos"],
        icon: DesignServicesRoundedIcon,
        color: "#8B5CF6",
    },
    {
        number: "03",
        title: "Desarrollo & Calidad",
        description:
            "Desarrollo con TypeScript estricto, pruebas automatizadas y estándares de código limpio para máxima durabilidad.",
        deliverables: ["Código testeado", "Seguridad & Roles", "APIs optimizadas"],
        icon: CodeRoundedIcon,
        color: "#10B981",
    },
    {
        number: "04",
        title: "Despliegue & Hand-off",
        description:
            "Lanzamiento a producción con CI/CD, métricas de rendimiento y entrega del 100% de la propiedad del código.",
        deliverables: ["Deploy en Cloud", "Documentación clara", "Soporte y capacitación"],
        icon: RocketLaunchRoundedIcon,
        color: "#F59E0B",
    },
];
