import { Component } from 'react'

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { broken: false }
  }

  static getDerivedStateFromError() {
    return { broken: true }
  }

  componentDidCatch(err) {
    console.log(err)
  }

  render() {
    if (this.state.broken) {
      return (
        <div className="warn">
          <p>Что-то пошло не так.</p>
          <button type="button" onClick={() => this.setState({ broken: false })}>
            Попробовать снова
          </button>
        </div>
      )
    }
    return this.props.children
  }
}
