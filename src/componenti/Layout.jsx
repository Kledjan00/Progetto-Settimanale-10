import { Outlet } from 'react-router'
import BarraNavigazione from './BarraNavigazione'
import Preferiti from './Preferiti'

// barra e preferiti restano fissi, l'Outlet cambia in base alla rotta
const Layout = ({ preferiti }) => (
  <>
    <BarraNavigazione />
    <div className="container-xl pb-5">
      <Preferiti preferiti={preferiti} />
      <main>
        <Outlet />
      </main>
    </div>
  </>
)

export default Layout
