import { useContext, useMemo, useState } from 'react'
import { PerfumeContext } from '../store/PerfumeContext'
import { UserContext } from '../store/UserContext'
import { useNavigate } from 'react-router-dom'
import { Alert, Button, Card, Col, Container, Row } from 'react-bootstrap'
import Buscador from '../components/Buscador'
import '../css/Perfumeria.css'

const normalizeText = (text) => text
  .toLocaleLowerCase('es')
  .normalize('NFD')
  .replace(/[\u0300-\u036f]/g, '')

const Galeria = () => {
  const { perfumes, perfumeLoading, perfumeError, addCart } = useContext(PerfumeContext)
  const { token } = useContext(UserContext)
  const navigate = useNavigate()
  const [search, setSearch] = useState('')

  const filteredPerfumes = useMemo(() => {
    const query = normalizeText(search.trim())

    return [...perfumes]
      .sort((first, second) => first.name.localeCompare(second.name, 'es', { sensitivity: 'base' }))
      .filter((perfume) => {
        const searchableText = normalizeText(`${perfume.name} ${perfume.detalle || ''}`)
        return searchableText.includes(query)
      })
  }, [perfumes, search])

  return (
    <Container as='main' className='perfume-catalog py-5'>
      <header className='text-center mb-4'>
        <h2 className='perfume-catalog-title'>Catálogo de perfumes</h2>
        <p>Encuentra tu próxima fragancia favorita.</p>
      </header>

      <Buscador value={search} onChange={setSearch} />

      {perfumeLoading && <p className='text-center' role='status'>Cargando perfumes...</p>}
      {!perfumeLoading && perfumeError && <Alert variant='danger' role='alert'>{perfumeError}</Alert>}
      {!perfumeLoading && !perfumeError && perfumes.length === 0 && (
        <Alert variant='info' className='text-center'>Aún no hay perfumes disponibles.</Alert>
      )}
      {!perfumeLoading && !perfumeError && perfumes.length > 0 && filteredPerfumes.length === 0 && (
        <Alert variant='info' className='text-center'>No se encontraron perfumes para “{search}”.</Alert>
      )}

      {!perfumeLoading && !perfumeError && filteredPerfumes.length > 0 && (
        <>
          <p className='text-center text-muted' aria-live='polite'>
            {filteredPerfumes.length} {filteredPerfumes.length === 1 ? 'perfume' : 'perfumes'}
          </p>
          <Row className='g-4 perfume-gallery'>
            {filteredPerfumes.map((perfume) => (
              <Col key={perfume.id} xs={12} sm={6} lg={4} xl={3}>
                <Card className='perfume-card h-100'>
                  <Card.Img
                    className='perfume-photo'
                    variant='top'
                    src={perfume.img}
                    alt={perfume.name}
                    onError={(event) => {
                      event.currentTarget.src = '/perfume-placeholder.svg'
                    }}
                  />
                  <Card.Body>
                    <Card.Title>{perfume.name}</Card.Title>
                    <Card.Text>
                      Precio: ${new Intl.NumberFormat('es-CL', { maximumFractionDigits: 0 }).format(perfume.price)}
                    </Card.Text>
                  </Card.Body>
                  <Card.Footer className='perfume-card-footer'>
                    <Button
                      className='btn-perfume'
                      onClick={() => navigate(`/perfumes/${perfume.id}`)}
                    >
                      Ver detalle
                    </Button>
                    <Button
                      className='btn-perfume'
                      onClick={() => token ? addCart(perfume) : navigate('/login')}
                    >
                      Agregar al carrito
                    </Button>
                  </Card.Footer>
                </Card>
              </Col>
            ))}
          </Row>
        </>
      )}
    </Container>
  )
}

export default Galeria
