import React from 'react'
import Home from './components/Home'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import PickPlayer from './components/PickPlayer'
import GameBoard from './components/GameBoard'

const App = () => {
  return (
    <Routes>
      <Route path='/' element={<Home/>} />
      <Route path='/pickplayer' element={<PickPlayer />} />
      <Route path='/gameboard' element={<GameBoard />} />
    </Routes>
  )
}

export default App
