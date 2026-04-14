
import SearchBox from "./SearchBox"
import InfoBox from "./InfoBox.jsx"
import { useState } from "react"

export default function WeatherApp(){
  const[WeatherInfo, setWeatherInfo] = useState({
    city: "delhi",
    Weather: "broken clouds",
    feelsLike: 301.41,
    humidity: 14,
    temp: 303.31,
    tempMax: 303.31,
    tempMin: 303.31,
  });

  let updateinfo = (newinfo)=>{
    setWeatherInfo(newinfo);
  }




  return(
    <div style={{textAlign:"center"}}>
      <h2>Weather App by delta</h2>
      <SearchBox updateinfo = {updateinfo}/>
      <InfoBox info={WeatherInfo}/>
      
    </div>
  )
}