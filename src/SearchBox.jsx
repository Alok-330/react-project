import TextField from '@mui/material/TextField';

import Button from '@mui/material/Button';
import "./SearchBox.css"
import { useState } from 'react';



export default function SearchBox({updateinfo}){
  let [city, setCity] = useState("");
  let[error, seterror] = useState(false);

  const API_Url= "https://api.openweathermap.org/data/2.5/weather";
  const API_KEY = "d3e21a362eeedba73fbd40fe4cdeb9e0";

  let getWeatherInfo = async()=>{
    try{
        let responce= await fetch(`${API_Url}?q=${city }&appid=${API_KEY}&units="metric`);
        let jsonResponse = await responce.json();
        // console.log(jsonResponse);

        let result = {
          city: city,
          temp:  jsonResponse.main.temp,
          tempMin: jsonResponse.main.temp_min,
          tempMax: jsonResponse.main.temp_max,
          humidity:jsonResponse.main.humidity,
          feelsLike: jsonResponse.main.feels_like,
          Weather : jsonResponse.weather[0].description

        }
        console.log(result);
        return result;
      }
      catch(err){
        
        throw err;
      }
    
  }
  
  
  
  

  let handleChange = (evt)=>{
      setCity(evt.target.value);
  }

  let handleSubmit = async (event)=>{
    try{
       event.preventDefault();
     
     console.log(city);
     setCity("h");
     let newinfo = await getWeatherInfo();
     updateinfo(newinfo);
    } catch(err){
      seterror(true);
    }
     
     
  }

  
  return (
    <div className='searchbox'>
      
      
      <form onSubmit={handleSubmit}>
        <TextField id="city" label="city name" variant="outlined" required  value={city}onChange={handleChange} />
        <br></br>
        <br></br>
        <Button variant="contained" type='submit'>search</Button>
        {error && <p>no such place in our Api</p>}
      </form>
       
    </div>
  )
}