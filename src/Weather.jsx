import InfoBox from "./InfoBox";
import Search from "./Search";
import{useState} from "react";
import "./Weather.css";
export default function Weather(){
    const [weatherInfo,setWeatherInfo]=useState({
         city:"Delhi",
    humidity: 52,
    temp: 290.77,
    tempMax: 290.77,
    tempMin: 290.77,
    weather: "haze"
    });

    let updateInfo=(info)=>{
        setWeatherInfo(info);
    }
    return(
    <div className="weather-container">
      <div className="css">  <h2>Weather App </h2></div> 
 <Search updateInfo={updateInfo}/>
        <InfoBox info={weatherInfo}/>
       
    </div>
    );
}