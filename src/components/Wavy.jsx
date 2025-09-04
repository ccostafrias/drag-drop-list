import React from "react";
import { motion } from "framer-motion";

export default function Wavy({ sentence }) {
  if (!sentence) return null;

  const getDelay = (wordIndex, charIndex, words) => {
    const DELAY = 0.2
    const baseDelay = words
      .slice(0, wordIndex) // pega só palavras anteriores
      .reduce((acc, word) => acc + word.length * DELAY, 0);

    return baseDelay + charIndex * DELAY;
  };

  const words = sentence.split(" ");

  return (
    <>
      <span className="sr-only">{sentence}</span>

      {words.map((word, wordIndex) => (
        <span
          key={wordIndex}
          className="wavy-word inline-block"
          style={{
            marginRight:
              wordIndex !== words.length - 1 ? "0.25em" : "0",
          }} // mantém espaço entre palavras
        >
          {word.split("").map((char, charIndex) => (
            <motion.span
              aria-hidden="true"
              key={charIndex}
              className="wavy-letter inline-block"
              animate={{
                y: [0, -5, 0],
                transition: {
                  delay: getDelay(wordIndex, charIndex, words), // onda por letra
                  duration: 1,
                  repeat: Infinity,
                  repeatType: "loop",
                  ease: "easeInOut",
                },
              }}
            >
              {char}
            </motion.span>
          ))}
        </span>
      ))}
    </>
  );
}
