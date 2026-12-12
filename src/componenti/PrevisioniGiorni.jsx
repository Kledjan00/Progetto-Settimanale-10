import { useState } from 'react'
import Scheda from './Scheda'
import IconaMeteo from './IconaMeteo'
import { chiaveGiorno, nomeGiorno } from '../utili'

const PrevisioniGiorni = ({ giorni, fuso }) => {
  const [adesso] = useState(() => Math.floor(Date.now() / 1000))
  // la barra di ogni giorno è in proporzione alla minima e massima di tutta la settimana
  const minima = Math.min(...giorni.map((g) => g.min))
  const massima = Math.max(...giorni.map((g) => g.max))
  const ampiezza = massima - minima || 1
  const oggi = chiaveGiorno(adesso, fuso)

  return (
    <Scheda titolo="Prossimi giorni">
      {giorni.map((g) => (
        <div key={g.giorno} className="riga-giorno">
          <span className="nome">{g.giorno === oggi ? 'Oggi' : nomeGiorno(g.dt, fuso)}</span>
          <span className="icona">
            <IconaMeteo meteo={g.meteo} grandezza={34} />
          </span>
          <span className="pioggia">{Math.round(g.pioggia * 100)}%</span>
          <span className="grado tenue">{Math.round(g.min)}°</span>
          <span className="binario">
            <span
              className="intervallo"
              style={{
                marginLeft: `${((g.min - minima) / ampiezza) * 100}%`,
                width: `${((g.max - g.min) / ampiezza) * 100}%`,
              }}
            />
          </span>
          <span className="grado">{Math.round(g.max)}°</span>
        </div>
      ))}
    </Scheda>
  )
}

export default PrevisioniGiorni
