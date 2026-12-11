const API_URL = 'https://api.openweathermap.org/data/2.5/'

// tipo: quale dato chiedere a OpenWeather e
// weather: il meteo di adesso invece forecast: le previsioni dei prossimi giorni
export const urlMeteo = (tipo, citta) => {
  const parametri = new URLSearchParams({
    q: citta,
    appid: import.meta.env.VITE_OPENWEATHER_KEY,
    units: 'metric',
    lang: 'it',
  })
  return `${API_URL}${tipo}?${parametri}`
}

// le città preferite sempre presenti
export const PREFERITI_FISSI = ['Roma', 'Milano', 'Firenze', 'Napoli']
