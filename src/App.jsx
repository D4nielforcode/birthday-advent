import { useState } from 'react'
import AdventCard from './components/AdventCard'
import MessageModal from './components/MessageModal'
import './App.css'

const MESSAGES = [
  { id: 1,  icon: '💕', title: '사랑해 50번 말해주기',   detail: '주말이면 100번 ✨' },
  { id: 2,  icon: '🤗', title: '뒤에서 꼭 안아주기',     detail: '원할 때, 기한: 오늘!' },
  { id: 3,  icon: '💋', title: '뽀뽀 제어권',            detail: null },
  { id: 4,  icon: '🍬', title: '맛있는 간식권',          detail: '냠냠, 한입거리' },
  { id: 5,  icon: '🌸', title: '외출권',                 detail: '누나 생일 전까지 하루 외출' },
  { id: 6,  icon: '💌', title: '편지!',                  detail: null },
  { id: 7,  icon: '✨', title: '안마권!',                detail: '기한: 오늘' },
  { id: 8,  icon: '🫂', title: '무조건 공감권',          detail: null },
  { id: 9,  icon: '🚗', title: '배웅권',                 detail: '데리러 와달라고 하면 고고' },
  { id: 10, icon: '🍭', title: '젤리!',                  detail: null },
  { id: 11, icon: '🎁', title: '대신 해드립니다',        detail: '1회' },
  { id: 12, icon: '🌷', title: '예쁜 말 10종 세트',      detail: null },
  { id: 13, icon: '🐱', title: '애교.....',              detail: null },
  { id: 14, icon: '📸', title: '사진권',                 detail: '누나든 나든 고양이든 ㄱㄴ' },
  { id: 15, icon: '🎮', title: '프세카권',               detail: '한 판 같이 하기' },
  { id: 16, icon: '🎬', title: '애니권',                 detail: '한 편 같이 보고 공감' },
]

function shuffle(arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

const TOTAL_DAYS = 16

export default function App() {
  const [openedCards, setOpenedCards] = useState(() => {
    try {
      const raw = localStorage.getItem('chaejung-advent-2026')
      return raw ? JSON.parse(raw) : {}
    } catch {
      return {}
    }
  })

  const [shuffledMessages] = useState(() => shuffle(MESSAGES))
  const [modal, setModal] = useState(null)

  const today = new Date()

  const days = Array.from({ length: TOTAL_DAYS }, (_, i) => {
    return new Date(2026, 5, 9 + i) // June 9, 2026
  })

  const isUnlocked = (date) => {
    const d = new Date(date.getFullYear(), date.getMonth(), date.getDate())
    const t = new Date(today.getFullYear(), today.getMonth(), today.getDate())
    return d <= t
  }

  const isToday = (date) => {
    return (
      date.getFullYear() === today.getFullYear() &&
      date.getMonth() === today.getMonth() &&
      date.getDate() === today.getDate()
    )
  }

  const handleOpen = (dayIndex) => {
    const date = days[dayIndex]
    if (!isUnlocked(date)) return

    if (openedCards[dayIndex] !== undefined) {
      setModal({ message: openedCards[dayIndex], date })
      return
    }

    const message = shuffledMessages[dayIndex]
    const next = { ...openedCards, [dayIndex]: message }
    setOpenedCards(next)
    try {
      localStorage.setItem('chaejung-advent-2026', JSON.stringify(next))
    } catch {}

    setTimeout(() => setModal({ message, date }), 720)
  }

  const openedCount = Object.keys(openedCards).length
  const availableCount = days.filter(isUnlocked).length

  return (
    <div className="app">
      <header className="header">
        <p className="subtitle">채정이의 생일 선물 🎂</p>
        <h1 className="title">어드밴트 캘린더</h1>
        <p className="date-range">2026. 6. 9 — 6. 24</p>
        {availableCount > 0 && (
          <div className="progress-pill">
            {openedCount} / {availableCount} 개 오픈됨
          </div>
        )}
      </header>

      <div className="grid">
        {days.map((date, index) => (
          <AdventCard
            key={index}
            dayIndex={index}
            date={date}
            unlocked={isUnlocked(date)}
            isToday={isToday(date)}
            opened={openedCards[index] ?? null}
            message={openedCards[index] ?? shuffledMessages[index]}
            onOpen={() => handleOpen(index)}
          />
        ))}
      </div>

      {modal && (
        <MessageModal
          message={modal.message}
          date={modal.date}
          onClose={() => setModal(null)}
        />
      )}
    </div>
  )
}
