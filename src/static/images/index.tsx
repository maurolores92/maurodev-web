import { type FC, type ImgHTMLAttributes } from "react";
import Preview from "./preview.webp";
import AuthorPhoto from "./mauricio-lores.webp";
import TECHapp from "./TECHapp.webp";
import thewinenation from "./thewinenation.webp";
import Sagcomstore from "./Sagcomstore.webp";
import BlueWaveEnergy from "./BlueWaveEnergy.webp";
import ViaViajes from "./Viaviajes.webp";
import PreferredEnergyPower from "./PreferredEnergyPower.webp";
import Allsafebackflow from "./allsafebackflow.webp";
import SolarComfortUSA from "./SolarComfortUSA.webp";
import HelpScanWeb from "./helpscan-web.webp";
import HelpScanApp from "./helpscan-app.webp";
import NocWallboard from "./noc-wallboard.webp";
import NocCyberSoc from "./noc-cyber-soc.webp";
import KanbanBoard from "./kanban-board.webp";
import KanbanBoardTask from "./kanban-board-tarea.webp";
import RbacAuth from "./rbac-auth.webp";
import RbacAuthAudit from "./rbac-auth-auditoria.webp";
import VpsMonitor from "./vps-monitor.webp";
import PdfSummarizer from "./pdf-summarizer.webp";
import CvAnalyzer from "./cv-analyzer.webp";
import SmartCrm from "./smart-crm.webp";
import SmartCrmPanel from "./smart-crm-panel.webp";
import WhatsappHelpdesk from "./whatsapp-helpdesk.webp";
import WhatsappHelpdeskPanel from "./whatsapp-helpdesk-panel.webp";
import AiPostGenerator from "./ai-post-generator.webp";

type ImageProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "alt"> & {
    src: string;
    alt: string;
    loading?: "lazy" | "eager";
};

/** Plain <img> with lazy loading and async decoding by default (override with `loading="eager"`). */
export const Image: FC<ImageProps> = ({ src, alt, loading = "lazy", ...rest }) => (
    <img src={src} alt={alt} loading={loading} decoding="async" {...rest} />
);

export {
    Preview,
    AuthorPhoto,
    TECHapp,
    thewinenation,
    Sagcomstore,
    BlueWaveEnergy,
    ViaViajes,
    SolarComfortUSA,
    PreferredEnergyPower,
    Allsafebackflow,
    HelpScanWeb,
    HelpScanApp,
    NocWallboard,
    NocCyberSoc,
    KanbanBoard,
    KanbanBoardTask,
    RbacAuth,
    RbacAuthAudit,
    VpsMonitor,
    PdfSummarizer,
    CvAnalyzer,
    SmartCrm,
    SmartCrmPanel,
    WhatsappHelpdesk,
    WhatsappHelpdeskPanel,
    AiPostGenerator,
};
