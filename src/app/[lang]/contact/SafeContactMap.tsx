"use client"

import ContactMap from "./ContactMap"
import { Component, type ReactNode, useSyncExternalStore } from "react"

/** The map needs WebGL. Without it (old devices, some privacy settings) skip the map
 * instead of letting its error take down the whole Contact page. */
class MapErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  render() {
    return this.state.failed ? null : this.props.children
  }
}

let webGLSupport: boolean | undefined

function hasWebGL() {
  if (webGLSupport !== undefined) return webGLSupport
  try {
    const canvas = document.createElement("canvas")
    webGLSupport = Boolean(canvas.getContext("webgl2") ?? canvas.getContext("webgl"))
  } catch {
    webGLSupport = false
  }
  return webGLSupport
}

const subscribe = () => () => {}

export default function SafeContactMap() {
  // false while prerendering; checked once in the browser
  const supported = useSyncExternalStore(subscribe, hasWebGL, () => false)
  if (!supported) return null
  return (
    <MapErrorBoundary>
      <ContactMap />
    </MapErrorBoundary>
  )
}
