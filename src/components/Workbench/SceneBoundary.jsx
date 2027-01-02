import { Component } from 'react'

// If the 3D scene fails to load or draw, the page falls back to the still picture.
class SceneBoundary extends Component {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  componentDidCatch() {
    this.props.onError()
  }

  render() {
    return this.state.failed ? null : this.props.children
  }
}

export default SceneBoundary
