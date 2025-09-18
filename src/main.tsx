import { createRoot } from 'react-dom/client'
import './styles/global.css'
import App from './App'
import { BrowserRouter } from 'react-router-dom'
import ToasterProvider from './provider/ToasterProvider'
import ReactQueryProvider from './provider/ReactQueryProvider'

createRoot(document.getElementById('root')!).render(
  <BrowserRouter>
    <ReactQueryProvider>
      <ToasterProvider />
      <App />
    </ReactQueryProvider>

  </BrowserRouter>
)
