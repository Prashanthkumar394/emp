import React, { useContext } from 'react'
import { myContext } from './App'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const Create = () => {
  let appState = useContext(myContext)
  let navigate = useNavigate()
  return (
    <div>
      <input type="text" name='name' onChange={ (e) => {appState.dispatch({ msg: "data", e })}} />
      <input type="text" name='email' onChange={ (e) => {appState.dispatch({msg: "data", e})} } />
      <button onClick={ async () => {
        await axios.post("http://localhost:8080/api/emp", appState.emp)
        appState.dispatch({msg:"reset"})
        navigate("/")
      } }>submit</button>
    </div>
  )
}

export default Create