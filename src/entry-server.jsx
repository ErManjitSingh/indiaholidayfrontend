/**
 * Server-side entry point for SSR
 * This file is used for server-side rendering
 */

import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom/server'
import React from 'react'
import App from './App.jsx'

export function render(url) {
  const html = renderToString(
    React.createElement(
      StaticRouter,
      { location: url },
      React.createElement(App)
    )
  )
  return { html }
}
