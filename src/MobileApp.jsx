import { useState } from 'react'
import MobileHome from './components/mobile/MobileHome'
import MobileSearch from './components/mobile/MobileSearch'
import MobileSearchResults from './components/mobile/MobileSearchResults'
import './MobileApp.css'

function MobileApp() {
  // 'home' | 'search' | 'results'
  const [page, setPage] = useState('home')
  const [searchQuery, setSearchQuery] = useState('')

  const handleOpenSearch = () => {
    setPage('search')
  }

  const handleSearch = (query) => {
    setSearchQuery(query)
    setPage('results')
  }

  const handleBack = () => {
    if (page === 'results') {
      setPage('search')
    } else {
      setPage('home')
    }
  }

  const handleHome = () => {
    setPage('home')
    setSearchQuery('')
  }

  return (
    <div className="mobile-app">
      {page === 'home' && <MobileHome onSearchClick={handleOpenSearch} />}
      {page === 'search' && (
        <MobileSearch
          onBack={handleBack}
          onSearch={handleSearch}
          initialQuery={searchQuery}
        />
      )}
      {page === 'results' && (
        <MobileSearchResults
          query={searchQuery}
          onBack={handleBack}
          onHome={handleHome}
          onSearchClick={handleOpenSearch}
        />
      )}
    </div>
  )
}

export default MobileApp
