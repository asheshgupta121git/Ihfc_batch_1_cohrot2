let city = "daman";
let api = 'https://api.openweathermap.org/data/2.5/weather?q='+city+'&appid=9be6a0cdf7b231ec1af2119459850ad5'


fetch(api)
.then(response => response.json())
.then(data =>{
    console.log(data);
    console.log(data.weather[0].description);
    console.log(data.main.temp);
    console.log(data.name);

})
.catch(error =>{
    console.error(error);

    
})

/*
{
    "coord": {
        "lon": 73.8553,
        "lat": 18.5196
    },
    "weather": [
        {
            "id": 804,
            "main": "Clouds",
            "description": "overcast clouds",
            "icon": "04d"
        }
    ],
    "base": "stations",
    "main": {
        "temp": 301.15,
        "feels_like": 303.82,
        "temp_min": 301.15,
        "temp_max": 301.15,
        "pressure": 1008,
        "humidity": 70,
        "sea_level": 1008,
        "grnd_level": 937
    },
    "visibility": 10000,
    "wind": {
        "speed": 4.93,
        "deg": 117,
        "gust": 7.9
    },
    "clouds": {
        "all": 93
    },
    "dt": 1761288785,
    "sys": {
        "type": 2,
        "id": 2104163,
        "country": "IN",
        "sunrise": 1761267662,
        "sunset": 1761309376
    },
    "timezone": 19800,
    "id": 1259229,
    "name": "Pune",
    "cod": 200
}

*/