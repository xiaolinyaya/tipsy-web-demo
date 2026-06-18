import { useState } from 'react'
import Header from './components/Header'
import TabNav from './components/TabNav'
import Sidebar from './components/Sidebar'
import CardGrid from './components/CardGrid'
import Footer from './components/Footer'
import SearchResults from './components/SearchResults'
import './App.css'

function App() {
  const [searchQuery, setSearchQuery] = useState('')
  const [isSearching, setIsSearching] = useState(false)

  const handleSearch = (query) => {
    setSearchQuery(query)
    setIsSearching(true)
  }

  const handleBackToHome = () => {
    setSearchQuery('')
    setIsSearching(false)
  }

  return (
    <div className="app">
      <Header onSearch={handleSearch} onBackToHome={handleBackToHome} isSearching={isSearching} />
      <main className="main-content">
        <Sidebar />
        {isSearching ? (
          <SearchResults query={searchQuery} />
        ) : (
          <>
            <TabNav />
            <CardGrid />
            <Footer />
          </>
        )}
      </main>
    </div>
  )
}

export default App
