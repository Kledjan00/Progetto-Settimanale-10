import Scheda from './Scheda'
import { ora } from '../utili'

// informazioni in più sul meteo di adesso
const Dettagli = ({ attuale }) => {
  const fuso = attuale.timezone

  const voci = [
    { nome: 'Percepita', valore: `${Math.round(attuale.main.feels_like)}°` },
    { nome: 'Umidità', valore: `${attuale.main.humidity}%` },
    // il vento arriva in metri al secondo, per 3.6 diventa km/h
    { nome: 'Vento', valore: `${Math.round(attuale.wind.speed * 3.6)} km/h` },
    { nome: 'Pressione', valore: `${attuale.main.pressure} hPa` },
    // la visibilità arriva in metri
    { nome: 'Visibilità', valore: `${Math.round(attuale.visibility / 1000)} km` },
    { nome: 'Nuvole', valore: `${attuale.clouds.all}%` },
    { nome: 'Alba', valore: ora(attuale.sys.sunrise, fuso) },
    { nome: 'Tramonto', valore: ora(attuale.sys.sunset, fuso) },
  ]

  return (
    <div className="elenco-dettagli">
      {voci.map((v) => (
        <div key={v.nome} className="colonna-dettaglio">
          <Scheda titolo={v.nome}>
            <p className="h4 mb-0">{v.valore}</p>
          </Scheda>
        </div>
      ))}
    </div>
  )
}

export default Dettagli
