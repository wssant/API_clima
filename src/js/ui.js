export function displayWeather(data) {
  const result = document.getElementById("result");

  if (data.error) {
    result.textContent = `❌ ${data.error}`;
  } else {
    result.innerHTML = `
      <h2>${data.city}</h2>
      <p>🌡️ ${data.temperature}°C</p>
    `;
    
  }
}
