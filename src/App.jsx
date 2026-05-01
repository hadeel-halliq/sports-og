import { BrowserRouter } from 'react-router-dom'
import AppRoutes from './routes/AppRoutes'

const App = () => {
  return (
    <div>
      <BrowserRouter basename="/sports-og">
          <AppRoutes />
      </BrowserRouter>
    </div>
  )
}

export default App