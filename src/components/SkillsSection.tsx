import { motion } from "framer-motion";
import ScrollReveal from "./ScrollReveal";
import { 
  SiJavascript, 
  SiReact, 
  SiPython,
  SiC, 
  SiNodedotjs, 
  SiTypescript, 
  SiHtml5,
  SiCss3,
  SiGit,
  SiMysql,
  SiNextdotjs,
  SiExpress,
  SiMongodb,
  SiPostgresql,
  SiTailwindcss,
  SiDocker,
  SiAmazonwebservices,
  SiFirebase,
  SiGraphql,
  SiDjango,
  SiFlutter
} from "react-icons/si";

const skills = [
  { name: "MySQL", color: "google-green", icon: SiMysql },
  { name: "React", color: "google-blue", icon: SiReact },
  { name: "Python", color: "google-green", icon: SiPython },
  { name: "Node.js", color: "google-red", icon: SiNodedotjs },
  { name: "C", color: "google-blue", icon: SiC },
  { name: "HTML5", color: "google-red", icon: SiHtml5 },
  { name: "CSS3", color: "google-blue", icon: SiCss3 },
  { name: "Git", color: "google-yellow", icon: SiGit },
];

const technologies = [
  { name: "React", icon: SiReact, color: "google-blue" },
  { name: "Next.js", icon: SiNextdotjs, color: "google-red" },
  { name: "Node.js", icon: SiNodedotjs, color: "google-green" },
  { name: "MongoDB", icon: SiMongodb, color: "google-green" },
  { name: "PostgreSQL", icon: SiPostgresql, color: "google-blue" },
  { name: "TailwindCSS", icon: SiTailwindcss, color: "google-blue" },
  { name: "Git", icon: SiGit, color: "google-red" },
  { name: "AWS", icon: SiAmazonwebservices, color: "google-yellow" },
  { name: "Firebase", icon: SiFirebase, color: "google-yellow" },
  { name: "MySQL", icon: SiMysql, color: "google-blue" },
  { name: "Django", icon: SiDjango, color: "google-red" },
  { name: "C", icon: SiC, color: "google-green" },
  { name: "Flutter", icon: SiFlutter, color: "google-green" },
  { name: "TypeScript", icon: SiTypescript, color: "google-blue" },
];

const SkillsSection = () => {
  // Double the array for seamless loop
  const marqueeItems = [...technologies, ...technologies];

  return (
    <section id="skills" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto">
          <ScrollReveal>
            <h2 className="text-4xl md:text-5xl font-display font-medium text-center mb-4">
              <span className="text-google-red">S</span>
              <span className="text-google-yellow">k</span>
              <span className="text-google-blue">i</span>
              <span className="text-google-green">l</span>
              <span className="text-google-red">l</span>
              <span className="text-foreground">s</span>
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <p className="text-muted-foreground text-center mb-16 text-lg">
              Technologies I work with
            </p>
          </ScrollReveal>

          {/* Skills Cards with Original Icons */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-20">
            {skills.map((skill, index) => {
              const Icon = skill.icon;
              return (
                <ScrollReveal key={skill.name} delay={0.05 * index}>
                  <motion.div
                    className="group relative bg-card rounded-2xl p-6 border border-border hover:border-transparent transition-all duration-300 overflow-hidden flex flex-col items-center text-center"
                    whileHover={{ y: -8, scale: 1.02 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  >
                    {/* Background glow effect */}
                    <motion.div
                      className={`absolute inset-0 bg-${skill.color}/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
                    />
                    
                    {/* Animated circle behind icon */}
                    <motion.div
                      className={`absolute -top-4 -right-4 w-24 h-24 bg-${skill.color}/20 rounded-full blur-2xl`}
                      animate={{
                        scale: [1, 1.2, 1],
                        opacity: [0.3, 0.5, 0.3],
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        delay: index * 0.2,
                      }}
                    />

                    <div className="relative z-10 flex flex-col items-center">
                      {/* Icon with animation */}
                      <motion.div
                        className={`w-16 h-16 rounded-xl bg-${skill.color}/10 flex items-center justify-center mb-4 group-hover:bg-${skill.color}/20 transition-colors duration-300`}
                        whileHover={{ rotate: [0, -10, 10, 0] }}
                        transition={{ duration: 0.5 }}
                      >
                        <motion.div
                          initial={{ scale: 0, rotate: -180 }}
                          whileInView={{ scale: 1, rotate: 0 }}
                          transition={{
                            type: "spring",
                            stiffness: 200,
                            delay: 0.1 + index * 0.05,
                          }}
                          viewport={{ once: true }}
                        >
                          <Icon className={`w-9 h-9 text-${skill.color}`} />
                        </motion.div>
                      </motion.div>

                      {/* Skill name */}
                      <h3 className="font-medium text-foreground">{skill.name}</h3>
                    </div>
                  </motion.div>
                </ScrollReveal>
              );
            })}
          </div>

          {/* Technologies & Tools - Marquee */}
          <ScrollReveal>
            <h3 className="font-display text-2xl font-medium mb-10 text-center text-foreground">
              Technologies & Tools
            </h3>
          </ScrollReveal>

          {/* Marquee Container */}
          <div className="relative overflow-hidden py-4">
            {/* Gradient masks */}
            <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-background to-transparent z-10" />
            <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-background to-transparent z-10" />
            
            {/* Marquee Track */}
            <motion.div
              className="flex gap-8"
              animate={{ x: [0, -50 * technologies.length] }}
              transition={{
                x: {
                  duration: 20,
                  repeat: Infinity,
                  ease: "linear",
                },
              }}
            >
              {marqueeItems.map((tech, index) => {
                const Icon = tech.icon;
                return (
                  <motion.div
                    key={`${tech.name}-${index}`}
                    className="group flex flex-col items-center flex-shrink-0"
                    whileHover={{ scale: 1.15, y: -5 }}
                    transition={{ type: "spring", stiffness: 400, damping: 15 }}
                  >
                    <div
                      className={`w-16 h-16 md:w-20 md:h-20 rounded-2xl bg-card border border-border flex items-center justify-center relative overflow-hidden group-hover:border-${tech.color}/50 transition-all duration-300 group-hover:shadow-lg`}
                    >
                      {/* Gradient background on hover */}
                      <div
                        className={`absolute inset-0 bg-gradient-to-br from-${tech.color}/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
                      />
                      
                      <Icon className={`w-8 h-8 md:w-10 md:h-10 text-${tech.color} relative z-10 transition-transform duration-300 group-hover:scale-110`} />
                    </div>

                    <span className="text-xs md:text-sm text-muted-foreground text-center mt-3 group-hover:text-foreground transition-colors duration-300 whitespace-nowrap">
                      {tech.name}
                    </span>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection; 