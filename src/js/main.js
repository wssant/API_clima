import { getWeather } from "./api.js";
import { displayWeather } from "./ui.js";

const form = document.getElementById("weather-form");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const city = document.getElementById("city").value.trim();
  if (!city) return;

  const data = await getWeather(city);
  displayWeather(data);
});

