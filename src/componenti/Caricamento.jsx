import { Spinner } from 'react-bootstrap'

const Caricamento = () => (
  <div className="text-center py-5">
    <Spinner animation="border" variant="light" role="status">
      <span className="visually-hidden">Caricamento...</span>
    </Spinner>
  </div>
)

export default Caricamento
