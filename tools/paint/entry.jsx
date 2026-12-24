// The vector and bitmap drawing board (scratch-paint, BSD-3) as one plain function: GNPaint(host, props) -> { set(props), dispose() }
import React from 'react'
import ReactDOM from 'react-dom'
import { Provider } from 'react-redux'
import { combineReducers, createStore } from 'redux'
import { IntlProvider } from 'react-intl'
import PaintEditor, { ScratchPaintReducer } from 'scratch-paint/src/index.js'

window.GNPaint = (host, first) => {
  const store = createStore(combineReducers({ scratchPaint: ScratchPaintReducer })) // fresh tools for every sprite sheet
  let props = first
  const draw = () => ReactDOM.render(<Provider store={store}><IntlProvider locale="en"><PaintEditor {...props} /></IntlProvider></Provider>, host)
  draw()
  return { set(p) { props = { ...props, ...p }; draw() }, dispose() { ReactDOM.unmountComponentAtNode(host) } }
}
