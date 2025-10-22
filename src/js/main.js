import { getWeatherByCity } from "./api.js";

const form = document.getElementById("weather-form");
const resultDiv = document.getElementById("result");

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const city = document.getElementById("city").value.trim();
  if (!city) return;

  const data = await getWeatherByCity(city);
  if (!data) {
    resultDiv.innerHTML = "<p>Cidade não encontrada.</p>";
    return;
  }

  resultDiv.innerHTML = `
    <h2>${city}</h2>
    <p>🌡️ ${data.temp}°C</p>
    <p>💨 Vento: ${data.wind} km/h</p>
  `;
});

// ==== CLIMAS DAS CAPITAIS ====

const capitals = [
  { id: "SP", name: "São Paulo" },
  { id: "RJ", name: "Rio de Janeiro" },
  { id: "SSA", name: "Salvador" },
  { id: "CWB", name: "Curitiba" },
  { id: "BSB", name: "Brasília" },
];

async function updateCapitalsWeather() {
  for (const { id, name } of capitals) {
    const data = await getWeatherByCity(name);
    const card = document.getElementById(id);

    if (data && card) {
      card.querySelector(".temp").textContent = `Temperatura: ${data.temp}°C`;
      card.querySelector(".wind").textContent = `Vento: ${data.wind} km/h`;
    }
  }
}

// Atualiza ao carregar a página
updateCapitalsWeather();
