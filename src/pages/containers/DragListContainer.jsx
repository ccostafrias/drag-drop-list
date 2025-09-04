import React from 'react'
import DragList from '../../components/DragList'
import PageWrapper from '../../components/PageWrapper'

export default function Tasks(){
  return (
      <PageWrapper>
        <section className="w-9/10 max-w-[300px] p-8 shadow-lg rounded">
          <h2 className="inline-block text-lg font-semibold mb-4">Tarefas</h2>
          <DragList />
        </section>
      </PageWrapper>
  )
}
