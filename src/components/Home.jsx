import React from 'react'
import o from '../assets/o.png'
import x from '../assets/x.png'
import PickPlayer from './PickPlayer'
import { useNavigate } from 'react-router-dom'

const Home = () => {
  
    const navigate = useNavigate();

    return (
    <>
    <div className='h-screen w-full'>
        <div className='flex justify-center items-center pt-40'>
            <img className='h-35 w-35'
            src={x} alt="XO" />
            <img className='h-35 w-35'
            src={o} alt="XO" />
        </div>
        <div className='flex flex-col justify-center items-center pt-12'>
            <h1 className='font-bold text-6xl'>
                Tic Tac Toe
            </h1>
            <h3 className='text-lg flex flex-col items-center pt-5 pb-6 font-medium'>
                Dive into the excitement now and experience
                <span>the timeless joy of this classic game!</span>
            </h3>
            <button 
            onClick={() => navigate("/pickplayer")}
            className='bg-blue-400 rounded-2xl flex justify-center items-center font-mono text-xl text-white h-10 w-75 hover:bg-blue-300'>
                New game
            </button>
        </div>
    </div>
    </>
  )
}

export default Home
