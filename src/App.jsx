import { Route, Routes } from 'react-router'
import Layout from './componenti/Layout'
import Home from './pagine/Home'
import Dettaglio from './pagine/Dettaglio'
import NonTrovata from './pagine/NonTrovata'

const App = () => (
  <Routes>
    <Route element={<Layout />}>
      <Route index element={<Home />} />
      <Route path="meteo/:citta" element={<Dettaglio />} />
      <Route path="*" element={<NonTrovata />} />
    </Route>
  </Routes>
)

export default App
