import './App.css'
import { Route, Routes } from 'react-router-dom'
import Navigation from './components/Navigation'
import Login from './views/Login'
import PerfumeDetail from './views/PerfumeDetail'
import NotFound from './views/NotFound'
import Galeria from './views/Galeria'
import Footer from './components/Footer'
import Header from './views/Header'
import Register from './views/Register'
import Profile from './views/Profile'
import ShoppingCart from './views/ShoppingCart'
import WhatsAppButton from './components/WhatsAppButton'
import MiApi from './components/MiApi.jsx'

const App = () => {
  return (
    <div className='app-shell'>
      <Navigation />
      <MiApi>
        <Routes>
          <Route path='/' element={<Header />} />
          <Route path='/catalogo' element={<Galeria />} />
          <Route path='/registrarse' element={<Register />} />
          <Route path='/login' element={<Login />} />
          <Route path='/profile' element={<Profile />} />
          <Route path='/cart' element={<ShoppingCart />} />
          <Route path='/perfumes/:id' element={<PerfumeDetail />} />
          <Route path='/productos/:id' element={<PerfumeDetail />} />
          <Route path='/*' element={<NotFound />} />
        </Routes>
      </MiApi>
      <WhatsAppButton />
      <Footer />
    </div>
  )
}

export default App
