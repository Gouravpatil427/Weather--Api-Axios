import axios from 'axios'
import React, { useState } from 'react'
import "./App.css"

export default function App() {

  let[getData,setGetData]=useState(null)
  let[getInputData,setGetInputData]=useState("")

  async function getapi(city){
    let apikey="1854a1ed13dd53166f48a6713cf908e7"
  
    let responsh =await axios.get(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apikey}&units=metric`)
    console.log(responsh.data.main)
    setGetData(responsh.data.main)
  }

  // getapi("indore")

  function collapi(){
       getapi(getInputData)
      
  }

  function hendalKey(obj){
      obj.key === "Enter" && getapi(getInputData)
      // console.log(obj.key)
  }

  function inputData(obj){
          // console.log(obj.target.value)
          setGetInputData(obj.target.value)
  }


  return (
    <div className='main'>
      <section className='section'>
         <div className='inputbox'>
          <input type="text" placeholder='Search' 
          // value={setGetInputData}
          onKeyDown={hendalKey}
          onChange={inputData}
          />
          <button onClick={collapi}>Search</button>
         </div>
         <div className="weatherdata">
            {
              getData
              ?<div className='cart'>
                 <div className="firstdiv">
                     
                  
                   <p>Temp: {getData.temp}%</p>
                   <h2>{getInputData}</h2>
                   
                   
                 </div>
                 <div className='lastdiv'>
                  <p className='lastPteda'>Humidity: {getData.humidity}</p>
                  <p className='lastPteda'>Feels Like: {getData.feels_like}</p>
                  
                 </div>
              </div>
              :<p>No Data</p>
            }
         </div>

      </section>
    </div>
  )
}
