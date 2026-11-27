import { Form } from 'react-bootstrap'

const Buscador = ({ value, onChange }) => (
  <Form className='perfume-search mb-4' role='search'>
    <Form.Label htmlFor='perfume-search-input'>Buscar perfumes</Form.Label>
    <Form.Control
      id='perfume-search-input'
      type='search'
      placeholder='Busca por nombre o descripción'
      aria-label='Buscar perfumes por nombre o descripción'
      value={value}
      onChange={(event) => onChange(event.target.value)}
    />
  </Form>
)

export default Buscador
