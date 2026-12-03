import { Routes, Route } from 'react-router-dom'
import './App.css'

import Nav from './components/Nav'
import Footer from './components/Footer'
import Home from './pages/Home'
import NotFound from './pages/NotFound'

function App() {
  return (
    <>
      <Nav />

      <main className="container">
        <Routes>
          <Route path='/' element={ <Home /> } />
          <Route path='*' element={ <NotFound /> } />
        </Routes>
      </main>

      <Footer />
    </>
  )
}

export default App