import { useParams } from 'react-router'

const Dettaglio = () => {
  // il nome della città arriva dall'indirizzo
  const { citta } = useParams()

  return (
    <div className="vetro text-center">
      <h1>{citta}</h1>
      <p className="mb-0 tenue">Qui arriverà il meteo.</p>
    </div>
  )
}

export default Dettaglio
