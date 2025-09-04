import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";

export default function Card(props) {
  return (
    <div className="card-place aspect-2/3 w-full h-full rounded p-0 bg-transparent outline-2 outline-dashed outline-white">
      <div
        className="card aspect-2/3 w-full h-full rounded p-0 absolute z-10 perspective-normal transform-3d transition-transform ease-in duration-500"
        >
        <div
          className="flip w-full h-full relative transform-3d transition-transform ease-in duration-500 hover:-rotate-y-180"
        >
          <div className="card-front bg-red-500 font-bold rounded flex items-center justify-center w-full h-full backface-hidden absolute text-center cursor-pointer" >
            <p>Card Front</p>
          </div>
          <div className="card-back bg-blue-500 font-bold rounded flex items-center justify-center w-full h-full backface-hidden absolute -rotate-y-180 text-center cursor-pointer" >
            <p>Card Back</p>
          </div>
        </div>
      </div>
    </div>
  );
}
