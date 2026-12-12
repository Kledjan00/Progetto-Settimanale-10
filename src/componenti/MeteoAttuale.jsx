import IconaMeteo from './IconaMeteo'

// riquadro grande con il meteo di adesso
const MeteoAttuale = ({ attuale }) => (
  <div className="vetro text-center">
    <h1>
      {attuale.name}, {attuale.sys.country}
    </h1>
    <IconaMeteo meteo={attuale.weather[0]} grandezza={110} />
    <p className="temperatura">{Math.round(attuale.main.temp)}°</p>
    <p className="descrizione">{attuale.weather[0].description}</p>
  </div>
)

export default MeteoAttuale
