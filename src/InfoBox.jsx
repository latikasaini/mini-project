

import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import "./InfoBox.css";

export default function InfoBox({info}) {
  // const INIT_URL="https://www.google.com/imgres?q=dusty%20image&imgurl=https%3A%2F%2Fmedia.istockphoto.com%2Fid%2F490991108%2Fphoto%2Fdesert-in-egypt.jpg%3Fs%3D612x612%26w%3D0%26k%3D20%26c%3DeeuKNwp49awc6cPbWKzp0tFvTh44H9vP1dy761eFAYo%3D&imgrefurl=https%3A%2F%2Fwww.istockphoto.com%2Fphotos%2Fdusty-landscape&docid=xw6JRSK3aZIEbM&tbnid=o83HyEtFuzaVdM&vet=12ahUKEwiPq6nhxM6SAxXvTmwGHa7KMG0QnPAOegQIJxAB..i&w=612&h=437&hcb=2&ved=2ahUKEwiPq6nhxM6SAxXvTmwGHa7KMG0QnPAOegQIJxAB";
  const imgByWeather = {
  haze: "https://images.unsplash.com/photo-1549880338-65ddcdfd017b",
  clear: "https://images.unsplash.com/photo-1502082553048-f009c37129b9",
  clouds: "https://images.unsplash.com/photo-1526318472351-c75fcf070305",
  rain: "https://images.unsplash.com/photo-1501696461400-91a8c2b2c0b1",
};
 
 const imageUrl = imgByWeather[info.weather] || imgByWeather.clear;
  return (<div>
    <Card  className="card"sx={{ maxWidth: 345 }}>
      <CardMedia
        sx={{ height: 140 }}
        image={imageUrl}
        title="green iguana"
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
         {info.city}
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}component={"span"}>

          <p>Temp: {info.temp}</p>
      <p>Humidity: {info.humidity}</p>
      <p>Max Temp: {info.tempMax}</p>
      <p>Min Temp: {info.tempMin}</p>
        </Typography>
      </CardContent>
      
    </Card>

  </div>
 
     
  );
}

          