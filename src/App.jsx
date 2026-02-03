import { useState, useEffect } from 'react'
import SplashScreen from './components/SplashScreen'
import LaunchScreen from './components/LaunchScreen'
import FormScreen from './components/FormScreen'
import LandingPage from './components/LandingPage/LandingPage'

function App() {
  // appState can be: 'launch', 'home', 'landing', 'form'
  // 'splash' in previous version is now serving as 'home'
  const [appState, setAppState] = useState('launch')

  useEffect(() => {
    if (appState === 'launch') {
      const timer = setTimeout(() => {
        setAppState('home')
      }, 2000)
      return () => clearTimeout(timer)
    }
  }, [appState])

  if (appState === 'launch') {
    return <LaunchScreen />
  }

  if (appState === 'home') {
    return <SplashScreen onGetStarted={() => setAppState('landing')} />
  }

  if (appState === 'landing') {
    return <LandingPage onNavigate={setAppState} />
  }

  if (appState === 'form') {
    return <FormScreen goBack={() => setAppState('landing')} />
  }

  return null
}

export default App
