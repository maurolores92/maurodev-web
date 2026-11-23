import { type FC, useState } from "react";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardMedia from "@mui/material/CardMedia";
import CardContent from "@mui/material/CardContent";
import CardActions from "@mui/material/CardActions";
import Typography from "@mui/material/Typography";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import IconButton from "@mui/material/IconButton";
import Chip from "@mui/material/Chip";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import LaunchRoundedIcon from "@mui/icons-material/LaunchRounded";
import VisibilityRoundedIcon from "@mui/icons-material/VisibilityRounded";
import TrendingUpRoundedIcon from "@mui/icons-material/TrendingUpRounded";
import { Button } from "@components/Button";
import { FadeIn } from "@utils/animations/FadeIn";
import { ThemeRegistry } from "@components/ThemeRegistry";

type ImageModalProps = {
    title: string;
    image: {
        src: string;
        width?: number | string;
        height?: number | string;
        alt: string;
    };
    content: string;
    links: {
        title: string;
        link: string;
    }[];
    extraInfo: {
        title: string;
        description: string;
    }[];
};

export const ImageModal: FC<ImageModalProps> = ({
    title,
    content,
    extraInfo,
    image,
    links,
}) => {
    const [open, setOpen] = useState(false);

    if (!image) {
        return null;
    }

    const techInfo = extraInfo.find((info) => /tecnolog/i.test(info.title));
    const impactInfo = extraInfo.find((info) => /impacto|m[eé]tricas|resultado/i.test(info.title));
    const techList = techInfo
        ? techInfo.description.split(/,\s*/).filter(Boolean)
        : [];

    return (
        <ThemeRegistry>
            <FadeIn>
                {/* Project Card */}
                <Card
                    sx={{
                        height: "100%",
                        display: "flex",
                        flexDirection: "column",
                        borderRadius: "14px",
                        overflow: "hidden",
                        border: (theme: any) =>
                            theme.palette.mode === "dark"
                                ? "1px solid rgba(255, 255, 255, 0.08)"
                                : "1px solid rgba(0, 0, 0, 0.06)",
                        backgroundColor: (theme: any) =>
                            theme.palette.mode === "dark"
                                ? "rgba(17, 24, 39, 0.75)"
                                : "#FFFFFF",
                        transition: "all 0.3s ease",
                        "&:hover": {
                            transform: "translateY(-6px)",
                            boxShadow: (theme: any) =>
                                theme.palette.mode === "dark"
                                    ? "0 20px 40px rgba(0, 0, 0, 0.5)"
                                    : "0 20px 40px rgba(31, 78, 121, 0.12)",
                            borderColor: "primary.main",
                        },
                    }}
                >
                    <Box
                        sx={{
                            position: "relative",
                            overflow: "hidden",
                            cursor: "pointer",
                            height: 220,
                            "&:hover img": {
                                transform: "scale(1.05)",
                            },
                        }}
                        onClick={() => setOpen(true)}
                    >
                        <CardMedia
                            component="img"
                            image={image.src}
                            alt={image.alt}
                            loading="lazy"
                            sx={{
                                height: "100%",
                                width: "100%",
                                objectFit: "cover",
                                transition: "transform 0.4s ease",
                            }}
                        />
                        <Box
                            sx={{
                                position: "absolute",
                                inset: 0,
                                background:
                                    "linear-gradient(180deg, transparent 40%, rgba(10, 15, 29, 0.7) 100%)",
                                display: "flex",
                                alignItems: "flex-end",
                                p: 2,
                            }}
                        >
                            <Chip
                                icon={<VisibilityRoundedIcon sx={{ fontSize: "0.9rem !important", color: "#fff" }} />}
                                label="Ver Detalles"
                                size="small"
                                sx={{
                                    bgcolor: "rgba(31, 78, 121, 0.85)",
                                    color: "#fff",
                                    backdropFilter: "blur(8px)",
                                    fontWeight: 600,
                                    fontSize: "0.75rem",
                                }}
                            />
                        </Box>
                    </Box>

                    <CardContent sx={{ flexGrow: 1, p: 2.5 }}>
                        {impactInfo && (
                            <Chip
                                icon={<TrendingUpRoundedIcon sx={{ fontSize: "0.85rem !important", color: "#10B981" }} />}
                                label={impactInfo.description}
                                size="small"
                                sx={{
                                    mb: 1.2,
                                    bgcolor: "rgba(16, 185, 129, 0.12)",
                                    color: "#10B981",
                                    border: "1px solid rgba(16, 185, 129, 0.25)",
                                    fontWeight: 700,
                                    fontSize: "0.72rem",
                                }}
                            />
                        )}
                        <Typography
                            variant="h6"
                            sx={{
                                fontWeight: 700,
                                mb: 1,
                                fontSize: "1.1rem",
                                color: "text.primary",
                            }}
                        >
                            {title}
                        </Typography>

                        {/* Tech Chips */}
                        {techList.length > 0 && (
                            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.8, mb: 1.5 }}>
                                {techList.slice(0, 4).map((tech, i) => (
                                    <Chip
                                        key={i}
                                        label={tech}
                                        size="small"
                                        sx={{
                                            height: 22,
                                            fontSize: "0.7rem",
                                            fontWeight: 500,
                                            bgcolor: (theme: any) =>
                                                theme.palette.mode === "dark"
                                                    ? "rgba(255, 255, 255, 0.05)"
                                                    : "rgba(0, 0, 0, 0.04)",
                                        }}
                                    />
                                ))}
                                {techList.length > 4 && (
                                    <Chip
                                        label={`+${techList.length - 4}`}
                                        size="small"
                                        sx={{ height: 22, fontSize: "0.7rem" }}
                                    />
                                )}
                            </Box>
                        )}
                    </CardContent>

                    <CardActions sx={{ px: 2.5, pb: 2.5, pt: 0 }}>
                        <Button
                            variant="outlined"
                            size="small"
                            fullWidth
                            onClick={() => setOpen(true)}
                        >
                            Explorar Proyecto
                        </Button>
                    </CardActions>
                </Card>

                {/* Accessible Material-UI Modal Dialog */}
                <Dialog
                    open={open}
                    onClose={() => setOpen(false)}
                    maxWidth="md"
                    fullWidth
                    PaperProps={{
                        sx: {
                            borderRadius: "16px",
                            bgcolor: (theme: any) =>
                                theme.palette.mode === "dark"
                                    ? "rgba(17, 24, 39, 0.98)"
                                    : "rgba(255, 255, 255, 0.98)",
                            backdropFilter: "blur(20px)",
                            border: (theme: any) =>
                                theme.palette.mode === "dark"
                                    ? "1px solid rgba(255, 255, 255, 0.1)"
                                    : "1px solid rgba(0, 0, 0, 0.08)",
                            p: { xs: 1, sm: 2 },
                        },
                    }}
                >
                    <DialogTitle
                        sx={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                            pb: 1,
                        }}
                    >
                        <Typography variant="h5" sx={{ fontWeight: 800 }}>
                            {title}
                        </Typography>
                        <IconButton
                            onClick={() => setOpen(false)}
                            aria-label="Cerrar modal"
                            sx={{ color: "text.primary" }}
                        >
                            <CloseRoundedIcon />
                        </IconButton>
                    </DialogTitle>

                    <DialogContent dividers sx={{ borderColor: "divider" }}>
                        <Box
                            component="img"
                            src={image.src}
                            alt={image.alt}
                            sx={{
                                width: "100%",
                                maxHeight: "420px",
                                objectFit: "cover",
                                borderRadius: "12px",
                                mb: 3,
                            }}
                        />

                        <Box sx={{ mb: 3 }}>
                            <div
                                dangerouslySetInnerHTML={{ __html: content }}
                                style={{ lineHeight: 1.7, fontSize: "0.95rem" }}
                            />
                        </Box>

                        {/* Extra info sections */}
                        {extraInfo.map((info, idx) => (
                            <Box key={idx} sx={{ mb: 2 }}>
                                <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 0.8 }}>
                                    {info.title}
                                </Typography>
                                {/tecnolog/i.test(info.title) ? (
                                    <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
                                        {info.description
                                            .split(/,\s*/)
                                            .filter(Boolean)
                                            .map((t, i) => (
                                                <Chip
                                                    key={i}
                                                    label={t}
                                                    size="small"
                                                    color="primary"
                                                    variant="outlined"
                                                    sx={{ fontWeight: 600 }}
                                                />
                                            ))}
                                    </Box>
                                ) : (
                                    <Typography variant="body2" sx={{ color: "text.secondary" }}>
                                        {info.description}
                                    </Typography>
                                )}
                            </Box>
                        ))}
                    </DialogContent>

                    <DialogActions sx={{ px: 3, py: 2, gap: 1.5, flexWrap: "wrap" }}>
                        {links.map((link, i) => (
                            <Button
                                key={i}
                                link={link.link}
                                target="_blank"
                                variant="contained"
                                size="small"
                                endIcon={<LaunchRoundedIcon sx={{ fontSize: "1rem !important" }} />}
                            >
                                {link.title}
                            </Button>
                        ))}
                        <Button
                            variant="outlined"
                            size="small"
                            onClick={() => setOpen(false)}
                        >
                            Cerrar
                        </Button>
                    </DialogActions>
                </Dialog>
            </FadeIn>
        </ThemeRegistry>
    );
};
