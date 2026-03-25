import { useState } from 'react'

const styles = `
  .counter-btn-row {
    display: flex;
    flex-direction: row;
    justify-content: center;
    gap: var(--space-md);
    padding: var(--space-lg) 0;
  }

  .counter-btn {
    min-width: 100px;
    height: 64px;
    background: var(--color-surface);
    border: 1px solid var(--color-border);
    border-radius: var(--radius-md);
    font-family: var(--font-mono);
    font-size: 1.25rem;
    font-weight: 700;
    color: var(--color-text);
    cursor: pointer;
    transition: background var(--transition-base), border-color var(--transition-base), transform var(--transition-base), opacity var(--transition-base);
    user-select: none;
  }

  .counter-btn:hover:not(:disabled) {
    background: var(--color-accent-soft);
    border-color: var(--color-accent);
  }

  .counter-btn:active:not(:disabled) {
    transform: scale(0.96);
  }

  .counter-btn:disabled {
    opacity: 0.5;
    pointer-events: none;
  }

  .counter-btn.pulsing {
    animation: counter-pulse var(--transition-fast) ease;
  }

  @keyframes counter-pulse {
    0%   { transform: scale(1); }
    50%  { transform: scale(1.1); }
    100% { transform: scale(1); }
  }
`

export default function CounterButton({ field, label, onTap, disabled }) {
  const [pulsing, setPulsing] = useState(false)

  async function handleClick() {
    if (disabled) return
    setPulsing(true)
    await onTap()
  }

  function handleAnimationEnd() {
    setPulsing(false)
  }

  return (
    <>
      <style>{styles}</style>
      <button
        className={`counter-btn${pulsing ? ' pulsing' : ''}`}
        onClick={handleClick}
        onAnimationEnd={handleAnimationEnd}
        disabled={disabled}
        aria-label={`Increment ${label}`}
      >
        +{label}
      </button>
    </>
  )
}
