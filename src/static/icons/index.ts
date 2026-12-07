/** Technology logos (SVG) shown in the LogosSlider. */
import adobeCreativeCloud from "./adobe-creative-cloud.svg";
import astro from "./astro.svg";
import bootstrap from "./bootstrap.svg";
import claude from "./claude.svg";
import coolify from "./coolify.svg";
import css3 from "./css3.svg";
import docker from "./docker.svg";
import elementor from "./elementor.svg";
import eslint from "./eslint.svg";
import figma from "./figma.svg";
import gemini from "./gemini.svg";
import git from "./git.svg";
import github from "./github.svg";
import gitlab from "./gitlab.svg";
import googleAnalytics from "./google-analytics.svg";
import gsap from "./gsap.svg";
import html5 from "./html5.svg";
import illustrator from "./illustrator.svg";
import javascript from "./javascript.svg";
import materialUi from "./material-ui.svg";
import mercadoPago from "./mercado-pago.svg";
import mongodb from "./mongodb.svg";
import mysql from "./mysql.svg";
import n8n from "./n8n.svg";
import nestjs from "./nestjs.svg";
import nextjs from "./nextjs.svg";
import nodejs from "./nodejs.svg";
import openai from "./openai.svg";
import photoshop from "./photoshop.svg";
import php from "./php.svg";
import pnpm from "./pnpm.svg";
import postgresql from "./postgresql.svg";
import postman from "./postman.svg";
import prisma from "./prisma.svg";
import react from "./react.svg";
import redis from "./redis.svg";
import sass from "./sass.svg";
import stripe from "./stripe.svg";
import supabase from "./supabase.svg";
import terminal from "./terminal.svg";
import typescript from "./typescript.svg";
import vercel from "./vercel.svg";
import vite from "./vite.svg";
import whatsapp from "./whatsapp.svg";
import woocommerce from "./woocommerce.svg";
import wordpress from "./wordpress.svg";
import zod from "./zod.svg";

export const TECH_ICONS = {
    adobeCreativeCloud,
    astro,
    bootstrap,
    claude,
    coolify,
    css3,
    docker,
    elementor,
    eslint,
    figma,
    gemini,
    git,
    github,
    gitlab,
    googleAnalytics,
    gsap,
    html5,
    illustrator,
    javascript,
    materialUi,
    mercadoPago,
    mongodb,
    mysql,
    n8n,
    nestjs,
    nextjs,
    nodejs,
    openai,
    photoshop,
    php,
    pnpm,
    postgresql,
    postman,
    prisma,
    react,
    redis,
    sass,
    stripe,
    supabase,
    terminal,
    typescript,
    vercel,
    vite,
    whatsapp,
    woocommerce,
    wordpress,
    zod,
} as const;

export type TechIconName = keyof typeof TECH_ICONS;
