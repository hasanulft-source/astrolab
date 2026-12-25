import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import { jagaTinggiIos } from './utils/layar-ios'

jagaTinggiIos()

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)