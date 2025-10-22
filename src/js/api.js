const BASE_URL = "https://api.open-meteo.com/v1/forecast";
const GEOCODE_URL = "https://geocoding-api.open-meteo.com/v1/search";

// Função para obter latitude e longitude da cidade
async function getCoordinates(city) {
  const res = await fetch(`${GEOCODE_URL}?name=${encodeURIComponent(city)}&count=1&language=pt&format=json`);
  const data = await res.json();
  if (!data.results || data.results.length === 0) return null;

  const { latitude, longitude } = data.results[0];
  return { latitude, longitude };
}

// Função para obter clima pela cidade
export async function getWeatherByCity(city) {
  const coords = await getCoordinates(city);
  if (!coords) return null;

  const { latitude, longitude } = coords;

  const res = await fetch(
    `${BASE_URL}?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,wind_speed_10m&timezone=auto`
  );

  const data = await res.json();
  if (!data.current) return null;

  return {
    temp: data.current.temperature_2m,
    wind: data.current.wind_speed_10m,
  };
}
