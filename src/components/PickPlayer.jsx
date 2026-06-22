'use client'

import React, { useState } from 'react'
import x from '../assets/x.png'
import o from '../assets/o.png'
import { useNavigate } from 'react-router-dom'

const PickPlayer = () => {

  const [player, setPlayer] = useState('');
  const navigate = useNavigate();

  const handleStartGame = () => {
    if(player === '') {
      alert("Please select X or O");
      return;
    }
    navigate("/gameboard", {
      state: {
        player
      }
    });
  }

  return (
    <div className='h-screen w-full flex flex-col items-center'>
      <h3 className='font-mono text-2xl pt-25 pb-10'>Pick player 1st mark</h3>
      <div className='h-80 w-130 shadow rounded-2xl bg-gray-50 flex flex-col'>
        <div className='flex felx-row gap-42 pt-10 pb-7 justify-center'>
            <img className='h-30 w-30' src={x} alt="X" />
            <img className='h-30 w-30' src={o} alt="O" />
        </div>
        <div className='flex felx-row gap-65 justify-center'>
            <input type="radio" name='choice' value='x' className='h-5 w-5'
            onClick={() => setPlayer('X')}/>
            <input type="radio" name='choice' value='o' className='h-5 w-5'
            onClick={() => setPlayer('O')}/>
        </div>
        <h2 className='font-bold flex justify-center pt-16'>REMEMBER: X IS GOING FIRST</h2>
      </div>
      <button 
      onClick={handleStartGame}
      className='bg-blue-400 hover:bg-blue-300 transition text-xl text-white font-mono h-10 w-80 flex justify-center items-center mt-10 rounded-2xl'>
        Start game
      </button>
    </div>
  )
}

export default PickPlayer
