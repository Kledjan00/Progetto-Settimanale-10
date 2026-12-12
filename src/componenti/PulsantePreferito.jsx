import { Button } from 'react-bootstrap'
import { FaRegStar, FaStar } from 'react-icons/fa'
import { PREFERITI_FISSI } from '../config'

// bottone per aggiungere o togliere la città dai preferiti
const PulsantePreferito = ({ citta, preferiti, aggiungi, togli }) => {
  // le città fisse non si possono togliere, quindi niente bottone
  if (PREFERITI_FISSI.includes(citta)) return null

  const salvata = preferiti.includes(citta)

  return (
    <Button
      variant={salvata ? 'light' : 'outline-light'}
      className="rounded-pill px-4 mt-3"
      onClick={() => (salvata ? togli(citta) : aggiungi(citta))}
    >
      {salvata ? <FaStar /> : <FaRegStar />} {salvata ? 'Togli dai preferiti' : 'Aggiungi ai preferiti'}
    </Button>
  )
}

export default PulsantePreferito
