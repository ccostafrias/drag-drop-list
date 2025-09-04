import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import SectionCard from "../components/SectionCard";
import { useExamples } from "../contexts/ExamplesContext";
import { useNavDirection } from "../contexts/NavDirectionContext";

export default function Examples() {
  const [searchTerm, setSearchTerm] = useState("");
  const { examples } = useExamples();
  const { setDirection } = useNavDirection();

  const filteredExamples = examples.filter((section) =>
    section.title.toLowerCase().includes(searchTerm.trim().toLowerCase())
  );

  useEffect(() => {
    setDirection("down");
  }, [setDirection]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <header className="text-center py-32">
        <h1 className="text-5xl font-bold">My Animations Collection</h1>
      </header>
      <main className="examples-main flex flex-col gap-12">
        <div className="p-4 bg-gray-900/80 backdrop-blur-sm rounded sticky top-[60px] z-10">
          <div className="input-wrapper flex gap-4 items-center bg-gray-800 p-2 rounded w-fit">
            <span className="text-gray-400">🔍</span>
            <input
              type="text"
              className=" text-white outline-none bg-transparent"
              placeholder="Search animations..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
        <ul className="grid-autofill list-none p-0 m-0 max-w-[800px]">
          <AnimatePresence>
            {filteredExamples.map((s, idx) => (
              <SectionCard
                key={`card-${idx}`}
                img={s.img}
                title={s.title}
                to={s.to}
                available={s.available}
                searchTerm={searchTerm}
              />
            ))}
          </AnimatePresence>
        </ul>
      </main>
    </motion.div>
  );
}
