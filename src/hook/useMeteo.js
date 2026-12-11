import { useEffect, useState } from 'react'
import { urlMeteo } from '../config'

// scarica weather o forecast e controlla gli errori
const scarica = async (tipo, citta, signal) => {
  if (!import.meta.env.VITE_OPENWEATHER_KEY) {
    throw new Error('Manca la chiave API: scrivila nel file .env e riavvia npm run dev.')
  }
  const risposta = await fetch(urlMeteo(tipo, citta), { signal })

  if (risposta.status === 404) throw new Error(`Città non trovata: "${citta}"`)
  if (risposta.status === 401) throw new Error('Chiave API non valida o non ancora attiva.')
  if (!risposta.ok) throw new Error(`Errore del servizio meteo (${risposta.status}).`)

  return risposta.json()
}

// conPrevisioni: false per le schede della home, che mostrano solo il meteo di adesso
export const useMeteo = (citta, conPrevisioni = true) => {
  const [attuale, setAttuale] = useState(null)
  const [previsioni, setPrevisioni] = useState(null)
  const [errore, setErrore] = useState('')

  useEffect(() => {
    const controller = new AbortController()

    const carica = async () => {
      setAttuale(null)
      setPrevisioni(null)
      setErrore('')
      try {
        const adesso = await scarica('weather', citta, controller.signal)
        if (conPrevisioni) {
          setPrevisioni(await scarica('forecast', citta, controller.signal))
        }
        setAttuale(adesso)
      } catch (err) {
        if (err.name === 'AbortError') return
        // TypeError è l'errore di fetch quando non c'è rete
        setErrore(err.name === 'TypeError' ? 'Connessione assente, riprova.' : err.message)
      }
    }

    carica()
    // se cambio città prima della risposta, annullo la richiesta fatta prima dall'utente idiota
    return () => controller.abort()
  }, [citta, conPrevisioni])

  const caricamento = !attuale && !errore

  return { attuale, previsioni, errore, caricamento }
}
