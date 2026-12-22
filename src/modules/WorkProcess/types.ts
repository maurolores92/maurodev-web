import type SvgIcon from "@mui/material/SvgIcon";

export type ProcessStep = {
    number: string;
    title: string;
    description: string;
    deliverables: string[];
    icon: typeof SvgIcon;
    color: string;
};
