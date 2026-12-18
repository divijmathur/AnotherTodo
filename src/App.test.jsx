import React from 'react'
import ReactDOM from 'react-dom'
import App from './App'

it('mounts and unmounts the application', () => {
  const root = document.createElement('div')
  ReactDOM.render(<App />, root)
  expect(root.childElementCount).toBeGreaterThan(0)
  ReactDOM.unmountComponentAtNode(root)
})
