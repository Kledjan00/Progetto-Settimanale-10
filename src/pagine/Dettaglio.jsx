import { useEffect } from 'react'
import { Alert } from 'react-bootstrap'
import { useParams } from 'react-router'
import { useMeteo } from '../hook/useMeteo'
import { raggruppaGiorni, temaMeteo } from '../utili'
import Caricamento from '../componenti/Caricamento'
import MeteoAttuale from '../componenti/MeteoAttuale'
import PrevisioniOrarie from '../componenti/PrevisioniOrarie'
import PrevisioniGiorni from '../componenti/PrevisioniGiorni'
import GraficoTemperatura from '../componenti/GraficoTemperatura'
import Dettagli from '../componenti/Dettagli'
import PulsantePreferito from '../componenti/PulsantePreferito'

const Dettaglio = ({ preferiti, aggiungi, togli }) => {
  const { citta } = useParams()
  const { attuale, previsioni, errore, caricamento } = useMeteo(citta)

  // lacittà compare anche nel titolo del browser
  useEffect(() => {
    if (!attuale) return
    document.title = `${attuale.name} - Meteo`
    // quando esco dalla pagina rimetto il titolo di prima
    return () => {
      document.title = 'Meteo'
    }
  }, [attuale])

  // se c'è un errore, l'avviso prende il posto dei dati
  if (errore) return <Alert variant="danger">{errore}</Alert>
  if (caricamento || !previsioni) return <Caricamento />

  const fuso = attuale.timezone
  const lista = previsioni.list
  const giorni = raggruppaGiorni(lista, fuso).slice(0, 5)
  const tema = temaMeteo(attuale.weather[0])

  return (
    <div className={tema}>
      <div className={`sfondo ${tema}`} />
      <MeteoAttuale attuale={attuale}>
        <PulsantePreferito citta={attuale.name} preferiti={preferiti} aggiungi={aggiungi} togli={togli} />
      </MeteoAttuale>
      <PrevisioniOrarie lista={lista} fuso={fuso} />
      <GraficoTemperatura lista={lista} fuso={fuso} />
      <PrevisioniGiorni giorni={giorni} fuso={fuso} />
      <Dettagli attuale={attuale} />
    </div>
  )
}

export default Dettaglio
