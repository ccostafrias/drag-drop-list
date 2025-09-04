import React, { useState } from "react";
import { Routes, Route, useLocation, Link } from "react-router-dom";
import { AnimatePresence } from "framer-motion";

import { useNavDirection } from "./contexts/NavDirectionContext";
import ExamplesLayout from "./layouts/ExamplesLayout.jsx";
import PageWrapper from "./components/PageWrapper.jsx";

import Examples from "./pages/Examples.jsx";
import DragListContainer from "./pages/containers/DragListContainer.jsx";
import WavyContainer from "./pages/containers/WavyContainer.jsx";
import CarouselContainer from "./pages/containers/CarouselContainer.jsx";
import FlipCardContainer from "./pages/containers/FlipCardContainer.jsx";
import StickyCursorContainer from "./pages/containers/StickyCursorContainer.jsx";

function App() {
  const location = useLocation();
  const {setDirection} = useNavDirection();

  const withPageWrapper = (Component) => (
    <PageWrapper>
      <Component />
    </PageWrapper>
  );

  return (
      <>
        <header className="p-4 border-b sticky top-0 z-10">
          <nav className="max-w-[900px] flex gap-4 m-0 p-0">
            <Link to="/" className="text-blue-600" onClick={() => setDirection("up")}>
              Home
            </Link>
          </nav>
        </header>

        <AnimatePresence mode="wait" initial={false}>
          <Routes location={location} key={location.pathname}>
          <Route path="*" element={<Examples />} />
          <Route path="/">
            <Route index element={<Examples />} />
            <Route element={<ExamplesLayout />}>
              <Route path="drag-list" element={withPageWrapper(DragListContainer)} />
              <Route path="wavy-text" element={withPageWrapper(WavyContainer)} />
              <Route path="carousel" element={withPageWrapper(CarouselContainer)} />
              <Route path="flip-card" element={withPageWrapper(FlipCardContainer)} />
              <Route path="sticky-cursor" element={withPageWrapper(StickyCursorContainer)} />
            </Route>
          </Route>
          </Routes>
        </AnimatePresence>
      </>
  );
}

export default App;
