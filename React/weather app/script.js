const apiKey = "659a6c8a21e7deb923cbbb7c0513ce93";
//const url = 'https://api.openweathermap.org/data/2.5/weather?q={city name}&appid={API key}'
const inputEle = document.querySelector("#city-name");
const btnEle = document.querySelector("#btn");
const temprature = document.querySelector('.temp');
const description = document.querySelector('.desc');
const feelEle = document.getElementById('feel');
const humidityEle = document.getElementById('humidity');
const windEle = document.getElementById('wind')

btnEle.addEventListener("click", (e) => {
  e.preventDefault();
  const city = inputEle.value;
  getWeatherData();

  async function getWeatherData() {
    try{
        const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}`
      );

      const data = await response.json();
      console.log(data);

      temprature.innerText= `${Math.floor(data.main.temp)-273}`;
      description.innerText = data.weather[0].main;
      feelEle.innerText = `${Math.floor(data.main.feels_like)-273}`;
      humidityEle.innerText = data.main.humidity;
      windEle.innerText = data.wind.speed;
    }catch(e){
        console.log("Error: "+e);
    }
  }
});
