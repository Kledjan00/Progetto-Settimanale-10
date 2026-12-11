import { Alert } from 'react-bootstrap'
import { useParams } from 'react-router'
import { useMeteo } from '../hook/useMeteo'
import Caricamento from '../componenti/Caricamento'

const Dettaglio = () => {
  const { citta } = useParams()
  const { attuale, errore, caricamento } = useMeteo(citta)

  // se c'è un errore, l'avviso prende il posto dei dati
  if (errore) return <Alert variant="danger">{errore}</Alert>
  if (caricamento) return <Caricamento />

  return (
    <div className="vetro text-center">
      <h1>{attuale.name}</h1>
      <p className="display-3 mb-0">{Math.round(attuale.main.temp)}°</p>
      <p className="mb-0">{attuale.weather[0].description}</p>
    </div>
  )
}

export default Dettaglio
