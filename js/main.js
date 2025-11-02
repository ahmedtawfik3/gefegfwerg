var searchInput = document.getElementById("searchInput");
var searchBtn = document.getElementById("searchBtn");

var cityName = document.getElementById("city-name");

// day 1
var day1Name = document.getElementById("day1-name");
var day1Date = document.getElementById("day1-date");
var day1Temp = document.getElementById("day1-temp");
var day1Icon = document.getElementById("day1-icon");
var day1Condition = document.getElementById("day1-condition");
var day1Rain = document.getElementById("day1-rain");
var day1Wind = document.getElementById("day1-wind");
var day1Dir = document.getElementById("day1-dir");

// day 2
var day2Name = document.getElementById("day2-name");
var day2Icon = document.getElementById("day2-icon");
var day2Max = document.getElementById("day2-max");
var day2Min = document.getElementById("day2-min");
var day2Condition = document.getElementById("day2-condition");

// day 3
var day3Name = document.getElementById("day3-name");
var day3Icon = document.getElementById("day3-icon");
var day3Max = document.getElementById("day3-max");
var day3Min = document.getElementById("day3-min");
var day3Condition = document.getElementById("day3-condition");

var apiKey = "4bbd56667e504429bc3171212250211";

function getWeather(city) {
  fetch("https://api.weatherapi.com/v1/forecast.json?key=" + apiKey + "&q=" + city + "&days=3")
    .then(function (response) {
      return response.json();
    })
    .then(function (data) {
      updateWeather(data);
    })
    .catch(function (error) {
      console.log("Error fetching weather data:", error);
    });
}

function updateWeather(data) {
  cityName.textContent = data.location.name;

  var forecast = data.forecast.forecastday;

  // day 1
  var date1 = new Date(forecast[0].date);
  day1Name.textContent = date1.toLocaleDateString("en-US", { weekday: "long" });
  day1Date.textContent = date1.toLocaleDateString("en-US", { day: "numeric", month: "long" });
  day1Temp.textContent = forecast[0].day.avgtemp_c + "°C";
  day1Icon.src = "https:" + forecast[0].day.condition.icon;
  day1Condition.textContent = forecast[0].day.condition.text;
  day1Rain.textContent = forecast[0].day.daily_chance_of_rain + "%";
  day1Wind.textContent = data.current.wind_kph + "km/h";
  day1Dir.textContent = data.current.wind_dir;

  // day 2
  var date2 = new Date(forecast[1].date);
  day2Name.textContent = date2.toLocaleDateString("en-US", { weekday: "long" });
  day2Icon.src = "https:" + forecast[1].day.condition.icon;
  day2Max.textContent = forecast[1].day.maxtemp_c + "°C";
  day2Min.textContent = forecast[1].day.mintemp_c + "°C";
  day2Condition.textContent = forecast[1].day.condition.text;

  // day 3
  var date3 = new Date(forecast[2].date);
  day3Name.textContent = date3.toLocaleDateString("en-US", { weekday: "long" });
  day3Icon.src = "https:" + forecast[2].day.condition.icon;
  day3Max.textContent = forecast[2].day.maxtemp_c + "°C";
  day3Min.textContent = forecast[2].day.mintemp_c + "°C";
  day3Condition.textContent = forecast[2].day.condition.text;
}

searchBtn.addEventListener("click", function () {
  var city = searchInput.value.trim();
  if (city) {
    getWeather(city);
  }
});

getWeather("Cairo");
