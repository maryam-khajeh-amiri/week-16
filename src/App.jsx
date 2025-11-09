import City from "./components/City"
import Input from "./input"

import React, { useEffect, useState } from 'react'

import cities from "./cities.json"


function App() {
const [towns,setTowns]=useState([])
 const[search,setSearch]=useState("")


    useEffect(()=>{
         setTowns(cities)
        console.log(cities);

    },[])
        
    const handleChange =(val)=>{
      setSearch(val)
  const filtered=cities.filter((town)=>town.toLowerCase().includes(val.toLowerCase()))
  setTowns(filtered)
}


  return (
    <>
    <Input  towns={towns} setTowns={setTowns} search={search} handleChange={handleChange}  setSearch={setSearch}/>
    <City towns={towns} setTowns={setTowns} handleChange={handleChange}/>
    </>
  )
}

export default App
