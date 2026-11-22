import { type FC, type ReactNode, type MouseEvent } from "react";
import MuiButton from "@mui/material/Button";
import Box from "@mui/material/Box";
import { ThemeRegistry } from "@components/ThemeRegistry";

export type ButtonProps = {
    children: ReactNode;
    link?: string;
    target?: "_blank" | "_self" | "_parent";
    align?: "left" | "center" | "right";
    variant?: "contained" | "outlined" | "text";
    color?: "primary" | "secondary" | "inherit";
    size?: "small" | "medium" | "large";
    asButton?: boolean;
    type?: "button" | "submit" | "reset";
    startIcon?: ReactNode;
    endIcon?: ReactNode;
    fullWidth?: boolean;
    disabled?: boolean;
    onClick?: (event: MouseEvent<HTMLElement>) => void;
    sx?: object;
};

/**
 * Modern Material-UI Button Component
 * Supports both internal/external links and standard button actions
 */
export const Button: FC<ButtonProps> = ({
    children,
    link,
    target,
    align,
    variant = "contained",
    color = "primary",
    size = "medium",
    type = "button",
    startIcon,
    endIcon,
    fullWidth,
    disabled,
    onClick,
    sx,
}) => {
    const isLink = Boolean(link);

    const buttonElement = (
        <MuiButton
            component={isLink ? "a" : "button"}
            href={link}
            target={target}
            rel={target === "_blank" ? "noopener noreferrer" : undefined}
            variant={variant}
            color={color}
            size={size}
            type={isLink ? undefined : type}
            startIcon={startIcon}
            endIcon={endIcon}
            fullWidth={fullWidth}
            disabled={disabled}
            onClick={onClick}
            sx={{
                px: size === "large" ? 4 : 3,
                py: size === "large" ? 1.4 : 0.9,
                fontSize: size === "large" ? "1rem" : "0.925rem",
                borderRadius: "8px",
                letterSpacing: "0.02em",
                ...sx,
            }}
        >
            {children}
        </MuiButton>
    );

    if (align) {
        return (
            <ThemeRegistry>
                <Box
                    sx={{
                        display: "flex",
                        justifyContent:
                            align === "center"
                                ? "center"
                                : align === "right"
                                ? "flex-end"
                                : "flex-start",
                        width: "100%",
                        mt: 2,
                    }}
                >
                    {buttonElement}
                </Box>
            </ThemeRegistry>
        );
    }

    return <ThemeRegistry>{buttonElement}</ThemeRegistry>;
};
