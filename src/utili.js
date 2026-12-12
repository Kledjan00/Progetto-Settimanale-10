// L'API dà gli orari in secondi, UTC, e il fuso della città.
// Sommandoli e leggendo la data in UTC si ottiene l'ora locale di quella città.
export const dataLocale = (secondi, fuso) => new Date((secondi + fuso) * 1000)

export const ora = (secondi, fuso) =>
  dataLocale(secondi, fuso).toLocaleTimeString('it-IT', {
    hour: '2-digit',
    minute: '2-digit',
    timeZone: 'UTC',
  })

// la data 2026-12-11: serve per capire a che giorno è una previsione
export const chiaveGiorno = (secondi, fuso) => dataLocale(secondi, fuso).toISOString().slice(0, 10)

export const nomeGiorno = (secondi, fuso) =>
  dataLocale(secondi, fuso).toLocaleDateString('it-IT', {
    weekday: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  })

// raggruppa le previsioni in giorni con minima e massima
export const raggruppaGiorni = (lista, fuso) => {
  const chiavi = lista.map((p) => chiaveGiorno(p.dt, fuso))
  // tiene ogni giorno una volta sola
  const giorni = chiavi.filter((c, i) => chiavi.indexOf(c) === i)

  return giorni.map((giorno) => {
    const ore = lista.filter((p) => chiaveGiorno(p.dt, fuso) === giorno)
    // per l'icona usa la previsione di mezzogiorno o la prima disponibile
    const centrale = ore.find((p) => dataLocale(p.dt, fuso).getUTCHours() >= 12) || ore[0]

    return {
      giorno,
      dt: centrale.dt,
      meteo: centrale.weather[0],
      min: Math.min(...ore.map((p) => p.main.temp_min)),
      max: Math.max(...ore.map((p) => p.main.temp_max)),
      pioggia: Math.max(...ore.map((p) => p.pop)),
    }
  })
}

// sceglgo la classe dello sfondo guardando il codice icona
export const temaMeteo = (meteo) => {
  const numero = meteo.icon.slice(0, 2)

  if (numero === '11') return 'temporale'
  if (numero === '09' || numero === '10') return 'pioggia-sfondo'
  if (numero === '13') return 'neve'
  if (numero === '50') return 'nebbia'
  if (meteo.icon.endsWith('n')) return 'notte'
  if (numero === '01' || numero === '02') return 'sole'
  return 'nuvole'
}
