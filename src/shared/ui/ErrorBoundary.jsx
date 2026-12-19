import { Component } from 'react'

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { broken: false }
  }

  static getDerivedStateFromError() {
    return { broken: true }
  }

  render() {
    if (this.state.broken) {
      return (
        <div className="warn">
          <p>На странице что-то сломалось.</p>
          <button type="button" onClick={() => this.setState({ broken: false })}>
            Попробовать снова
          </button>
        </div>
      )
    }
    return this.props.children
  }
}
