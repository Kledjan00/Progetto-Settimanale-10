import { Link, Outlet } from 'react-router'

// l'intestazione resta fissa, l'Outlet cambia in base alla rotta
const Layout = () => (
  <>
    <header className="container-xl py-3">
      <Link to="/" className="marchio">
        <img src="/icona.svg" alt="" width="34" height="34" /> Meteo
      </Link>
    </header>
    <main className="container-xl pb-5">
      <Outlet />
    </main>
  </>
)

export default Layout
