import { motion } from "framer-motion";

const Footer = () => {
  return (
    <footer className="py-8 border-t border-border relative overflow-hidden">
      <div className="container mx-auto px-6">
        <motion.div
          className="flex flex-col md:flex-row items-center justify-between gap-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <motion.div
            className="flex items-center gap-2"
            whileHover={{ scale: 1.05 }}
          >
            <div className="flex gap-0.5">
              {["bg-google-blue", "bg-google-red", "bg-google-yellow", "bg-google-green"].map((color, i) => (
                <motion.span
                  key={i}
                  className={`w-2 h-2 rounded-full ${color}`}
                  animate={{ y: [0, -4, 0] }}
                  transition={{
                    duration: 0.6,
                    repeat: Infinity,
                    repeatDelay: 2,
                    delay: i * 0.1,
                  }}
                />
              ))}
            </div>
            <span className="font-display text-sm text-muted-foreground">
              Portfolio
            </span>
          </motion.div>

          <p className="text-sm text-muted-foreground text-center">
            © {new Date().getFullYear()} Made with{" "}
            <motion.span
              className="text-google-red inline-block"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 0.6, repeat: Infinity, repeatDelay: 2 }}
            >
              ❤
            </motion.span>{" "}
            by Joel Samuel
          </p>

          <div className="flex gap-1 text-sm text-muted-foreground">
            <span className="text-google-blue">B</span>
            <span className="text-google-red">u</span>
            <span className="text-google-yellow">i</span>
            <span className="text-google-blue">l</span>
            <span className="text-google-green">t</span>
            <span> with React</span>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
