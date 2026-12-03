import { GameCanvas } from './components/canvas/GameCanvas'
import { DiagnosticsPanel } from './components/ui/DiagnosticsPanel'

export default function App() {
  return (
    <div className="app">
      <GameCanvas />
      <DiagnosticsPanel />
    </div>
  )
}