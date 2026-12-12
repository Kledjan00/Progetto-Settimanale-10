import {
  WiCloud,
  WiCloudy,
  WiDayCloudy,
  WiDaySunny,
  WiFog,
  WiNightAltCloudy,
  WiNightClear,
  WiRain,
  WiShowers,
  WiSnow,
  WiThunderstorm,
} from 'react-icons/wi'

// a ogni codice icona di OpenWeather c'è un disegno (d =
// per il giorno, n per la notte)
const ICONE = {
  '01d': WiDaySunny,
  '01n': WiNightClear,
  '02d': WiDayCloudy,
  '02n': WiNightAltCloudy,
  '03': WiCloud,
  '04': WiCloudy,
  '09': WiShowers,
  10: WiRain,
  11: WiThunderstorm,
  13: WiSnow,
  50: WiFog,
}

const IconaMeteo = ({ meteo, grandezza = 40 }) => {
  // prima cerco il codice completo, poi solo il numero
  const Icona = ICONE[meteo.icon] || ICONE[meteo.icon.slice(0, 2)] || WiCloud

  return <Icona size={grandezza} title={meteo.description} />
}

export default IconaMeteo
