import { Alert } from 'react-bootstrap'
import { useParams } from 'react-router'
import { useMeteo } from '../hook/useMeteo'
import { raggruppaGiorni } from '../utili'
import Caricamento from '../componenti/Caricamento'
import PrevisioniOrarie from '../componenti/PrevisioniOrarie'
import PrevisioniGiorni from '../componenti/PrevisioniGiorni'

const Dettaglio = () => {
  const { citta } = useParams()
  const { attuale, previsioni, errore, caricamento } = useMeteo(citta)

  // se c'è un errore, l'avviso prende il posto dei dati
  if (errore) return <Alert variant="danger">{errore}</Alert>
  if (caricamento || !previsioni) return <Caricamento />

  const fuso = attuale.timezone
  const lista = previsioni.list
  const giorni = raggruppaGiorni(lista, fuso).slice(0, 5)

  return (
    <>
      <div className="vetro text-center">
        <h1>{attuale.name}</h1>
        <p className="display-3 mb-0">{Math.round(attuale.main.temp)}°</p>
        <p className="mb-0">{attuale.weather[0].description}</p>
      </div>
      <PrevisioniOrarie lista={lista} fuso={fuso} />
      <PrevisioniGiorni giorni={giorni} fuso={fuso} />
    </>
  )
}

export default Dettaglio
