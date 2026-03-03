import React, { useContext, useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { myContext } from './App'
import axios from 'axios'

const View = () => {
  let { id } = useParams()
  let [state, setState] = useState([])

  let navigate = useNavigate()
  
  useEffect(() => {
    async function xyz() {
        let res = await axios.get("http://localhost:8080/api/emp")
        setState(res.data)
    }
    xyz()
  }, [])
  console.log(state)
  let [emp] = state.filter(e => e.eid==id)
  if(!emp) return <div>loading...</div>
  return (
    <div>
        <h1>{emp.name}</h1>
        <h1>{emp.email}</h1>
        <button onClick={()=> {
            navigate("/")
        }}>Back</button>
    </div>
  )
}

export default View