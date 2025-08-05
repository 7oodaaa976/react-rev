import { useState } from 'react'
import './App.css'
import Home from './components/Home/Home';
import Card from './components/Card/Card';
import Nav from './components/Nav/Nav';
import Footer from './components/Footer/Footer';





function App() {

  return (
    <>
      <Nav />
      <main className=' bg-info-subtle d-flex justify-content-center align-items-center'>
        <Home />
      
      </main>
      <Footer />
      
    </>
  )
}

export default App
