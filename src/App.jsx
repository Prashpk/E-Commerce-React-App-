import { useState } from 'react'
import './App.css'

import Cart from './components/Cart'

import { Outlet } from 'react-router-dom'
import Footer from './components/Footer';
import Header from './components/Header';

function App() {

  return (
    <>
    <Header/>
    <Outlet/>
    <Footer/>
    </>
  )
}

export default App
