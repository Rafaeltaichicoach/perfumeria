import React from 'react'
import 'bootstrap/dist/css/bootstrap.min.css'
import '../css/Perfumeria.css'

export const Footer = () => {
  return (
    <div className='footer'>
      <footer className='text-light py-4'>
        <div className='container'>
          <div className='row'>
            <div className='col-md-4'>
              <h5>Sobre nosotros</h5>
              <p>
                Un espacio para descubrir perfumes y encontrar tu aroma ideal.
              </p>
            </div>
            <div className='col-md-4'>
              <h5>Contacto</h5>
              <p>Escríbenos mediante el botón de WhatsApp.</p>
            </div>
            <div className='col-md-4'>
              <h5>Síguenos</h5>
              <ul className='list-unstyled'>
                <li>
                  <a href='https://facebook.com' className='text-light' target='_blank' rel='noopener noreferrer'>
                    Facebook <i className='fab fa-facebook-f' />
                  </a>
                </li>
                <li>
                  <a href='https://twitter.com' className='text-light' target='_blank' rel='noopener noreferrer'>
                    Twitter <i className='fab fa-twitter' />
                  </a>
                </li>
                <li>
                  <a href='https://instagram.com' className='text-light' target='_blank' rel='noopener noreferrer'>
                    Instagram <i className='fab fa-instagram' />
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className='text-center mt-4'>
            <p>&copy; {new Date().getFullYear()} Perfumería Esencia.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Footer
