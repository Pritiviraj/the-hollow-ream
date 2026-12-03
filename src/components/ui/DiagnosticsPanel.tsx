import { version as reactVersion } from 'react'
import { REVISION } from 'three'
import { useDiagnosticsStore } from '../../stores/useDiagnosticsStore'

interface StatusRowProps {
  label: string
  ok: boolean
  detail?: string
}

function StatusRow({ label, ok, detail }: StatusRowProps) {
  return (
    <li className={ok ? 'ok' : 'pending'}>
      <span className="icon">{ok ? '✔' : '…'}</span>
      <span>{label}</span>
      {detail && <span className="detail">{detail}</span>}
    </li>
  )
}

export function DiagnosticsPanel() {
  const renderer = useDiagnosticsStore((s) => s.renderer)
  const physicsReady = useDiagnosticsStore((s) => s.physicsReady)

  const softwareRendering =
    renderer !== null && /swiftshader|basic render|llvmpipe/i.test(renderer.gpu)

  return (
    <aside className="diagnostics">
      <h1>The Hollow Ream</h1>
      <p className="subtitle">Milestone 1: environment check</p>
      <ul>
        <StatusRow label="React" ok detail={`v${reactVersion}`} />
        <StatusRow
          label="Three.js + React Three Fiber"
          ok={renderer !== null}
          detail={`r${REVISION}${renderer ? `, ${renderer.webglVersion}` : ''}`}
        />
        <StatusRow label="Rapier physics (WASM)" ok={physicsReady} />
        <StatusRow label="GPU" ok={renderer !== null} detail={renderer?.gpu} />
      </ul>
      {softwareRendering && (
        <p className="warning">
          The browser is using software rendering. Enable hardware acceleration in browser settings.
        </p>
      )}
      <p className="hint">
        Expected: a purple cube spinning, an orange cube falling and bouncing. Drag to orbit.
      </p>
    </aside>
  )
}