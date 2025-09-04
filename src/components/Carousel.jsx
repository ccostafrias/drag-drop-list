import React, { Children, useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";

// converted styles to Tailwind classes; removed external CSS import

const buttonVariants = {
  hidden: { opacity: 0, pointerEvents: "none" },
  visible: { opacity: 1, pointerEvents: "auto" },
};

const sharedTransition = { duration: .5, ease: "easeInOut" };
const indicatorWidth = 24;

function CarouselButton({ side = "left", children, ...props }) {
  const base =
    "rounded absolute top-1/2 -translate-y-1/2 bg-black/50 text-white text-2xl border-0 p-2.5 cursor-pointer select-none z-30";
  const pos = side === "left" ? "left-2" : "right-2";
  return (
    <motion.button
      variants={buttonVariants}
      initial="hidden"
      animate="visible"
      exit="hidden"
      className={`${base} ${pos}`}
      {...props}
    >
      {children}
    </motion.button>
  );
}

export default function Carousel({ children, active = 0, setActive }) {
  const count = Children.count(children);
  const prevActive = useRef(active);

  const distance = Math.abs(active - prevActive.current);
  const direction = active > prevActive.current ? "right" : "left";

  useEffect(() => {
    prevActive.current = active;
  }, [active]);

  useEffect(() => {
    const handleKeyUp = (e) => {
      if (e.key === "ArrowLeft") {
        setActive((prev) => (prev - 1 + count) % count);
      } else if (e.key === "ArrowRight") {
        setActive((prev) => (prev + 1) % count);
      }
    };
    window.addEventListener("keyup", handleKeyUp);

    return () => {
      window.removeEventListener("keyup", handleKeyUp);
    };
  }, [active]);

  return (
    <div
      className="relative w-[400px] h-[300px] flex items-center justify-center"
      style={{ perspective: 500, transformStyle: "preserve-3d" }}
    >
      <AnimatePresence>
        {active > 0 && (
          <CarouselButton
            side="left"
            onClick={() => setActive((prev) => Math.max(prev - 1, 0))}
          >
            ‹
          </CarouselButton>
        )}
      </AnimatePresence>

      {count > 0 &&
        Children.map(children, (child, index) => {
          const isActive = active === index;
          const distance = Math.abs(active - index);
          const signal = active > index ? -1 : 1;
          const MAX_VISIBLE = 2;

          return (
            <motion.div
              className={`aspect-square flex flex-col items-center justify-center gap-4 h-[80%] rounded-[5px] z-20`}
              key={index}
              initial={{ opacity: 0 }}
              animate={{
                opacity: distance > MAX_VISIBLE ? 0 : 1,
                rotateY: distance * -signal * 15,
                filter: `blur(${distance * 2}px) brightness(${Math.pow(
                  2,
                  -distance
                )})`,
                x: isActive ? 0 : distance * 150 * signal,
                z: distance * -150,
              }}
              transition={{ duration: 0.8, ease: [0, 0.71, 0.2, 1.01] }}
              style={{
                position: "absolute",
                pointerEvents: isActive ? "auto" : "none",
              }}
            >
              {child}
            </motion.div>
          );
        })}

      <AnimatePresence>
        {active < count - 1 && (
          <CarouselButton
            side="right"
            onClick={() => setActive((prev) => Math.min(prev + 1, count - 1))}
          >
            ›
          </CarouselButton>
        )}
      </AnimatePresence>

      <div className="carousel-indicators flex flex-row gap-2 items-center justify-center absolute -bottom-[5vmin] left-1/2 -translate-x-1/2">
        {count > 1 &&
          Array.from({ length: count }).map((_, index) => (
            <button
              key={index}
              style={{ "--w": `${indicatorWidth}px` }}
              className={`indicator relative cursor-pointer aspect-square rounded-full w-(--w) bg-red-500 ${
                active === index ? "active" : ""
              }`}
              onClick={() => setActive(index)}
            >
              {active === index && (
                <motion.span
                  className="indicator-active absolute top-0 left-0 h-full w-full z-10"
                  layoutId="indicator"
                  transition={sharedTransition}
                >
                  {/* Left cap */}
                  <motion.span
                    className="active-left absolute top-0 left-0 inline-block h-full w-[calc(var(--w)/2)] bg-white rounded-l-[calc(var(--w)/2)]"
                    initial={{
                      x: 0,
                    }}
                    animate={distance > 1 && direction == "left" ? { x: [0, -(distance*(indicatorWidth/2)-1), 0] } : { x: 0 }}
                    transition={sharedTransition}
                  />

                  {/* Center (deforma aqui) */}
                  <motion.span
                    className="active-center absolute inline-block h-full flex-1 bg-white"
                    initial={{ scaleX: 1 }}
                    animate={
                      distance > 1 ? { scaleX: [1, distance*(indicatorWidth/2), 1] } : { scaleX: 1 }
                    }
                    style={{
                      width: "1px", // largura mínima base para escalar
                      transformOrigin:
                        direction === "right" ? "left center" : "right center",
                    }}
                    transition={sharedTransition}
                  />

                  {/* Right cap */}
                  <motion.span
                    className="active-right absolute top-0 right-0 inline-block h-full w-[calc(var(--w)/2)] bg-white rounded-r-[calc(var(--w)/2)]"
                    initial={{
                      x: 0,
                    }}
                    animate={distance > 1 && direction == "right" ? { x: [0, distance*(indicatorWidth/2), 0] } : { x: 0 }}
                    transition={sharedTransition}
                  />
                </motion.span>
              )}
            </button>
          ))}
      </div>
    </div>
  );
}
