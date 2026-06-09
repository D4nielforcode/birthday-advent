export default function AdventCard({ dayIndex, date, unlocked, isToday, opened, message, onOpen }) {
  const month = date.getMonth() + 1
  const day = date.getDate()

  const handleClick = () => {
    if (unlocked) onOpen()
  }

  const handleKey = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      handleClick()
    }
  }

  const classNames = [
    'card',
    !unlocked                    && 'card--locked',
    unlocked && !opened          && 'card--available',
    unlocked && isToday && !opened && 'card--today',
    opened                       && 'card--opened',
  ].filter(Boolean).join(' ')

  return (
    <div
      className={classNames}
      onClick={handleClick}
      role={unlocked ? 'button' : undefined}
      tabIndex={unlocked ? 0 : -1}
      onKeyDown={handleKey}
      aria-label={
        opened
          ? `${month}월 ${day}일 소원권: ${message.title}`
          : unlocked
          ? `${month}월 ${day}일 — 터치하여 열기`
          : `${month}월 ${day}일 — 잠김`
      }
    >
      <div className="card__inner">
        {/* Front face: shows date */}
        <div className="card__front">
          <span className="card__num">{String(dayIndex + 1).padStart(2, '0')}</span>
          <div className="card__date">
            <span className="card__month">{month}월</span>
            <span className="card__day">{day}</span>
          </div>
          <div className="card__status">
            {!unlocked && <span className="card__lock">🔒</span>}
            {unlocked && !opened && <span className="card__hint">터치!</span>}
          </div>
        </div>

        {/* Back face: shows message */}
        <div className="card__back">
          <span className="card__back-date">{month}/{day}</span>
          <span className="card__icon">{message.icon}</span>
          <span className="card__title">{message.title}</span>
          {message.detail && <span className="card__detail">{message.detail}</span>}
        </div>
      </div>
    </div>
  )
}
