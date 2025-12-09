import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import ScrollReveal from "./ScrollReveal";
import { useInView } from "framer-motion";
import { useRef } from "react";

const projects = [
  {
    title: "Pawfect Pet-Care Application",
    description: "A one-stop pet care solution integrating an AI-powered chatbot and emotion detection system for enhanced pet-care.",
    tech: ["Flutter", "Firebase", "APIs", "AI", "Deep Learning", "Machine Learning"],
    color: "google-blue",
    github: "https://github.com/Joel18200/petcare_app.git",
    live: "#",
  },
  {
    title: "Stock Analysis Bot",
    description: "A collaborative task management tool with real-time updates, drag-and-drop functionality, and team features.",
    tech: ["Web Scraping", "Python", "Pandas", "Matplotlib", "TA-Lib", "YFinance","Streamlit"],
    color: "google-red",
    github: "https://github.com/Joel18200/stock-analysis-bot.git",
    live: "#",
  },
  {
    title: "Whytho Project",
    description: "A fun and interactive web app created for TinkerHub’s Useless Project Challenge, demonstrating creative coding.",
    tech: ["HTML", "CSS", "JavaScript","Firebase"],
    color: "google-red",
    github: "https://github.com/Neh1304/Whytho_Project.git",
    live: "https://whytho-project.vercel.app/",
  },
  {
    title: "Specialized AI Chatbot for Dogs",
    description: "A one-stop AI dog chatbot that helps with pet care, guides you on starting dog-related businesses like adoption centers, and answers anything you want to know about dogs.",
    tech: ["Flutter", "Groq API","Google Cloud API","Firebase"],
    color: "google-yellow",
    github: "https://github.com/Joel18200/Specialized_AIdogchatbot.git",
    live: "#",
  },
    {
    title: "Personal Portfolio",
    description: "A modern developer portfolio showcasing my projects, skills, and passion for building high-quality web applications.",
    tech: ["React", "TypeScript", "TailwindCSS", "Framer Motion", "Vercel"],
    color: "google-yellow",
    github: "https://github.com/Joel18200/Personal_Portfolio.git",
    live: "#",
  },
];

const ProjectsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  return (
    <section id="projects" className="py-24 bg-secondary/30 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <ScrollReveal>
            <h2 className="text-4xl md:text-5xl font-display font-medium text-center mb-4">
              <span className="text-google-green">P</span>
              <span className="text-google-blue">r</span>
              <span className="text-google-red">o</span>
              <span className="text-google-yellow">j</span>
              <span className="text-google-blue">e</span>
              <span className="text-google-green">c</span>
              <span className="text-google-red">t</span>
              <span className="text-foreground">s</span>
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <p className="text-muted-foreground text-center mb-16 text-lg">
              Some things I've built
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <ScrollReveal
                key={project.title}
                delay={0.1 * index}
                direction={index % 2 === 0 ? "left" : "right"}
              >
      <motion.div
        className="group project-card h-full"
        whileHover={{ y: -8 }}
      >
        {/* animated Google border */}
        <div className="project-card__border" />

        {/* inner content */}
        <div className="project-card-inner flex flex-col h-full">
          {/* Header: title + icons */}
          <div className="flex items-start justify-between mb-3">
            <div className="project-card_title__container">
              <span className="project-card_title">
                {project.title}
              </span>
              <p className="project-card_paragraph">
                {project.description}
              </p>
            </div>

            <div className="flex gap-3 text-slate-300">
              <motion.a
                href={project.github}
                className="hover:text-white transition-colors"
                aria-label="GitHub"
                whileHover={{ scale: 1.2, rotate: 10 }}
              >
                <Github size={18} />
              </motion.a>
              <motion.a
                href={project.live}
                className="hover:text-white transition-colors"
                aria-label="Live Demo"
                whileHover={{ scale: 1.2, rotate: -10 }}
              >
                <ExternalLink size={18} />
              </motion.a>
            </div>
          </div>

          <hr className="project-card_line" />

          {/* Tech list styled like the Universe card list */}
          <ul className="project-card_list flex-1">
            {project.tech.map((tech) => (
              <li key={tech} className="project-card_list_item">
                <span className="project-card_check">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 16 16"
                    className="project-card_check_svg"
                  >
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M12.416 3.376a.75.75 0 0 1 .208 1.04l-5 7.5a.75.75 0 0 1-1.154.114l-3-3a.75.75 0 0 1 1.06-1.06l2.353 2.353 4.493-6.74a.75.75 0 0 1 1.04-.207Z"
                    />
                  </svg>
                </span>
                <span className="project-card_list_text">
                  {tech}
                </span>
              </li>
            ))}
          </ul>

<motion.a
  href={project.github}
  target="_blank"
  rel="noopener noreferrer"
  className="gemini-resume-btn flex items-center justify-center text-center"
  whileHover={{ scale: 1.03, y: -2 }}
  whileTap={{ scale: 0.97 }}
>
  <span className="gemini-resume-content flex items-center justify-center w-full">
    <span className="gemini-resume-text">View Project</span>
  </span>
</motion.a>

        </div>
      </motion.div>
    </ScrollReveal>
  ))}
</div>
          </div>
          <motion.div
          ref={ref}
          className="text-center mt-12"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1 }}
        >
          <motion.a
            href="https://github.com/Joel18200?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-3 bg-foreground text-background rounded-full font-medium relative overflow-hidden group"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
          >
            <Github size={20} />
            <span className="relative z-10">View More on GitHub</span>
          </motion.a>
        </motion.div>
        </div>
    </section>
  );
};

export default ProjectsSection;
