import React from 'react'
import { RouterProvider } from 'react-router-dom'
import { routing } from './projectRouting/ProjectRouting'
import GlobalContext from './globalContext/GlobalContext'

const App = () => {
  return (
    <>
      <GlobalContext>
        <RouterProvider  router={routing}/>
      </GlobalContext>
    </>
  )
}

export default App
