import { useContext, useEffect } from 'react'
import { PerfumeContext, SERVER_URL } from '../store/PerfumeContext'

const perfumeImages = {
  'Fantasy EDP 100 ml': '/perfumes/Fantasy.jpg',
  'Hidden Fantasy EDP 100 ml': '/perfumes/Hidden%20Fantasy.jpg',
  'Curious EDP 100 ml': '/perfumes/Curious.jpg',
  'Fantasy Intense EDP 100 ml': '/perfumes/Fantasy%20Intense.jpg',
  'Naked Fantasy EDP 100 ml': '/perfumes/Naked%20Fantasy.jpg'
}

const MiApi = ({ children }) => {
  const { setPerfumes, setPerfumeLoading, setPerfumeError } = useContext(PerfumeContext)

  useEffect(() => {
    let active = true

    const fetchPerfumes = async () => {
      try {
        const response = await fetch(`${SERVER_URL}/productos`)
        if (!response.ok) {
          throw new Error(`La API respondió con el estado ${response.status}`)
        }

        const data = await response.json()
        if (
          !data.status ||
          !Array.isArray(data.message) ||
          !data.message.every((item) =>
            Number.isFinite(Number(item.producto_id)) &&
            typeof item.nombre === 'string' &&
            Number.isFinite(Number(item.precio))
          )
        ) {
          throw new Error('La API no devolvió una lista válida de productos')
        }

        const perfumes = data.message.map((item) => ({
          id: item.producto_id,
          img: perfumeImages[item.nombre] ||
            (item.imagen_url?.startsWith('/') ? item.imagen_url : `/perfumes/perfume-${item.producto_id}.svg`),
          name: item.nombre,
          detalle: item.descripcion,
          price: Number(item.precio)
        }))

        if (active) setPerfumes(perfumes)
      } catch (error) {
        console.error('Error al obtener los productos desde MiApi:', error)
        if (active) setPerfumeError('No se pudo cargar el catálogo. Inténtalo nuevamente más tarde.')
      } finally {
        if (active) setPerfumeLoading(false)
      }
    }

    fetchPerfumes()
    return () => {
      active = false
    }
  }, [setPerfumeError, setPerfumeLoading, setPerfumes])

  return <>{children}</>
}

export default MiApi
