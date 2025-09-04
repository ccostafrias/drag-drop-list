import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Highlight from "./Highlight";

export default function SectionCard({
  img,
  title,
  to,
  searchTerm,
  available = true,
}) {
  return (
    <motion.li
      className={`inline-block section-card relative bg-white shadow-md rounded-lg hover:shadow-lg transition ease-in-out duration-300 overflow-hidden hover:scale-105 ${
        !available &&
        "brightness-50 pointer-events-none after:absolute after:inset-0 after:flex after:items-center after:justify-center after:bg-black/80 after:text-white after:content-['Coming_Soon']"
      }`}
      initial={{ opacity: 0, y: 20, scale: 0.95, rotate: 0 }}
      animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
      exit={{ opacity: 0, y: 20, scale: 0.95, rotate: 15 }}
    >
      <Link to={to} className="block">
        <div className="grid">
          <img
            src={img}
            alt={title}
            className="w-auto h-[180px] object-contain bg-gray-600"
          />
          <div>
            <h2 className="font-bold text-lg p-1 bg-gray-800 text-white">
              <Highlight text={title} query={searchTerm} />
            </h2>
          </div>
        </div>
      </Link>
    </motion.li>
  );
}
