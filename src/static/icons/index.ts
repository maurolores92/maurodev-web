/** Technology logos (SVG) shown in the LogosSlider. */
import adobeCreativeCloud from "./adobe-creative-cloud.svg";
import bootstrap from "./bootstrap.svg";
import css3 from "./css3.svg";
import eslint from "./eslint.svg";
import figma from "./figma.svg";
import git from "./git.svg";
import github from "./github.svg";
import gitlab from "./gitlab.svg";
import googleAnalytics from "./google-analytics.svg";
import html5 from "./html5.svg";
import illustrator from "./illustrator.svg";
import javascript from "./javascript.svg";
import materialUi from "./material-ui.svg";
import mongodb from "./mongodb.svg";
import mysql from "./mysql.svg";
import nextjs from "./nextjs.svg";
import nodejs from "./nodejs.svg";
import npm from "./npm.svg";
import photoshop from "./photoshop.svg";
import postgresql from "./postgresql.svg";
import postman from "./postman.svg";
import react from "./react.svg";
import sass from "./sass.svg";
import terminal from "./terminal.svg";
import typescript from "./typescript.svg";
import wordpress from "./wordpress.svg";

export const TECH_ICONS = {
    adobeCreativeCloud,
    bootstrap,
    css3,
    eslint,
    figma,
    git,
    github,
    gitlab,
    googleAnalytics,
    html5,
    illustrator,
    javascript,
    materialUi,
    mongodb,
    mysql,
    nextjs,
    nodejs,
    npm,
    photoshop,
    postgresql,
    postman,
    react,
    sass,
    terminal,
    typescript,
    wordpress,
} as const;

export type TechIconName = keyof typeof TECH_ICONS;
