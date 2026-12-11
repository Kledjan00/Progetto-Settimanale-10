import { useState } from 'react'
import { Button, Form, InputGroup } from 'react-bootstrap'
import { useNavigate } from 'react-router'
import { FaSearch } from 'react-icons/fa'

const CampoRicerca = () => {
  const [testo, setTesto] = useState('')
  const navigate = useNavigate()

  // la ricerca parte solo all'invio
  const cerca = (e) => {
    e.preventDefault()
    const citta = testo.trim()
    if (!citta) return
    navigate(`/meteo/${encodeURIComponent(citta)}`)
    setTesto('')
  }

  return (
    <Form onSubmit={cerca} role="search" className="ricerca">
      <InputGroup>
        <Form.Control
          type="search"
          placeholder="Cerca una città"
          aria-label="Cerca una città"
          value={testo}
          onChange={(e) => setTesto(e.target.value)}
        />
        <Button type="submit" variant="light" aria-label="Cerca">
          <FaSearch />
        </Button>
      </InputGroup>
    </Form>
  )
}

export default CampoRicerca
