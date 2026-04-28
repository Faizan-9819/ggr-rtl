"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useState, useRef } from "react";

interface BlobProps {
  color: string;
  size: number;
  initialX: number;
  initialY: number;
  duration?: number;
  parallaxSpeed?: number;
}

function Blob({ color, size, initialX, initialY, duration = 20, parallaxSpeed = 0.2 }: BlobProps) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, parallaxSpeed * 1000]);

  // Floating animation
  const [randomPath, setRandomPath] = useState({
    x: [0, 100, -50, 150, 0],
    y: [0, -150, 100, -50, 0],
  });

  useEffect(() => {
    setRandomPath({
      x: [
        0,
        Math.random() * 200 - 100,
        Math.random() * 200 - 100,
        Math.random() * 200 - 100,
        0,
      ],
      y: [
        0,
        Math.random() * 200 - 100,
        Math.random() * 200 - 100,
        Math.random() * 200 - 100,
        0,
      ],
    });
  }, []);

  return (
    <motion.div
      ref={ref}
      style={{
        width: size,
        height: size,
        left: `${initialX}%`,
        top: `${initialY}%`,
        background: `radial-gradient(circle, ${color} 0%, transparent 70%)`,
        filter: "blur(60px)",
        y,
      }}
      animate={{
        x: randomPath.x,
        y: randomPath.y,
        scale: [1, 1.2, 0.9, 1.1, 1],
      }}
      transition={{
        duration,
        repeat: Infinity,
        ease: "linear",
      }}
      className="absolute pointer-events-none z-0 opacity-40"
    />
  );
}

export default function FloatingBlobs() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden select-none">
      <Blob color="rgba(124, 58, 237, 0.4)" size={600} initialX={-10} initialY={10} parallaxSpeed={0.3} />
      <Blob color="rgba(254, 215, 170, 0.5)" size={500} initialX={70} initialY={20} parallaxSpeed={-0.2} />
      <Blob color="rgba(146, 39, 153, 0.3)" size={700} initialX={20} initialY={60} parallaxSpeed={0.4} />
      <Blob color="rgba(124, 58, 237, 0.2)" size={550} initialX={80} initialY={80} parallaxSpeed={-0.3} />
    </div>
  );
}
