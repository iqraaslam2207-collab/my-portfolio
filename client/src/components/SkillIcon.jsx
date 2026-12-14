import {
  SiReact, SiJavascript, SiTypescript, SiHtml5, SiCss, SiTailwindcss, SiNextdotjs, SiRedux, SiBootstrap, SiSass,
  SiNodedotjs, SiExpress, SiMongodb, SiMysql, SiPostgresql, SiFirebase, SiGit, SiGithub, SiPostman, SiVercel,
  SiDocker, SiFigma, SiPhp, SiWordpress, SiPython, SiRender, SiNpm, SiJsonwebtokens, SiSocketdotio, SiGraphql, SiRedis,
} from 'react-icons/si';
import { FiCode, FiDatabase, FiLock, FiServer, FiTool, FiZap } from 'react-icons/fi';
import { VscVscode } from 'react-icons/vsc';

const MAP = {
  react: SiReact, javascript: SiJavascript, js: SiJavascript, typescript: SiTypescript, ts: SiTypescript, html: SiHtml5, html5: SiHtml5,
  css: SiCss, css3: SiCss, tailwind: SiTailwindcss, next: SiNextdotjs, nextjs: SiNextdotjs, redux: SiRedux, bootstrap: SiBootstrap, sass: SiSass,
  node: SiNodedotjs, nodejs: SiNodedotjs, express: SiExpress, mongodb: SiMongodb, mongo: SiMongodb, mysql: SiMysql, postgres: SiPostgresql,
  postgresql: SiPostgresql, firebase: SiFirebase, git: SiGit, github: SiGithub, postman: SiPostman, vercel: SiVercel, docker: SiDocker,
  figma: SiFigma, php: SiPhp, wordpress: SiWordpress, python: SiPython, render: SiRender, npm: SiNpm, jwt: SiJsonwebtokens,
  socket: SiSocketdotio, graphql: SiGraphql, redis: SiRedis, vscode: VscVscode, api: FiServer, lock: FiLock, database: FiDatabase,
  tool: FiTool, zap: FiZap,
};

export const ICON_NAMES = Object.keys(MAP);

const CATEGORY_FALLBACK = { Frontend: FiCode, Backend: FiServer, Database: FiDatabase, Tools: FiTool };

export default function SkillIcon({ icon, name, category, size = 22 }) {
  const norm = (v) => (v || '').toLowerCase().replace(/[^a-z0-9]/g, '');
  const n = norm(name);
  const Icon = MAP[norm(icon)] || MAP[n] || MAP[n.replace(/js$/, '')] || CATEGORY_FALLBACK[category] || FiCode;
  return <Icon size={size} aria-hidden="true" />;
}
