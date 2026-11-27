import { Button } from 'react-bootstrap'

const WhatsAppButton = () => {
  const message = encodeURIComponent('Hola, quisiera obtener más información sobre sus perfumes.')
  const phoneNumber = (import.meta.env.VITE_WHATSAPP_NUMBER || '').replace(/\D/g, '')
  const href = phoneNumber
    ? `https://wa.me/${phoneNumber}?text=${message}`
    : `https://wa.me/?text=${message}`

  return (
    <Button
      as='a'
      className='whatsapp-button'
      href={href}
      target='_blank'
      rel='noopener noreferrer'
      aria-label='Contactar por WhatsApp'
    >
      WhatsApp
    </Button>
  )
}

export default WhatsAppButton
