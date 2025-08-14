const apiKey = "62ddcaf9358c47318e152633251308";
const cityName = document.getElementById("search-input");
import cloudy from "./img/cloudy.svg";
import sunny from "./img/clear-day.svg";
import lightRain from "./img/lightRainDay.svg";
import heavyRain from "./img/heavyRain.svg"
import thunderstorm from "./img/thunderstorm.svg"

async function getData() {
    const cityNameValue = cityName.value;
    const url = `http://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${cityNameValue}&aqi=no`;
    let response = await fetch(url);
    let data = await response.json();
    console.log(data.current);
    // let img = data.current.condition.icon;
    getTemp(data)
    showLocation(cityNameValue);
    getImg(data)
};

cityName.addEventListener("keydown", (e) => {
    if(e.key === "Enter") {
        getWeekDay()
        getData()
        
        cityName.value = ""
    }
});

function getImg(data) {
    const imgEl = document.getElementById("main-img");
    imgEl.classList.add("main__img");
    let code = data.current.condition.code
    switch (code) {
        case 1000:
            imgEl.src = sunny
        break;
        case 1006:
            imgEl.src = cloudy
        break;
        case 1183:
            imgEl.src = lightRain
        break;
        case 1195:
            imgEl.src = heavyRain
        break;
        case 1087:
            imgEl.src = thunderstorm
        break;
    }
};

function getTemp(data) {
    const temp = document.getElementById("temp");
    let tempData = data.current.temp_c;
    temp.innerHTML = "";
    temp.innerText = `${tempData} °C`;
};

function showLocation(city) {
    const mainLocation = document.getElementById("main-location");
    mainLocation.innerHTML = "";
    mainLocation.innerText = city.toUpperCase();
};

function getWeekDay() {
    const mainDay = document.getElementById("main-day")
    const today = new Date();
    const weekday = today.getUTCDay();

    switch (weekday) {
        case 0:
            mainDay.innerText = "Sunday"
        break;
        case 1:
            mainDay.innerText = "Monday"
        break;
        case 2:
            mainDay.innerText = "Tuesday"
        break;
        case 3:
            mainDay.innerText = "Wednesday"
        break;
        case 4:
            mainDay.innerText = "Thursday"
        break;
        case 5:
            mainDay.innerText = "Friday"
        break;
        case 6:
            mainDay.innerText = "Saturday"
        break;
    }
};
