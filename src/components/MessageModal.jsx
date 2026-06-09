import { useEffect, useRef } from 'react'

export default function MessageModal({ message, date, onClose }) {
  const month = date.getMonth() + 1
  const day = date.getDate()
  const overlayRef = useRef()

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  return (
    <div
      className="modal-overlay"
      ref={overlayRef}
      onClick={(e) => e.target === overlayRef.current && onClose()}
      role="dialog"
      aria-modal="true"
      aria-label={`${month}월 ${day}일 소원권`}
    >
      <div className="modal">
        <div className="modal__handle" />
        <p className="modal__date">{month}월 {day}일</p>
        <div className="modal__icon">{message.icon}</div>
        <h2 className="modal__title">{message.title}</h2>
        {message.detail && <p className="modal__detail">{message.detail}</p>}
        <button className="modal__close" onClick={onClose} type="button">
          닫기
        </button>
      </div>
    </div>
  )
}
