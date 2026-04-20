import { Suspense } from 'react'
import { AuthProvider } from './context/AuthContext.jsx'
import { AppDataProvider } from './context/AppDataContext.jsx'
import { LoadingScreen } from './components/common/LoadingScreen.jsx'
import { AppRouter } from './routes/AppRouter.jsx'

function App() {
  return (
    <AuthProvider>
      <AppDataProvider>
        <Suspense fallback={<LoadingScreen label="Loading Student OS..." />}>
          <AppRouter />
        </Suspense>
      </AppDataProvider>
    </AuthProvider>
  )
}

export default App
