import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useNavDirection } from "../contexts/NavDirectionContext";

export default function PageWrapper({ children }) {
  const { direction } = useNavDirection();

  // se não houver from, não aplica animação (render normal)
  if (!direction) {
    return (
      <div className="flex items-center justify-center flex-col w-full h-full flex-1">
        {children}
      </div>
    );
  }

  const isHorizontal = direction === "left" || direction === "right";
  const isVertical = direction === "up" || direction === "down";

  const axis = isHorizontal ? "x" : isVertical ? "y" : "x";

  const positive = direction === "left" || direction === "down";
  const initialValue = positive ? 100 : -100;
  const exitValue = positive ? -100 : 100;
  
  const initialState = { opacity: 0, [axis]: initialValue };
  const animateState = { opacity: 1, [axis]: 0 };
  const exitState = { opacity: 0, [axis]: exitValue };

  return (
    <motion.section
      className="flex items-center justify-center flex-col w-full h-full flex-1"
      initial={initialState}
      animate={animateState}
      exit={exitState}
      transition={{ duration: 0.4 }}
    >
      {children}
    </motion.section>
  );
}
