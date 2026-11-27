import { useContext } from 'react'
import { Link, useNavigate, NavLink } from 'react-router-dom'
import { Container, Nav, Navbar } from 'react-bootstrap'
import { UserContext } from '../store/UserContext'
import { PerfumeContext } from '../store/PerfumeContext'
import '../css/Perfumeria.css'

const Navigation = () => {
  const navigate = useNavigate()
  const { token, profile, logout } = useContext(UserContext)
  const { totalCart } = useContext(PerfumeContext)

  const formatPrice = (price) => {
    return `$${new Intl.NumberFormat('es-CL', {
      minimumFractionDigits: 0
    }).format(price)}`
  }

  return (
    <Navbar
      expand='lg'
      className='perfumeria-navbar'
    >
      <Container className='d-flex justify-content-between align-items-center'>
        <Navbar.Brand as={Link} to='/' className='text-light'>
          Perfumería Esencia
        </Navbar.Brand>

        <Navbar.Toggle aria-controls='navbar-nav' />
        <Navbar.Collapse id='navbar-nav' className='justify-content-center'>
          <Nav className='d-flex align-items-center'>
            {token
              ? (
                <>
                  {profile && (
                    <Nav.Link as={Link} to='/profile' className='text-light'>
                      Mi Perfil
                    </Nav.Link>
                  )}
                  <button
                    type='button'
                    onClick={() => {
                      logout()
                      navigate('/')
                    }}
                    className='btn btn-outline-light btn-sm m-1'
                  >
                    Cerrar Sesión
                  </button>
                </>
                )
              : (
                <>
                  <Nav.Link as={NavLink} to='/login' className='text-light'>
                    🔐 Iniciar Sesión
                  </Nav.Link>
                  <Nav.Link as={NavLink} to='/registrarse' className='text-light'>
                    🔐 Registrarse
                  </Nav.Link>
                </>
                )}
          </Nav>
        </Navbar.Collapse>

        <Nav>
          <Nav.Link
            as={NavLink}
            to='/cart'
            className='text-light font-weight-bold fst-italic'
          >
            🛒 Carrito ({formatPrice(totalCart)})
          </Nav.Link>
        </Nav>
      </Container>
    </Navbar>
  )
}

export default Navigation
