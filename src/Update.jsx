import React, { useContext } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { myContext } from './App'
import axios from 'axios'

const Update = () => {
  let { id } = useParams()
  let appState = useContext(myContext)
  let navigate = useNavigate()
  return (
    <div>
        <input type="text" name='name' onChange={ (e) => {
            appState.dispatch({msg: "data", e})
        } } />
        <input type="text" name='email' onChange={ (e) => {
            appState.dispatch({msg: "data", e})
        } } />
        <button onClick={ async () => {
            await axios.put(`http://localhost:8080/api/emp?id=${id}`, appState.emp)
            appState.dispatch({msg:"reset"})
            console.log(appState.emp)
            navigate('/')
        }}>submit</button>
        <button onClick={()=>{
            navigate('/')
        }}>Back</button>
    </div>
  )
}

export default Update