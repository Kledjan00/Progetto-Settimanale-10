import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import Scheda from './Scheda'
import { ora } from '../utili'

// grafico della temperatura di tutto il giorno
const GraficoTemperatura = ({ lista, fuso }) => {
  const dati = lista.slice(0, 8).map((p) => ({
    ora: ora(p.dt, fuso),
    temperatura: Math.round(p.main.temp),
  }))

  return (
    <Scheda titolo="Andamento temperatura">
      <ResponsiveContainer width="100%" height={200}>
        <AreaChart data={dati} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
          <XAxis dataKey="ora" stroke="#fff" fontSize={12} />
          <YAxis stroke="#fff" fontSize={12} unit="°" width={40} domain={['dataMin - 2', 'dataMax + 2']} />
          <Tooltip formatter={(valore) => `${valore}°`} contentStyle={{ background: '#14213d', border: 'none' }} />
          <Area type="monotone" dataKey="temperatura" stroke="#ffd166" fill="#ffd166" fillOpacity={0.25} />
        </AreaChart>
      </ResponsiveContainer>
    </Scheda>
  )
}

export default GraficoTemperatura
