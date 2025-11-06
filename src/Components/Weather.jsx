import React, { useEffect, useRef } from 'react'
import { useState } from "react";
import './Weather.css'
import Search from "../assets/search.png";
import Clear from "../assets/clear.png";
import Cloud from "../assets/cloud.png";
import Drizzle from "../assets/drizzle.png";
import Humidity from "../assets/humidity.png";
import Rain from "../assets/rain.png";
import Snow from "../assets/snow.png";
import Wind from "../assets/wind.png";




const Weather = () => {
    const inputref = useRef()

    const [weatherdata, setweatherdata] = useState(false);

    const allIcons={
    '01d': Clear,
    '01n': Clear,
    '02d': Drizzle,
    '02n': Drizzle,
    '03d': Cloud,
    '03n': Cloud,
    '04d':Cloud,
    '04n':Cloud,
    '09d':Rain,
    '10d':Rain,
    '10n':Rain,
    '09n':Rain,
    '13d':Snow,
    '13n':Snow
    }

    const search = async (city)=>{
            if (city==='') {
                alert('Enter the city/country name')
                return;
    }
        try {
            const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=cb1f35dadbd8826b7de7a1fa11ad269f`;
            
            const response = await fetch(url);
            const data = await response.json();
            console.log(data);
            if (!response.ok) {
                alert(data.message)                
            }
            const icons = allIcons [data.weather[0].icon] || Clear
             setweatherdata({
                temprature:Math.floor(data.main.temp),
                humidity: data.main.humidity,
                windspeed: data.wind.speed,
                location: data.name ,
                icon: icons
             })
        } catch (error) {
            setweatherdata(false)
            console.error('Location not found')
        }
    }
    useEffect(()=>{
        search("Lahore");
    },[])

    return (
        <div className='weather'>
            <div className="search">
                <input ref={inputref} type="search" placeholder='Search here'  />
                <img src={Search} alt="" onClick={()=>search(inputref.current.value)}  />
            </div>
            {weatherdata?<>
                 <img src={weatherdata.icon} alt="" className='weather-img' />
            <p className='temp'>{weatherdata.temprature}°C</p>
            <p className='location'>{weatherdata.location}</p>
            <div className="weather-data">
                <div className="col">
                    <img src={Humidity} alt="" />
                    <div>
                        <p>{weatherdata.humidity} %</p>
                        <span>Humidity</span>
                    </div>
                </div>
                <div className="col">
                    <img src={Wind} alt="" />
                    <div>
                        <p>{weatherdata.windspeed} Km/h</p>
                        <span>Wind Speed</span>
                    </div>
                </div>
            </div>
            </>:<></>}
           
        </div>
    )
}

export default Weather
