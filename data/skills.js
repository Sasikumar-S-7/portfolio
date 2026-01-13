import { 
  SiHtml5, SiCss3, SiBootstrap, SiJavascript, SiJquery, SiReact, SiNextdotjs, SiNodedotjs,
  SiPhp, SiPython, SiFastapi, SiMysql, SiMongodb, SiPostgresql,
  SiWordpress, SiLaravel, SiMagento, SiGithub
} from "react-icons/si";
import { Search, Workflow, Globe, Users } from "lucide-react";

export const skills = [
  // Technical Skills
  { name: "HTML", icon: <SiHtml5 className="text-[#E34F26]" /> },
  { name: "CSS", icon: <SiCss3 className="text-[#1572B6]" /> },
  { name: "Bootstrap 5", icon: <SiBootstrap className="text-[#7952B3]" /> },
  { name: "JavaScript", icon: <SiJavascript className="text-[#F7DF1E]" /> },
  { name: "jQuery", icon: <SiJquery className="text-[#0769AD]" /> },
  { name: "React.js", icon: <SiReact className="text-[#61DAFB]" /> },
  { name: "Next.js", icon: <SiNextdotjs className="text-white" /> },
  { name: "Node.js", icon: <SiNodedotjs className="text-[#339933]" /> },

  // Programming Language
  { name: "PHP", icon: <SiPhp className="text-[#777BB4]" /> },
  { name: "Python", icon: <SiPython className="text-[#3776AB]" /> },
  { name: "FastAPI", icon: <SiFastapi className="text-[#009688]" /> },

  // Database
  { name: "MySQL", icon: <SiMysql className="text-[#4479A1]" /> },
  { name: "MongoDB", icon: <SiMongodb className="text-[#47A248]" /> },
  { name: "PostgreSQL", icon: <SiPostgresql className="text-[#4169E1]" /> },

  // CMS
  { name: "WordPress", icon: <SiWordpress className="text-[#21759B]" /> },
  { name: "Laravel", icon: <SiLaravel className="text-[#FF2D20]" /> },
  { name: "Magento 2", icon: <SiMagento className="text-[#EE672F]" /> },

  // Others
  { name: "SEO", icon: <Search className="text-blue-400" /> },
  { name: "Automation Tools", icon: <Workflow className="text-green-400" /> },
  { name: "Rest API", icon: <Globe className="text-purple-400" /> },
  { name: "GitHub", icon: <SiGithub className="text-white" /> },
  { name: "CRM Implementation", icon: <Users className="text-orange-400" /> },
];
