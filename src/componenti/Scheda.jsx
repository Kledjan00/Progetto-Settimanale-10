// riquadro vetro usato da tutte le sezioni del dettaglio
const Scheda = ({ titolo, children, className = '' }) => (
  <section className={`vetro ${className}`}>
    {titolo && <h2 className="titolo-scheda">{titolo}</h2>}
    {children}
  </section>
)

export default Scheda
