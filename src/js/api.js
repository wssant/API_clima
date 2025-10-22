export async function getWeather(city) {
  try {
    // 1️⃣ Buscar coordenadas da cidade
    const geoRes = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`
    );
    const geoData = await geoRes.json();

    if (!geoData.results || geoData.results.length === 0) {
      return { error: "Cidade não encontrada." };
    }

    const { latitude, longitude, name, country } = geoData.results[0];

    // 2️⃣ Buscar o clima atual
    const weatherRes = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`
    );
    const weatherData = await weatherRes.json();

    return {
      city: `${name}, ${country}`,
      temperature: weatherData.current_weather.temperature,
    };
  } catch (err) {
    return { error: "Erro ao buscar dados." };
  }
}
