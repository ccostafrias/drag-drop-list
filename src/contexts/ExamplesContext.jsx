import React, { createContext, useContext, useMemo } from 'react'

const ExamplesContext = createContext(null)

const examplesList = [
  { img: '/vite.svg', title: 'Drag & Drop List', to: 'drag-list' },
  { img: '/vite.svg', title: 'Wavy Text', to: 'wavy-text' },
  { img: '/vite.svg', title: 'Carousel', to: 'carousel'},
  { img: '/vite.svg', title: 'Sticky Cursor', to: 'sticky-cursor' },
  { img: '/vite.svg', title: 'Following Text', to: 'following-text', available: false },
  { img: '/vite.svg', title: 'Flip Card', to: 'flip-card' },
  { img: '/vite.svg', title: 'Marquee', to: 'marquee', available: false },
  { img: '/vite.svg', title: 'Die', to: 'die', available: false },
]

const fixed = examplesList
  .map((ex, id) => ({ ...ex, available: ex.available ?? true, id }))
  .sort((a, b) => {
    if (a.available === b.available) return a.id - b.id
    return a.available ? -1 : 1
  })
  .map((ex, id) => ({ ...ex, id }))

const STATIC_VALUE = { examples: fixed }

export function ExamplesProvider({ children }){
  return (
    <ExamplesContext.Provider value={STATIC_VALUE}>
      {children}
    </ExamplesContext.Provider>
  )
}

export function useExamples(){
  const ctx = useContext(ExamplesContext)
  if(!ctx) throw new Error('useExamples must be used within ExamplesProvider')
  return ctx
}

export default ExamplesContext
