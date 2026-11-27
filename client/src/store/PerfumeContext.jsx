import { createContext, useContext, useEffect, useState } from 'react'
import { UserContext } from './UserContext'

export const SERVER_URL = import.meta.env.VITE_URLBASE || 'http://localhost:3000'
export const PerfumeContext = createContext()

const PerfumeProvider = ({ children }) => {
  const { token, profile } = useContext(UserContext)
  const [perfumes, setPerfumes] = useState([])
  const [perfumeLoading, setPerfumeLoading] = useState(true)
  const [perfumeError, setPerfumeError] = useState('')
  const [cart, setCart] = useState([])
  const [cartOwnerId, setCartOwnerId] = useState(null)
  const customerId = token
    ? profile?.usuario_id ?? profile?.id_cliente ?? profile?.id
    : null
  const customerKey = customerId == null ? null : String(customerId)

  useEffect(() => {
    if (!customerKey) {
      setCart([])
      setCartOwnerId(null)
      return
    }

    try {
      const savedCart = window.localStorage.getItem(`perfumeria:cart:${customerKey}`)
      const parsedCart = savedCart ? JSON.parse(savedCart) : []

      if (!Array.isArray(parsedCart)) {
        throw new Error('El carrito guardado no tiene un formato válido')
      }

      const validCart = parsedCart.filter((item) =>
        item &&
        Number.isFinite(item.id) &&
        typeof item.name === 'string' &&
        Number.isFinite(item.price) &&
        Number.isInteger(item.count) &&
        item.count > 0
      )

      if (validCart.length !== parsedCart.length) {
        console.error('Se omitieron productos inválidos del carrito guardado.')
      }

      setCart(validCart)
    } catch (error) {
      console.error('No se pudo recuperar el carrito del cliente:', error)
      setCart([])
    }

    setCartOwnerId(customerKey)
  }, [customerKey])

  useEffect(() => {
    if (!customerKey || cartOwnerId !== customerKey) return

    try {
      window.localStorage.setItem(`perfumeria:cart:${customerKey}`, JSON.stringify(cart))
    } catch (error) {
      console.error('No se pudo guardar el carrito del cliente:', error)
    }
  }, [cart, cartOwnerId, customerKey])

  const addCart = (perfumeItem) => {
    if (!customerKey || cartOwnerId !== customerKey) return

    setCart((currentCart) => {
      const foundPerfume = currentCart.find((cartPerfume) => cartPerfume.id === perfumeItem.id)
      if (!foundPerfume) return [...currentCart, { ...perfumeItem, count: 1 }]

      return currentCart.map((cartPerfume) =>
        cartPerfume.id === perfumeItem.id
          ? { ...cartPerfume, count: cartPerfume.count + 1 }
          : cartPerfume
      )
    })
  }

  const increaseCount = (id) => {
    if (!customerKey || cartOwnerId !== customerKey) return

    const updateCart = cart.map((item) =>
      item.id === id ? { ...item, count: item.count + 1 } : item
    )
    setCart(updateCart)
  }

  const decreaseCount = (id) => {
    if (!customerKey || cartOwnerId !== customerKey) return

    const updatedCart = cart
      .map((item) => (item.id === id ? { ...item, count: item.count - 1 } : item))
      .filter((item) => item.count > 0) // Elimina productos con count = 0
    setCart(updatedCart)
  }

  const removeItem = (id) => {
    if (!customerKey || cartOwnerId !== customerKey) return

    const updatedCart = cart.filter((item) => item.id !== id)
    setCart(updatedCart)
  }

  const clearCart = () => {
    if (!customerKey || cartOwnerId !== customerKey) return

    setCart([])
  }

  const visibleCart = customerKey && cartOwnerId === customerKey ? cart : []
  const totalCart = visibleCart.reduce((accum, { price, count }) => accum + price * count, 0)

  const globalState = {
    perfumes,
    perfumeLoading,
    perfumeError,
    setPerfumes,
    setPerfumeLoading,
    setPerfumeError,
    cart: visibleCart,
    addCart,
    decreaseCount,
    increaseCount,
    removeItem,
    clearCart,
    totalCart
  }

  return <PerfumeContext.Provider value={globalState}>{children}</PerfumeContext.Provider>
}

export default PerfumeProvider
