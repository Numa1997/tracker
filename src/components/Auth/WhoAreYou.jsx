import useStore from '../../store/useStore'

const PERSON_A = 'Numa'
const PERSON_B = 'Friend'

export default function WhoAreYou() {
  const setScreen = useStore((s) => s.setScreen)
  const setPerson = useStore((s) => s.setPerson)

  const choose = (name) => {
    setPerson(name)
    setScreen('main')
  }

  return (
    <>
      <style>{`
        .who-screen {
          min-height: 100dvh;
          display: flex;
          align-items: center;
          justify-content: center;
          background: var(--color-bg);
        }

        .who-inner {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 24px;
        }

        .who-title {
          font-family: var(--font-sans);
          font-size: 1.5rem;
          font-weight: 600;
          color: var(--color-text);
          margin: 0;
        }

        .who-buttons {
          display: flex;
          flex-direction: column;
          gap: 12px;
          width: 280px;
        }

        .who-btn {
          width: 100%;
          height: 64px;
          background: var(--color-surface);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-md);
          color: var(--color-text);
          font-family: var(--font-sans);
          font-size: 1.1rem;
          font-weight: 500;
          cursor: pointer;
          transition: background var(--transition-base), border-color var(--transition-base),
                      transform var(--transition-base);
          user-select: none;
          -webkit-tap-highlight-color: transparent;
        }

        .who-btn:hover {
          background: var(--color-accent-soft);
          border-color: var(--color-accent);
        }

        .who-btn:active {
          transform: scale(0.98);
        }
      `}</style>

      <div className="who-screen">
        <div className="who-inner">
          <h2 className="who-title">Who are you?</h2>
          <div className="who-buttons">
            <button className="who-btn" onClick={() => choose(PERSON_A)}>
              {PERSON_A}
            </button>
            <button className="who-btn" onClick={() => choose(PERSON_B)}>
              {PERSON_B}
            </button>
          </div>
        </div>
      </div>
    </>
  )
}
