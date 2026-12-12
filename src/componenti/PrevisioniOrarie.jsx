import Scheda from './Scheda'
import IconaMeteo from './IconaMeteo'
import { ora } from '../utili'

const PrevisioniOrarie = ({ lista, fuso }) => (
  <Scheda titolo="Prossime 24 ore">
    <div className="striscia">
      {lista.slice(0, 8).map((p) => (
        <div key={p.dt} className="ora">
          <div>{ora(p.dt, fuso)}</div>
          <IconaMeteo meteo={p.weather[0]} />
          <div className="fw-bold">{Math.round(p.main.temp)}°</div>
          <div className="pioggia">{Math.round(p.pop * 100)}%</div>
        </div>
      ))}
    </div>
  </Scheda>
)

export default PrevisioniOrarie
