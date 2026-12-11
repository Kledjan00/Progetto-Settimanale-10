import { Link } from 'react-router'

const Home = () => (
  <>
    <h1 className="h3 mt-2">Che tempo fa?</h1>
    <p className="tenue">Prova la rotta del dettaglio.</p>
    <Link to="/meteo/Roma" className="btn btn-light rounded-pill px-4">
      Meteo di Roma
    </Link>
  </>
)

export default Home
