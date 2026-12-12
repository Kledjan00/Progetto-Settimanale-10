import { Link } from 'react-router'
import { useMeteo } from '../hook/useMeteo'
import IconaMeteo from './IconaMeteo'

// scheda della home con il meteo di adesso di una città
const SchedaCitta = ({ citta }) => {
  // false perché qui le previsioni non servono
  const { attuale, errore, caricamento } = useMeteo(citta, false)

  return (
    <div className="colonna-citta">
      <Link to={`/meteo/${encodeURIComponent(citta)}`} className="vetro scheda-citta">
        <h2 className="h5">{citta}</h2>
        {caricamento && <p className="tenue mb-0">Caricamento...</p>}
        {errore && <p className="small mb-0">{errore}</p>}
        {attuale && (
          <>
            <IconaMeteo meteo={attuale.weather[0]} grandezza={60} />
            <p className="h2 mb-0">{Math.round(attuale.main.temp)}°</p>
            <p className="tenue mb-0">{attuale.weather[0].description}</p>
          </>
        )}
      </Link>
    </div>
  )
}

export default SchedaCitta
