const search = document.getElementById("weatherButton");
const input = document.getElementById("cityInput");
search.addEventListener('click',async ()=>{
    const city = input.value;
    if(city=="")
        return;
    const response = await fetch(`http://api.weatherapi.com/v1/current.json?key=50076f4b2fa74e4085b75525261910&q=${city}&aqi=no`)
    const data = await response.json();

    const p = document.querySelector('p');
    p.textContent = `Temperatur of ${city} is ${data.current.temp_c} and weather forecast is ${data.current.condition.text}`;

})