import { NavLink } from 'react-router'

const Preferiti = ({ preferiti }) => (
  <nav className="preferiti mb-3" aria-label="Città preferite">
    {preferiti.map((citta) => (
      // NavLink aggiunge la classe active alla città aperta
      <NavLink key={citta} to={`/meteo/${encodeURIComponent(citta)}`} className="pillola">
        {citta}
      </NavLink>
    ))}
  </nav>
)

export default Preferiti
