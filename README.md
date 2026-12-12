# App Meteo

Week Project della settimana 10 del corso Full Stack di Epicode: un'applicazione React per controllare il meteo delle città di tutto il mondo, con i dati di [OpenWeatherMap]

## La consegna

- L'utente sceglie una città e riceve le informazioni sul tempo.
- Scelta la città, viene portato in una pagina di dettaglio con il meteo attuale, la temperatura e i prossimi giorni.
- Libertà totale sull'interfaccia.

## Cosa ho fatto in più

Oltre a quello che chiedeva la consegna ho aggiunto:

- **Città preferite**: Roma, Milano, Firenze e Napoli sono sempre presenti, e dalla pagina di una città se ne possono aggiungere o togliere altre.
- **Home con le anteprime**: una scheda per ogni preferita, con il meteo di adesso.
- **Prossime 24 ore**: una striscia da scorrere, con un dato ogni 3 ore e la probabilità di pioggia.
- **Barre minima e massima**: nei prossimi giorni ogni barra è in proporzione alle temperature di tutto il periodo.
- **Grafico della temperatura**, fatto con Recharts.
- **Dettagli extra**: temperatura percepita, umidità, vento, pressione, visibilità, nuvole, alba e tramonto.
- **Sfondo che cambia con il meteo**: sole, nuvole, pioggia, temporale, neve, nebbia e notte.
- **Icone del meteo** diverse per il giorno e per la notte.
- **Orari della città cercata**, calcolati con il suo fuso orario.
- **Gestione degli errori**: città non trovata, chiave API mancante o non valida, connessione assente.
- **Richieste annullate** con `AbortController` se si cambia città prima della risposta.
- **Pagina 404** per gli indirizzi che non esistono.
- **Layout per telefono** e titolo della scheda del browser con il nome della città.

## Grafica e CSS

### Da dove ho preso spunto

Lo stile si ispira all'app **Meteo dell'iPhone**:

- sfondo sfumato che segue il tempo che fa;
- riquadri semitrasparenti a "effetto vetro";
- temperatura attuale grande e al centro;
- ore in orizzontale e giorni in righe, con la barra tra minima e massima.

### Come ho rifatto il CSS

Ho usato Bootstrap come base (tema scuro, form, bottoni, spinner) e ho cambiato molto l'aspetto con il mio foglio di stile, `src/stili.css`:

- font **Outfit** di Google Fonts al posto di quello di Bootstrap;
- classe `.vetro` (colore trasparente, bordo chiaro e `backdrop-filter: blur`) usata da tutti i riquadri;
- una classe per ogni sfondo, scelta in base al codice icona di OpenWeather;
- preferiti a forma di pillola, con quella della città aperta evidenziata;
- disposizione fatta con `inline-block`;
- media query per passare da 4 a 2 colonne sul telefono.

Le icone sono di [react-icons](Weather Icons e Font Awesome).

## Tecnologie

React, Vite, React Router, React-Bootstrap, Bootstrap, Recharts, react-icons.
## Struttura

```
src/
├── componenti/   pezzi riutilizzabili (barra, preferiti, schede, grafico...)
├── hook/         useMeteo, che scarica i dati
├── pagine/       Home, Dettaglio e NonTrovata
├── App.jsx       rotte e preferiti
├── config.js     indirizzo dell'API e città fisse
├── utili.js      date, giorni e scelta dello sfondo
└── stili.css     tutto il CSS
```

## Da migliorare

- I preferiti aggiunti si perdono quando si ricarica la pagina.
- Le previsioni gratuite di OpenWeatherMap arrivano ogni 3 ore e per 5 giorni.
