import React, { useRef, useState } from "react";
import StickyCursor from "../../components/StickyCursor";
import Magnetic from "../../components/Magnetic";

export default function StickyCursorContainer() {
  const actualSticky = useRef(null);
  const hamburguerRef = useRef(null);
  const blueRef = useRef(null);
  const greenRef = useRef(null);

  const [hover, setHover] = useState(false);

  const handleMouseEnter = (e) => {
    if(actualSticky.current) return

    setHover(true);
    actualSticky.current = e.currentTarget;
  };

  const handleMouseLeave = () => {
    setHover(false);
    actualSticky.current = null;
  };

  return (
    <>
      <header className="flex flex-row justify-end w-full">
        <Magnetic>
          <div className="hamburguer relative flex flex-col justify-center gap-1 size-8 rounded-full mix-blend-difference">
            <div
              className="sticky-bounding top-0 left-0 scale-150 absolute box w-full h-full z-10"
              ref={hamburguerRef}
              style={{
                scale: actualSticky.current && actualSticky.current == hamburguerRef.current ? 4 : 1,
              }}
              onMouseOver={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            />
            <div className="w-full h-1 bg-white pointer-events-none mix-blend-difference" />
            <div className="w-full h-1 bg-white pointer-events-none mix-blend-difference" />
          </div>
        </Magnetic>
      </header>
      <div className="flex gap-2 flex-1 justify-center items-center">
        <Magnetic>
          <div className="size-16 rounded bg-green-500">
            <div
              className="sticky-bounding top-0 left-0 scale-150 absolute box w-full h-full z-10"
              style={{
                scale: actualSticky.current && actualSticky.current == greenRef.current ? 4 : 1,
              }}
              ref={greenRef}
              onMouseOver={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            />
          </div>
        </Magnetic>
        <Magnetic>
          <div className="size-16 rounded bg-blue-500">
            <div
              className="sticky-bounding top-0 left-0 scale-150 absolute box w-full h-full z-10"
              style={{
                scale: actualSticky.current && actualSticky.current == blueRef.current ? 4 : 1,
              }}
              ref={blueRef}
              onMouseOver={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            />
          </div>
        </Magnetic>
      </div>

      <StickyCursor
        stickyRef={actualSticky}
        hover={hover}
        setHover={setHover}
      />
    </>
  );
}

function StickyItem({ children }) {
  return (
    <div
      className="top-0 left-0 scale-150 absolute box w-full h-full z-10"
      style={{
        scale: hover ? 4 : 1,
      }}
      onMouseOver={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <Magnetic>{children}</Magnetic>
    </div>
  );
}
