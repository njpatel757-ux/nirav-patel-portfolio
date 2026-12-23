import React, { Suspense, lazy } from 'react'
import ReactDOM from 'react-dom/client'
import LoadingSpinner from './components/common/LoadingSpinner'
import './styles/index.css'

const App = lazy(() => import('./App.jsx'))

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Suspense fallback={<LoadingSpinner />}>
      <App />
    </Suspense>
  </React.StrictMode>,
)
