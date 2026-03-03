import React, { useReducer, createContext } from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import List from './List'
import Create from './Create'
import axios from 'axios'
import Update from './Update'
import View from './View'

let myRouter = createBrowserRouter([
  {
    path: "/",
    element: <List></List>
  },
  {
    path: "/Create",
    element: <Create></Create>
  },
  {
    path: "/Update/:id",
    element: <Update></Update>
  },
  {
    path: "/View/:id",
    element: <View></View>
  }
])

export let myContext = createContext()

function reducer(state, action) {
  switch(action.msg) {
    case "data":
      return {...state, emp: {...state.emp, [action.e.target.name]: action.e.target.value}}
    // case "submit":
    //   console.log(state.emp)
    //   return {...state}
    case "load":
      return {...state, emps: action.data}
    case 'reset':
      return {...state, emp: {name: "", email: ""}}
  }
}

const App = () => {
  let [state, dispatch] = useReducer(reducer, {
    emps: [],
    emp: {name: "", email: ""}
  })
  return (
    <myContext.Provider value={ {...state, dispatch} }>
      <RouterProvider router={ myRouter }></RouterProvider>
    </myContext.Provider>
  )
}

export default App