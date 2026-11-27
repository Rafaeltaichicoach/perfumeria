import { useContext } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { Alert, Button, Card, Container } from 'react-bootstrap'
import { PerfumeContext } from '../store/PerfumeContext'
import { UserContext } from '../store/UserContext'
import '../css/Perfumeria.css'

const PerfumeDetail = () => {
  const { perfumes, perfumeLoading, perfumeError, addCart } = useContext(PerfumeContext)
  const { token } = useContext(UserContext)
  const { id } = useParams()
  const navigate = useNavigate()
  const perfume = perfumes.find((item) => String(item.id) === id)

  if (perfumeLoading) {
    return <p className='text-center py-5' role='status'>Cargando perfume...</p>
  }

  if (perfumeError) {
    return (
      <Container className='py-5'>
        <Alert variant='danger' role='alert'>{perfumeError}</Alert>
      </Container>
    )
  }

  if (!perfume) {
    return (
      <Container className='py-5 text-center'>
        <Alert variant='warning'>No encontramos ese perfume.</Alert>
        <Button className='btn-perfume' onClick={() => navigate('/catalogo')}>
          Volver al catálogo
        </Button>
      </Container>
    )
  }

  return (
    <Container as='main' className='py-5'>
      <Card className='perfume-detail-card mx-auto'>
        <Card.Img
          className='perfume-detail-image'
          src={perfume.img}
          alt={perfume.name}
          onError={(event) => {
            event.currentTarget.src = '/perfume-placeholder.svg'
          }}
        />
        <Card.Body>
          <Card.Title>{perfume.name}</Card.Title>
          <Card.Text>{perfume.detalle}</Card.Text>
          <Card.Text className='perfume-detail-price'>
            Precio: ${new Intl.NumberFormat('es-CL', { maximumFractionDigits: 0 }).format(perfume.price)}
          </Card.Text>
          <div className='d-flex flex-wrap gap-2'>
            <Button className='btn-outline-perfume' onClick={() => navigate('/catalogo')}>
              Volver al catálogo
            </Button>
            <Button
              className='btn-perfume'
              onClick={() => token ? addCart(perfume) : navigate('/login')}
            >
              {token ? 'Agregar al carrito' : 'Inicia sesión para agregar'}
            </Button>
          </div>
        </Card.Body>
      </Card>
    </Container>
  )
}

export default PerfumeDetail
