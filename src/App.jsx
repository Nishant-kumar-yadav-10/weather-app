import { useState } from 'react'
import axios from 'axios'
import './App.css'

function App() {
  const[city,setCity]=useState("")
  const[weather,setWeather]=useState(null)
  const[error,setError]=useState("")

const Api_Key="14e17f7330d5b0cc8e3379d543065a9f"

async function getWeather(){
  try{
    setError("")
  const response=await axios.get(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${Api_Key}&units=metric`)
setWeather(response.data);
} catch(error){
  console.log(error)

  setWeather(null)
  setError("city is not found")
}}

  return (
    <>
    <input type="text" placeholder='type city' onChange={(e)=>setCity(e.target.value)}></input>
    <button onClick={getWeather}>search</button>
    {error && <h2>{error}</h2>}
    {weather &&(<>
    <h2>{weather.name}</h2>
    <h2>{weather.main.temp}</h2>
    </>)}
  </>)}

export default App
