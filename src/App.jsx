import { useState } from 'react'
import { Route, Routes } from 'react-router'
import Layout from './componenti/Layout'
import Home from './pagine/Home'
import Dettaglio from './pagine/Dettaglio'
import NonTrovata from './pagine/NonTrovata'
import { PREFERITI_FISSI } from './config'

const App = () => {
  // le città aggiunte dall'utente: restano finché non si ricarica la pagina
  const [aggiunte, setAggiunte] = useState([])
  const preferiti = [...PREFERITI_FISSI, ...aggiunte]

  const aggiungi = (citta) => setAggiunte([...aggiunte, citta])
  const togli = (citta) => setAggiunte(aggiunte.filter((c) => c !== citta))

  return (
    <Routes>
      <Route element={<Layout preferiti={preferiti} />}>
        <Route index element={<Home preferiti={preferiti} />} />
        <Route
          path="meteo/:citta"
          element={<Dettaglio preferiti={preferiti} aggiungi={aggiungi} togli={togli} />}
        />
        <Route path="*" element={<NonTrovata />} />
      </Route>
    </Routes>
  )
}

export default App
