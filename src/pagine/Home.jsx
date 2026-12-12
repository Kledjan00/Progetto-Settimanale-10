import SchedaCitta from '../componenti/SchedaCitta'

const Home = ({ preferiti }) => (
  <>
    <div className="sfondo" />
    <h1 className="h3 mt-2">Che tempo fa?</h1>
    <p className="tenue">Cerca una città oppure scegline una tra i preferiti.</p>
    <div className="elenco-citta">
      {preferiti.map((citta) => (
        <SchedaCitta key={citta} citta={citta} />
      ))}
    </div>
  </>
)

export default Home
