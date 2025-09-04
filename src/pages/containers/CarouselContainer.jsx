import React, { useState } from 'react'
import Carousel from '../../components/Carousel';

export default function CarouselContainer(){
  const [active, setActive] = useState(0);

  return (
      <section className="w-9/10 max-w-[400px] text-4xl text-center">
        <Carousel active={active} setActive={setActive}>
          {Array.from({ length: 8 }).map((_, index) => (
            <div key={index} className='flex items-center justify-center h-full rounded aspect-square bg-red-500'/>
          ))}
        </Carousel>
      </section>
  )
}
