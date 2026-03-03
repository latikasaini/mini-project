
import "./Search.css";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import { useState } from "react";

export default function Search({updateInfo}) {
  let [city, setCity] = useState("");

  const API_URL = "https://api.openweathermap.org/data/2.5/weather";
  const API_KEY = "3fae1a463d1501e628631df5e5da1d94";

 
let getWeather = async () => {
  if (!city) return;

  let response = await fetch(
    `${API_URL}?q=${city}&appid=${API_KEY}&units=metric`
  );

  let jsonResponse = await response.json();
  console.log(jsonResponse);

  let result = {
    city: jsonResponse.name,
    temp: jsonResponse.main.temp,
    tempMin: jsonResponse.main.temp_min,
    tempMax: jsonResponse.main.temp_max,
    humidity: jsonResponse.main.humidity,
    weather: jsonResponse.weather[0].description,
    icon: jsonResponse.weather[0].icon
  };

  return result;
};

  // 
  let handleChange = (event) => {
  setCity(event.target.value);
};

let handleSubmit = async (event) => {
  event.preventDefault();
  let info = await getWeather(city);
  updateInfo(info);
  setCity("");
};


  return (
    <div className="search">
     
      <form className="bg" onSubmit={handleSubmit}>
        <TextField
          id="city"
          label="City Name"
          variant="outlined"
          required
          value={city}
          onChange={handleChange}
        />
        <br /><br /><br /><br />
        <Button variant="contained" type="submit">Search</Button>
      </form>
    </div>
  );
}
