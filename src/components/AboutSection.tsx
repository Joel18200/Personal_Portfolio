import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Code2, Lightbulb, Target, Users, Download } from "lucide-react";
import ScrollReveal from "./ScrollReveal";
import aboutImage from "@/assets/joel.png";

const highlights = [
  {
    icon: Code2,
    title: "Clean Code",
    description: "Writing maintainable and scalable solutions",
    color: "google-blue",
  },
  {
    icon: Lightbulb,
    title: "Problem Solver",
    description: "Tackling complex challenges with creativity",
    color: "google-yellow",
  },
  {
    icon: Target,
    title: "Goal Oriented",
    description: "Focused on delivering impactful results",
    color: "google-red",
  },
  {
    icon: Users,
    title: "Team Player",
    description: "Collaborating effectively with others",
    color: "google-green",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut" as const,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, scale: 0.8, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: 0.5,
      delay: i * 0.1,
    },
  }),
};

const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="about"
      className="py-24 bg-secondary/30 relative overflow-hidden"
    >
      {/* Animated Background Decorations */}
      <motion.div
        className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-google-blue/5 blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{ duration: 8, repeat: Infinity }}
      />
      <motion.div
        className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-google-green/5 blur-3xl"
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{ duration: 10, repeat: Infinity }}
      />

      <div className="max-w-6xl mx-auto px-6" ref={ref}>
        {/* ✅ YOUR ORIGINAL HEADING KEPT */}
        <ScrollReveal>
          <h2 className="text-4xl md:text-5xl font-display font-medium text-center mb-4">
            <span className="text-google-blue">A</span>
            <span className="text-google-red">b</span>
            <span className="text-google-yellow">o</span>
            <span className="text-google-blue">u</span>
            <span className="text-google-green">t</span>
            <span className="text-foreground"> Me</span>
          </h2>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <p className="text-muted-foreground text-center mb-16 text-lg">
            Get to know me better
          </p>
        </ScrollReveal>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-3 gap-12 items-start">
          {/* Profile Image Card */}
          <motion.div
  className="lg:col-span-1 flex justify-center"
  initial={{ opacity: 0, x: -50 }}
  animate={isInView ? { opacity: 1, x: 0 } : {}}
  transition={{ duration: 0.8, delay: 0.3 }}
>
  <div className="relative -mt-4 sm:-mt-8 md:-mt-10 lg:-mt-[180px] lg:-ml-16">
    <div className="
      w-48 h-64
      sm:w-56 sm:h-72
      md:w-[22rem] md:h-[34rem]
      lg:w-[28rem] lg:h-[42rem]
      xl:w-[30rem] xl:h-[44rem]
      flex items-center justify-center
    ">
      <img
        src={aboutImage}
        alt="Profile"
        className="w-full h-full object-cover drop-shadow-lg rounded-xl"
      />
    </div>
  </div>
</motion.div>


          {/* Text Content */}
          <motion.div
            className="lg:col-span-2 space-y-6"
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
          >
            <motion.div variants={itemVariants}>
              <h3 className="text-2xl font-bold mb-4 flex items-center gap-3">
                <span className="w-8 h-1 bg-google-blue rounded-full" />
                Who am I?
              </h3>
            </motion.div>

            <motion.p
              variants={itemVariants}
              className="text-lg text-muted-foreground leading-relaxed"
            >
              I'm a passionate{" "}
              <span className="text-google-blue font-medium">
                Computer Science student
              </span>{" "}
              pursuing my B.Tech degree. My journey in technology started with
              curiosity and has evolved into a deep love for creating
              innovative solutions.
            </motion.p>

            <motion.p
              variants={itemVariants}
              className="text-lg text-muted-foreground leading-relaxed"
            >
              I specialize in{" "}
              <span className="text-google-red font-medium">
                web development
              </span>
              , with experience in modern frameworks and technologies. I'm
              constantly learning and exploring new tools to expand my skill
              set.
            </motion.p>

            <motion.p
              variants={itemVariants}
              className="text-lg text-muted-foreground leading-relaxed"
            >
              When I'm not coding, you'll find me exploring new technologies,
              contributing to{" "}
              <span className="text-google-green font-medium">
                open-source projects
              </span>
              , or solving algorithmic challenges.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap gap-4 pt-4"
            >
              <motion.a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3 bg-google-blue text-white rounded-full font-medium hover:shadow-lg hover:shadow-google-blue/25 transition-all"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Let's Connect
                <motion.span
                  animate={{ x: [0, 5, 0] }}
                  transition={{ duration: 1, repeat: Infinity }}
                >
                  →
                </motion.span>
              </motion.a>

              <motion.a
                href="/Joel_Resume.pdf"
                download
                className="inline-flex items-center gap-2 px-6 py-3 border-2 border-border rounded-full font-medium hover:border-google-blue hover:text-google-blue transition-all"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Download size={18} />
                Download CV
              </motion.a>
            </motion.div>
          </motion.div>
        </div>

        {/* Highlights Grid */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8  lg:mt-[-52px]"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          {highlights.map((item, index) => (
            <motion.div
              key={item.title}
              custom={index}
              variants={cardVariants}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              whileHover={{
                y: -8,
                boxShadow: "0 20px 40px -15px rgba(0,0,0,0.15)",
              }}
              className="p-6 bg-card rounded-2xl border border-border cursor-default group relative overflow-hidden"
            >
              {/* Hover gradient overlay */}
              <motion.div
                className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${
                  item.color === "google-blue"
                    ? "bg-gradient-to-br from-google-blue/5 to-transparent"
                    : item.color === "google-red"
                    ? "bg-gradient-to-br from-google-red/5 to-transparent"
                    : item.color === "google-yellow"
                    ? "bg-gradient-to-br from-google-yellow/5 to-transparent"
                    : "bg-gradient-to-br from-google-green/5 to-transparent"
                }`}
              />

              <motion.div
                className={`relative w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${
                  item.color === "google-blue"
                    ? "bg-google-blue/10 text-google-blue"
                    : item.color === "google-red"
                    ? "bg-google-red/10 text-google-red"
                    : item.color === "google-yellow"
                    ? "bg-google-yellow/10 text-google-yellow"
                    : "bg-google-green/10 text-google-green"
                }`}
                whileHover={{ scale: 1.1, rotate: 5 }}
              >
                <item.icon size={24} />
              </motion.div>

              <h3 className="relative font-semibold text-foreground mb-2">
                {item.title}
              </h3>
              <p className="relative text-sm text-muted-foreground">
                {item.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
