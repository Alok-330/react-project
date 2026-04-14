import React from 'react';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import "./InfoBox.css"



export default function InfoBox ({info}){
  const INIT_URL = "https://images.unsplash.com/photo-1444084316824-dc26d6657664?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"

  const Hot_URL= "https://images.unsplash.com/photo-1663075039775-c4c05356b8fe?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8aG90JTIwZGF5fGVufDB8fDB8fHww "
  const Cold_Url = "https://images.unsplash.com/photo-1672878201621-bd683b88498b?q=80&w=1332&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D "
  const RAIN_URL = " https://unsplash.com/photos/person-in-yellow-jacket-walking-on-sidewalk-during-daytime-_40c6BFPCcA"
  
  

  return(
    <div className="Infobox">
      
      

      <div className='cardContainer'>
        <Card sx={{ maxWidth: 345 }}>
          <CardMedia
            sx={{ height: 140 }} 
            image={info.humidity > 80 ? RAIN_URL : info.temp > 288 ? Hot_URL :Cold_Url}
            title="green iguana"
          />
          <CardContent>
            <Typography gutterBottom variant="h5" component="div">
              {info.city}
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              
              

              Temperature = {(info.temp - 273.15).toFixed(2)}°C <br />
              Humidity = {info.humidity}% <br />
              Temperature Min = {(info.tempMin - 273.15).toFixed(2)}°C <br />
              Temperature Max = {(info.tempMax - 273.15).toFixed(2)}°C <br />
              Weather: <i>{info.Weather}</i> <br />
              Feels Like = {(info.feelsLike - 273.15).toFixed(2)}°C
            </Typography>
          </CardContent>
          
          
        </Card>
      </div>  
      
    </div>
  )
}