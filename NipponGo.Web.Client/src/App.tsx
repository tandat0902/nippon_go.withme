import { useState } from 'react'
import { LandingPage } from './pages/LandingPage'
import { LanguageSelectPage } from './pages/LanguageSelectPage'
import './index.css'

function App() {
  const [currentPage, setCurrentPage] = useState<'language-select' | 'landing'>('language-select')

  const handleLanguageSelected = () => {
    setCurrentPage('landing')
  }

  return (
    <>
      {currentPage === 'language-select' && (
        <LanguageSelectPage onLanguageSelected={handleLanguageSelected} />
      )}
      {currentPage === 'landing' && <LandingPage />}
    </>
  )
}

export default App

