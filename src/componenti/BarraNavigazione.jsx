import { Link } from 'react-router'
import CampoRicerca from './CampoRicerca'

const BarraNavigazione = () => (
  <header className="container-xl py-3 barra">
    <Link to="/" className="marchio">
      <img src="/icona.svg" alt="" width="34" height="34" /> Meteo
    </Link>
    <CampoRicerca />
  </header>
)

export default BarraNavigazione
