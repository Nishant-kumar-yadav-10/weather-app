import { useState } from 'react'
import './App.css'

function App() {
  const[city,setCity]=useState("")
  const[weather,setWeather]=useState(null)

const Api_Key="14e17f7330d5b0cc8e3379d543065a9f"
async function getWeather(){
  const res=await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${Api_Key}&units=metric`
    );
    const data=await res.json();
    console.log(data)
    setWeather(data)
}
  return (
    <>
    <input type="text" placeholder='type city' onChange={(e)=>setCity(e.target.value)}></input>
    <button onClick={getWeather}>search</button>
    <h2>{weather ? weather.name : "City not found"}</h2>
    <h2>{weather? weather.main.temp:"not found"}</h2>
  </>)}

export default App
