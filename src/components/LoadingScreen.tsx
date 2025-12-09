import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const LoadingScreen = ({ onComplete }: { onComplete: () => void }) => {
  const [phase, setPhase] = useState<"loading" | "hello" | "exit">("loading");

  useEffect(() => {
    const timer1 = setTimeout(() => setPhase("hello"), 1500);
    const timer2 = setTimeout(() => setPhase("exit"), 3000);
    const timer3 = setTimeout(() => onComplete(), 3500);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, [onComplete]);

  const geminiColors = ["#4285F4", "#EA4335", "#FBBC05", "#34A853"];

  return (
    <AnimatePresence>
      {phase !== "exit" ? (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-background"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.1 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
        >
          <div className="relative">
            {/* Gemini-style orbiting dots */}
            <AnimatePresence mode="wait">
              {phase === "loading" && (
                <motion.div
                  key="loading"
                  className="relative w-24 h-24"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.5 }}
                  transition={{ duration: 0.3 }}
                >
                  {geminiColors.map((color, i) => (
                    <motion.div
                      key={i}
                      className="absolute w-4 h-4 rounded-full"
                      style={{
                        backgroundColor: color,
                        left: "50%",
                        top: "50%",
                        marginLeft: "-8px",
                        marginTop: "-8px",
                      }}
                      animate={{
                        x: [0, Math.cos((i * Math.PI) / 2) * 40, 0],
                        y: [0, Math.sin((i * Math.PI) / 2) * 40, 0],
                        scale: [1, 1.2, 1],
                      }}
                      transition={{
                        duration: 1.5,
                        repeat: Infinity,
                        delay: i * 0.15,
                        ease: "easeInOut",
                      }}
                    />
                  ))}
                </motion.div>
              )}

              {phase === "hello" && (
                <motion.div
                  key="hello"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.5 }}
                  className="text-center"
                >
                  <motion.h1
                    className="text-6xl md:text-8xl font-display font-medium"
                    initial={{ letterSpacing: "0.5em", opacity: 0 }}
                    animate={{ letterSpacing: "0.02em", opacity: 1 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                  >
                    <span style={{ color: geminiColors[0] }}>H</span>
                    <span style={{ color: geminiColors[1] }}>e</span>
                    <span style={{ color: geminiColors[2] }}>l</span>
                    <span style={{ color: geminiColors[3] }}>l</span>
                    <span style={{ color: geminiColors[0] }}>o</span>
                  </motion.h1>
                  <motion.div
                    className="flex justify-center gap-2 mt-4"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                  >
                    {geminiColors.map((color, i) => (
                      <motion.span
                        key={i}
                        className="w-2 h-2 rounded-full"
                        style={{ backgroundColor: color }}
                        animate={{ y: [0, -8, 0] }}
                        transition={{
                          duration: 0.6,
                          repeat: Infinity,
                          delay: i * 0.1,
                        }}
                      />
                    ))}
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
};

export default LoadingScreen;
