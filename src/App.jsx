import useStore from './store/useStore'
import useSync from './hooks/useSync'
import Passcode from './components/Auth/Passcode'
import WhoAreYou from './components/Auth/WhoAreYou'
import TensorGrid from './components/TensorGrid/TensorGrid'
import CounterPanel from './components/Counter/CounterPanel'
import HistoryView from './components/History/HistoryView'
import DailyChart from './components/Charts/DailyChart'
import TrendChart from './components/Charts/TrendChart'

function TopBar() {
  const person = useStore((s) => s.person)
  const lastSync = useStore((s) => s.lastSync)

  return (
    <header className="top-bar">
      <h1 className="top-bar__title">tracker</h1>
      <div className="top-bar__meta">
        <span className="top-bar__person">{person}</span>
        {lastSync && (
          <span className="top-bar__sync">
            synced {lastSync.toLocaleTimeString()}
          </span>
        )}
      </div>
    </header>
  )
}

function MainView() {
  useSync()

  return (
    <div className="main-view">
      <TopBar />
      <section className="main-view__hero">
        <TensorGrid />
      </section>
      <section className="main-view__actions">
        <CounterPanel />
      </section>
      <section className="main-view__history">
        <HistoryView />
      </section>
      <section className="main-view__charts">
        <DailyChart />
        <TrendChart />
      </section>
    </div>
  )
}

export default function App() {
  const screen = useStore((s) => s.screen)

  return (
    <div className="app">
      {screen === 'passcode' && <Passcode />}
      {screen === 'who' && <WhoAreYou />}
      {screen === 'main' && <MainView />}
    </div>
  )
}
