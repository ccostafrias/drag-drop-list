import React, { useState } from 'react'
import './App.css'

import DragList from './components/DragList'

function App() {

  return (
    <>
      <header></header>
      <main className='flex flex-col content-center shadow-lg/50 rounded-2xl gap-4 p-8 max-w-[300px] w-[90vw]'>
        <h1 className='font-bold text-xl text-center'>Tasks</h1>
        <DragList />
      </main>
      <footer></footer>
    </>
  )
}

export default App
