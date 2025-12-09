import { useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

interface FloatingElement {
  id: number;
  x: number;
  y: number;
  size: number;
  color: string;
  shape: "circle" | "square" | "triangle";
  velocity: { x: number; y: number };
}

const AntigravityBackground = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 150 };
  const smoothMouseX = useSpring(mouseX, springConfig);
  const smoothMouseY = useSpring(mouseY, springConfig);

  const colors = ["#4285F4", "#EA4335", "#FBBC05", "#34A853"];
  const shapes: ("circle" | "square" | "triangle")[] = ["circle", "square", "triangle"];

  const elements: FloatingElement[] = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 30 + 10,
    color: colors[i % colors.length],
    shape: shapes[i % shapes.length],
    velocity: {
      x: (Math.random() - 0.5) * 2,
      y: (Math.random() - 0.5) * 2,
    },
  }));

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        mouseX.set((e.clientX - rect.left) / rect.width);
        mouseY.set((e.clientY - rect.top) / rect.height);
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  const renderShape = (element: FloatingElement, index: number) => {
    const parallaxX = useTransform(smoothMouseX, [0, 1], [-20 - index * 2, 20 + index * 2]);
    const parallaxY = useTransform(smoothMouseY, [0, 1], [-20 - index * 2, 20 + index * 2]);

    const baseStyle = {
      left: `${element.x}%`,
      top: `${element.y}%`,
      width: element.size,
      height: element.size,
    };

    if (element.shape === "circle") {
      return (
        <motion.div
          key={element.id}
          className="absolute rounded-full opacity-20 blur-[1px]"
          style={{
            ...baseStyle,
            backgroundColor: element.color,
            x: parallaxX,
            y: parallaxY,
          }}
          animate={{
            y: [0, -30, 0],
            rotate: [0, 360],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 8 + index * 0.5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: index * 0.2,
          }}
        />
      );
    }

    if (element.shape === "square") {
      return (
        <motion.div
          key={element.id}
          className="absolute rounded-lg opacity-15"
          style={{
            ...baseStyle,
            backgroundColor: element.color,
            x: parallaxX,
            y: parallaxY,
          }}
          animate={{
            y: [0, 25, 0],
            rotate: [0, 180, 360],
            scale: [1, 0.9, 1],
          }}
          transition={{
            duration: 10 + index * 0.3,
            repeat: Infinity,
            ease: "easeInOut",
            delay: index * 0.15,
          }}
        />
      );
    }

    return (
      <motion.div
        key={element.id}
        className="absolute opacity-20"
        style={{
          ...baseStyle,
          x: parallaxX,
          y: parallaxY,
          clipPath: "polygon(50% 0%, 0% 100%, 100% 100%)",
          backgroundColor: element.color,
        }}
        animate={{
          y: [0, -20, 0],
          rotate: [0, -180, -360],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 12 + index * 0.4,
          repeat: Infinity,
          ease: "easeInOut",
          delay: index * 0.25,
        }}
      />
    );
  };

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 pointer-events-none overflow-hidden z-0"
    >
      {elements.map((element, index) => renderShape(element, index))}
    </div>
  );
};

export default AntigravityBackground;
