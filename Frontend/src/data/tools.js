import {
  SiReact,
  SiJavascript,
  SiHtml5,
  SiCss,
  SiTailwindcss,
  SiFramer,
  SiReactrouter,
  SiReactquery,
  SiBootstrap,
  SiNodedotjs,
  SiExpress,
  SiJsonwebtokens,
  SiMongoose,
  SiMongodb,
  SiCloudinary,
  SiVercel,
  SiGithubpages,
  SiGit,
  SiGithub,
  SiVite,
  SiEslint,
  SiNpm,
} from "react-icons/si";
import { TbApi } from "react-icons/tb";

/*
  بيانات سيكشن Tools & skills. عدّل براحتك:
  groups : كل مجموعة كارت. كل أداة { name, icon } (الأيقونات من react-icons)
  skills : الشريط المتحرك الأول (مهارات)
  extra  : أسماء أدوات إضافية بتظهر فى الشريط التانى (مع أسماء الأدوات اللى فوق)
*/
export const tools = {
  label: "Tools & skills",
  title: ["The stack behind", "the work."],
  intro:
    "The tools I reach for every day, and the skills that turn them into finished products.",

  groups: [
    {
      title: "Frontend",
      items: [
        { name: "React", icon: SiReact },
        { name: "JavaScript", icon: SiJavascript },
        { name: "HTML5", icon: SiHtml5 },
        { name: "CSS", icon: SiCss },
        { name: "Tailwind CSS", icon: SiTailwindcss },
        { name: "Framer Motion", icon: SiFramer },
        { name: "React Router", icon: SiReactrouter },
        { name: "React Query", icon: SiReactquery },
        { name: "Bootstrap", icon: SiBootstrap },
      ],
    },
    {
      title: "Backend",
      items: [
        { name: "Node.js", icon: SiNodedotjs },
        { name: "Express", icon: SiExpress },
        { name: "REST APIs", icon: TbApi },
        { name: "JWT", icon: SiJsonwebtokens },
        { name: "Mongoose", icon: SiMongoose },
      ],
    },
    {
      title: "Database & cloud",
      items: [
        { name: "MongoDB", icon: SiMongodb },
        { name: "Cloudinary", icon: SiCloudinary },
        { name: "Vercel", icon: SiVercel },
        { name: "GitHub Pages", icon: SiGithubpages },
      ],
    },
    {
      title: "Workflow",
      items: [
        { name: "Git", icon: SiGit },
        { name: "GitHub", icon: SiGithub },
        { name: "Vite", icon: SiVite },
        { name: "ESLint", icon: SiEslint },
        { name: "npm", icon: SiNpm },
      ],
    },
  ],

  skills: [
    "Responsive design",
    "REST APIs",
    "Authentication & roles",
    "Dashboards",
    "E-commerce",
    "Animations",
    "Deployment",
    "Problem solving",
    "Teamwork",
    "Continuous learning",
    "3D Websites",
  ],

  extra: ["HTML", "CSS", "JavaScript"],
};