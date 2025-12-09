import { motion } from "framer-motion";
import { ArrowDown, Download } from "lucide-react";
import GoogleLogo from "./GoogleLogo";


const HeroSection = () => {
  const letterVariants = {
    hidden: { opacity: 0, y: 50, rotate: -10 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      rotate: 0,
      transition: {
        delay: 0.5 + i * 0.08,
        duration: 0.6,
        ease: [0.25, 0.4, 0.25, 1] as const,
      },
    }),
  };

  const name = "Joel Samuel";
  const colors = ["#4285F4", "#EA4335", "#FBBC05", "#34A853"];
  const blackColor = "#000000";
  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      <div className="container mx-auto px-6 py-20 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Google-style greeting */}
          <motion.div
            className="mb-8"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
           
          </motion.div>

          <motion.h1
            className="text-5xl md:text-7xl font-display font-medium mb-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
            >
              Hello, I'm{" "}
            </motion.span>
            <span className="inline-flex flex-wrap justify-center">
              {name.split("").map((letter, i) => (
                <motion.span
                  key={i}
                  custom={i}
                  variants={letterVariants}
                  initial="hidden"
                  animate="visible"
                  style={{ 
                    color: name.slice(0, i + 6).includes("Samuel")
                         ? blackColor
                        : colors[i % colors.length],
                   }}
                  className="inline-block hover:scale-125 transition-transform cursor-default"
                  whileHover={{ y: -10, rotate: 5 }}
                >
                  {letter === " " ? "\u00A0" : letter}
                </motion.span>
              ))}
            </span>
          </motion.h1>

          <motion.p
            className="text-xl md:text-2xl text-muted-foreground mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.6 }}
          >
            BTech Computer Science Student
          </motion.p>

          <motion.p
            className="text-lg text-muted-foreground max-w-2xl mx-auto mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.4, duration: 0.6 }}
          >
            Passionate about building innovative solutions and exploring the world of technology.
            Currently on a journey to become a full-stack developer.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.6, duration: 0.6 }}
          >
          <motion.a
  href="#projects"
  className="gemini-btn"
  whileHover={{ scale: 1.03, y: -2 }}
  whileTap={{ scale: 0.97 }}
>
  <span>View My Work</span>
</motion.a>

          <motion.a
  href="#contact"
  className="outline-gemini-btn"
  whileHover={{ scale: 1.02, y: -2 }}
  whileTap={{ scale: 0.97 }}
>
  Get In Touch
</motion.a>

   <motion.a
  href="/Joel_Resume.pdf"
  download
  className="gemini-resume-btn"
  whileHover={{ scale: 1.03, y: -2 }}
  whileTap={{ scale: 0.97 }}
>
  <span className="gemini-resume-content">
    {/* Download icon like the screenshot */}
    <svg
      className="gemini-resume-icon"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      {/* Arrow down */}
      <path
        d="M12 3v9"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M8 8l4 4 4-4"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Tray */}
      <rect
        x="4"
        y="14"
        width="16"
        height="6"
        rx="2"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      />
    </svg>

    <span className="gemini-resume-text">Resume</span>
  </span>
</motion.a>




          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, 10, 0] }}
          transition={{
            opacity: { delay: 2 },
            y: { duration: 1.5, repeat: Infinity, ease: "easeInOut" },
          }}
        >
          <a href="#about" className="text-muted-foreground hover:text-foreground transition-colors">
            <ArrowDown size={24} />
          </a>
        </motion.div>
      </div>
    </section>
    
  );
};

export default HeroSection;
