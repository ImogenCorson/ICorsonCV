import { useEffect, useState } from 'react'
import './SeasonalMessage.css'

const getSeasonalMessage = () => {
  const today = new Date()
  const month = today.getMonth() + 1
  const day = today.getDate()

  // Christmas: 1st - 30th December
  if (month === 12 && day <= 30) {
    return {
      title: 'Merry Christmas!',
      description: 'Wishing you a wonderful festive season.',
      emoji: '🎄',
      theme: 'christmas',
    }
  }

  // New Year: 31st December - 3rd January
  if (
    (month === 12 && day === 31) ||
    (month === 1 && day <= 3)
  ) {
    return {
      title: 'Happy New Year!',
      description: 'Wishing you a happy and successful year ahead!',
      emoji: '🎆',
      theme: 'newyear',
    }
  }

  return null
}

const SeasonalMessage = () => {
  const [message] = useState(getSeasonalMessage)
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    if (!message) return undefined

    const timer = setTimeout(() => {
      setVisible(false)
    }, 6000)

    return () => clearTimeout(timer)
  }, [message])

  if (!message) return null

  return (
    <div
      className={`seasonal-message__wrapper ${
        visible ? 'is-visible' : 'is-hidden'
      }`}
      aria-hidden={!visible}
    >
      <div className='seasonal-message__inner'>
        <div className={`seasonal-message ${message.theme}`}>

          <span
            className='seasonal-message__emoji'
            aria-hidden='true'
          >
            {message.emoji}
          </span>

          <div className='seasonal-message__content' role='status'>
            <h3>{message.title}</h3>
            <p>{message.description}</p>
          </div>

          <button
            type='button'
            className='seasonal-message__close'
            onClick={() => setVisible(false)}
            aria-label='Close seasonal message'
            disabled={!visible}
          >
            &times;
          </button>

        </div>
      </div>
    </div>
  )
}

export default SeasonalMessage