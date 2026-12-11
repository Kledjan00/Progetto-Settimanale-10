import { Link } from 'react-router'

const NonTrovata = () => (
  <>
    <div className="sfondo" />
    <div className="vetro text-center py-5">
      <h1 className="display-1 fw-bold mb-0">404</h1>
      <p className="lead">Pagina non trovata: sorry...</p>
      <Link to="/" className="btn btn-light rounded-pill px-4">
        Torna al meteo
      </Link>
    </div>
  </>
)

export default NonTrovata
