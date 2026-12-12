import { Route, Routes } from 'react-router'
import Layout from './componenti/Layout'
import Home from './pagine/Home'
import Dettaglio from './pagine/Dettaglio'
import NonTrovata from './pagine/NonTrovata'
import { PREFERITI_FISSI } from './config'

const App = () => (
  <Routes>
    <Route element={<Layout preferiti={PREFERITI_FISSI} />}>
      <Route index element={<Home preferiti={PREFERITI_FISSI} />} />
      <Route path="meteo/:citta" element={<Dettaglio />} />
      <Route path="*" element={<NonTrovata />} />
    </Route>
  </Routes>
)

export default App
