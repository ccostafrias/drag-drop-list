import React, { cloneElement } from "react";
import { Outlet, Link, useLocation } from "react-router-dom";
import { useNavDirection } from "../contexts/NavDirectionContext";
import { useExamples } from "../contexts/ExamplesContext";

function ExamplesLayout() {
  const location = useLocation();
  const raw = location.hash || location.pathname; // ex: "#/drag-list" ou "/drag-list"
  const currentSlug =
    raw
      .replace(/^#\/?/, "")
      .replace(/^\/+/, "")
      .split("/")
      .filter(Boolean)
      .pop() || "";

  const { examples } = useExamples();
  const { setDirection } = useNavDirection();

  const getId = (arr, slug) => arr.find((ex) => ex.to === slug)?.id;
  const examplesFiltered = examples.filter((ex) => ex.available);

  const prevSlug =
    examplesFiltered.findLast((ex) => ex.id < getId(examples, currentSlug))
      ?.to ?? examplesFiltered[examplesFiltered.length - 1]?.to;
  const nextSlug =
    examplesFiltered.find((ex) => ex.id > getId(examples, currentSlug))?.to ??
    examplesFiltered[0]?.to;


  return (
    <main className="flex flex-col items-center justify-center p-6 w-full flex-1 relative">
      <Outlet />
      <div className="flex flex-row justify-end gap-2 p-4 fixed bottom-0 right-0 w-full">
        {/* componente local para evitar duplicação de classes */}
        <NavButton to={prevSlug} dir="right" onClick={() => setDirection("right")}>
          <span>‹ Prev</span>
        </NavButton>
        <NavButton to={nextSlug} dir="left" onClick={() => setDirection("left")}>
          <span>Next ›</span>
        </NavButton>
      </div>
    </main>
  );
}
export default ExamplesLayout;

function NavButton({ to, children, dir, onClick = () => {} }) {
  return (
    <Link
      to={to}
      onClick={() => onClick(dir)}
      className="text-center inline-block basis-[60px] bg-gray-600 p-1 rounded"
      aria-label={typeof children === "string" ? children : undefined}
    >
      {children}
    </Link>
  );
}
