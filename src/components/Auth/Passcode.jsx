import { useState, useEffect } from 'react'
import useStore from '../../store/useStore'

const PASSCODE = '19972025'

const KEYS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', null, '0', 'back']

export default function Passcode() {
  const setScreen = useStore((s) => s.setScreen)
  const [digits, setDigits] = useState([])
  const [shaking, setShaking] = useState(false)

  const handleKey = (key) => {
    if (shaking) return

    if (key === 'back') {
      setDigits((d) => d.slice(0, -1))
      return
    }

    if (digits.length >= 8) return

    const next = [...digits, key]
    setDigits(next)

    if (next.length === 8) {
      if (next.join('') === PASSCODE) {
        setTimeout(() => setScreen('who'), 150)
      } else {
        setShaking(true)
        setTimeout(() => {
          setShaking(false)
          setDigits([])
        }, 400)
      }
    }
  }

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key >= '0' && e.key <= '9') handleKey(e.key)
      else if (e.key === 'Backspace') handleKey('back')
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [digits, shaking])

  return (
    <>
      <style>{`
        .passcode-screen {
          min-height: 100dvh;
          display: flex;
          align-items: center;
          justify-content: center;
          background: var(--color-bg);
        }

        .passcode-card {
          background: var(--color-surface);
          border-radius: var(--radius-lg);
          border: 1px solid var(--color-border);
          padding: 40px 32px 32px;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 32px;
          width: 280px;
        }

        .passcode-title {
          font-family: var(--font-sans);
          font-size: 1.1rem;
          font-weight: 600;
          color: var(--color-text);
          margin: 0;
          letter-spacing: 0.02em;
        }

        .passcode-indicators {
          display: flex;
          gap: 10px;
        }

        .passcode-indicators.shake {
          animation: shake 0.4s ease;
        }

        @keyframes shake {
          0%   { transform: translateX(0); }
          15%  { transform: translateX(-7px); }
          30%  { transform: translateX(7px); }
          45%  { transform: translateX(-6px); }
          60%  { transform: translateX(6px); }
          75%  { transform: translateX(-3px); }
          90%  { transform: translateX(3px); }
          100% { transform: translateX(0); }
        }

        .passcode-dot {
          width: 12px;
          height: 12px;
          border-radius: 50%;
          border: 1.5px solid var(--color-border);
          background: transparent;
          transition: background var(--transition-base), border-color var(--transition-base);
        }

        .passcode-dot.filled {
          background: var(--color-accent);
          border-color: var(--color-accent);
        }

        .passcode-keypad {
          display: grid;
          grid-template-columns: repeat(3, 64px);
          gap: 12px;
        }

        .keypad-btn {
          width: 64px;
          height: 64px;
          border-radius: 50%;
          border: 1px solid var(--color-border);
          background: var(--color-surface);
          color: var(--color-text);
          font-family: var(--font-mono);
          font-size: 1.25rem;
          font-weight: 500;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: background var(--transition-base), border-color var(--transition-base),
                      transform var(--transition-base);
          user-select: none;
          -webkit-tap-highlight-color: transparent;
        }

        .keypad-btn:hover {
          background: var(--color-accent-soft);
          border-color: var(--color-accent);
        }

        .keypad-btn:active {
          background: var(--color-accent-soft);
          transform: scale(0.93);
        }

        .keypad-btn.empty {
          visibility: hidden;
          pointer-events: none;
        }

        .keypad-btn.back {
          font-size: 1rem;
        }
      `}</style>

      <div className="passcode-screen">
        <div className="passcode-card">
          <h2 className="passcode-title">Enter Passcode</h2>

          <div className={`passcode-indicators${shaking ? ' shake' : ''}`}>
            {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
              <div
                key={i}
                className={`passcode-dot${i < digits.length ? ' filled' : ''}`}
              />
            ))}
          </div>

          <div className="passcode-keypad">
            {KEYS.map((key, idx) => {
              if (key === null) return <div key={idx} className="keypad-btn empty" aria-hidden="true" />
              return (
                <button
                  key={key}
                  className={`keypad-btn${key === 'back' ? ' back' : ''}`}
                  onClick={() => handleKey(key)}
                  aria-label={key === 'back' ? 'Backspace' : key}
                >
                  {key === 'back' ? '⌫' : key}
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </>
  )
}
