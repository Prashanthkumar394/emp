import React, { useContext, useEffect } from 'react'
import {Link, useNavigate} from 'react-router-dom'
import Create from './Create'
import { myContext } from './App'
import axios from 'axios'


const List = () => {

  let navigate = useNavigate()

  let appState = useContext(myContext)

  useEffect(() => {
    load()
  }, [])
  
  async function load() {
    let res = await axios.get("http://localhost:8080/api/emp")
    console.log(res.data)
    appState.dispatch({msg: "load", data: res.data})
  }

  return (
    <div>
      <button><Link to='/Create'>Add employee</Link></button>
      <table>
        <tr>
          <th>Emp No.</th>
          <th>Name</th>
          <th>Email</th>
          <th>Actions</th>
        </tr>
        { appState.emps.map((e) => {
          return <tr key={ e.eid }>
            <td>{ e.eid }</td>
            <td>{ e.name }</td>
            <td>{ e.email }</td>
            <td>
              <button onClick={ () => {
                navigate(`/Update/${e.eid}`)
              }
              }>update</button>
              <button onClick={ 
                async () => {
                  console.log(e.eid)
                  await axios.delete(`http://localhost:8080/api/emp/${e.eid}`)
                  load()
                }
               }>delete</button>
              <button onClick={ () => {
                navigate(`/View/${e.eid}`)
              }
              }>view</button>
            </td>
          </tr>
        }) }
      </table>
    </div>
  )
}

export default List