import type { SvgIconComponent } from "@mui/icons-material";
import HomeRoundedIcon from "@mui/icons-material/HomeRounded";
import CodeRoundedIcon from "@mui/icons-material/CodeRounded";
import LayersRoundedIcon from "@mui/icons-material/LayersRounded";
import EmailRoundedIcon from "@mui/icons-material/EmailRounded";
import HelpOutlineRoundedIcon from "@mui/icons-material/HelpOutlineRounded";

export type NavLink = {
    title: string;
    path: string;
    icon: SvgIconComponent;
};

export const NAV_LINKS: NavLink[] = [
    { title: "Inicio", path: "/", icon: HomeRoundedIcon },
    { title: "Soluciones & Stack", path: "/about", icon: LayersRoundedIcon },
    { title: "Proyectos", path: "/projects", icon: CodeRoundedIcon },
    { title: "FAQ", path: "/faq", icon: HelpOutlineRoundedIcon },
    { title: "Contacto", path: "/contact", icon: EmailRoundedIcon },
];

/** A link is active on its own page and, except for home, on its sub-pages. */
export const isActivePath = (linkPath: string, currentPath = "/") => {
    const normalized = currentPath.replace(/\/+$/, "") || "/";
    if (linkPath === "/") return normalized === "/";
    return normalized === linkPath || normalized.startsWith(`${linkPath}/`);
};
