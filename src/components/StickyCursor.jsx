import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  transform,
  animate,
  useTransform,
} from "framer-motion";

export default function StickyCursor({
  hover,
  stickyRef
}) {
  const CURSOR_SIZE = 12;

  const cursorRef = useRef(null);

  const multiplier = hover ? 4 : 1;

  const mouse = {
    x: useMotionValue(0),
    y: useMotionValue(0),
  };

  const scale = {
    x: useMotionValue(1),
    y: useMotionValue(1),
  };

  const rotateRad = useMotionValue(0);
  const rotateDeg = useTransform(rotateRad, (rad) => rad * (180 / Math.PI));

  const smoothOptions = { damping: 25, stiffness: 300, mass: 0.5 };
  const mouseSpringed = {
    x: useSpring(hover ? 0 : mouse.x, smoothOptions),
    y: useSpring(hover ? 0 : mouse.y, smoothOptions),
  };

  const handleMouseMove = (e) => {
    const { clientX, clientY } = e;
    const cursorOffset = (CURSOR_SIZE * multiplier) / 2;
    
    if (hover) {
      const { left, top, width, height } = stickyRef.current.getBoundingClientRect();
  
      const centerRef = {
        x: left + width / 2,
        y: top + height / 2,
      };
      const distance = { x: clientX - centerRef.x, y: clientY - centerRef.y };
      // stretching
      const absDistance = Math.max(Math.abs(distance.x), Math.abs(distance.y));
      const newScaleX = transform(
        absDistance,
        [0, (width * multiplier) / 2],
        [1, 1.5]
      );
      const newScaleY = transform(
        absDistance,
        [0, (height * multiplier) / 2],
        [1, 0.8]
      );
      scale.x.set(newScaleX);
      scale.y.set(newScaleY);

      // rotate
      const angle = Math.atan2(distance.y, distance.x);
      rotateRad.set(angle);

      mouse.x.set(centerRef.x - cursorOffset + distance.x * 0.1);
      mouse.y.set(centerRef.y - cursorOffset + distance.y * 0.1);
    } else {
      mouse.x.set(clientX - cursorOffset);
      mouse.y.set(clientY - cursorOffset);
    }
  };

  useEffect(() => {
    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  });

  useEffect(() => {
    if (!hover) {
      animate(cursorRef.current, {scaleX: 1, scaleY: 1,}, { duration: 0.2 }, {type: 'spring'});
    }
  }, [hover]);

  const template = ({ rotate, scaleX, scaleY }) =>
    `rotate(${rotate}) scaleX(${scaleX}) scaleY(${scaleY})`;

  return (
    <div className="cursor-container fixed inset-0 z-99 pointer-events-none">
      <motion.div
        transformTemplate={template}
        className={`cursor absolute aspect-square bg-black rounded-full z-10 pointer-events-none`}
        ref={cursorRef}
        animate={{
          width: CURSOR_SIZE * multiplier,
          height: CURSOR_SIZE * multiplier,
          opacity: !hover ? 1 : 0.8,
        }}
        transition={{
          duration: 0.2,
        }}
        style={{
          left: mouseSpringed.x,
          top: mouseSpringed.y,
          scaleX: scale.x,
          scaleY: scale.y,
          rotate: rotateDeg,
          mixBlendMode: hover ? "difference" : "normal",
          // backgroundColor: hover ? "rgba(0,0,0,0.6)" : "rgba(0,0,0,0.98)",
        }}
      />
    </div>
  );
}
