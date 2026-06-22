import React, { useState } from 'react'
import x from '../assets/x.png'
import o from '../assets/o.png'
import { useLocation, useNavigate } from 'react-router-dom'

const GameBoard = () => {

  const winningPatterns = [[0,1,2], [3,4,5], [6,7,8], [0,3,6], [1,4,7], [2,5,8], [0,4,8], [2,4,6] ];

  const [currentPlayer, setCurrentPlayer] = useState('X');
  const [board, setBoard] = useState(Array(9).fill(""));
  const [winner, setWinner] = useState(null);
  const [message, setMessage] = useState("");
  const [xScore, setXScore] = useState(0);
  const [oScore, setOScore] = useState(0);
  const [drawScore, setDrawScore] = useState(0);
  const [winningCells,setWinningCells]=useState([]);

  const location = useLocation();
  const player = location.state.player;
  const navigate = useNavigate();

  const handleClick = (index) => {
    
    if(winner) {
      return;
    }

    if(board[index] !== "") {
      alert("Can't change value if once placed!")
      return;
    }

    const newBoard = [...board];
    newBoard[index] = currentPlayer;
    setBoard(newBoard);

    if(newBoard.every(cell => cell !== '')) {
      setWinner("DRAW");
      setMessage("It's a Draw!")
      setDrawScore(prev => prev+1);
      return;
    }

    const result = handleWinner(newBoard);
    if(result) {
      setWinner(result.winner);
      setWinningCells(result.cells);
      if(result === "X"){
        setXScore(prev => prev+1);
      }else{
        setOScore(prev => prev+1);
      }
      setMessage(`${result} Wins!! 🎉`);
      return;
    }

    handleCurrentPlayer();
  }

  const handleCurrentPlayer = () => {
    setCurrentPlayer( currentPlayer === "X" ? "O" : "X" );
  }

  const handleWinner = (newBoard) => {
    for(let pattern of winningPatterns) {
      const [a,b,c] = pattern;
      if(newBoard[a] &&
        newBoard[a] === newBoard[b] &&
        newBoard[a] === newBoard[c]
      ){
        return {
          winner: newBoard[a],
          setWinningCells: [a,b,c]
        }
      }
    }
    return null;
  }

  const resetBoard = () => {
    setBoard(Array(9).fill(""));
    setWinner(null);
    setMessage("");
    setCurrentPlayer("X");
    setDrawScore(0);
    setXScore(0);
    setOScore(0);
  }

  return (
    <div className='h-screen w-full bg-gray-50 flex flex-col justify-center items-center'>
      <div className='flex flex-row gap-60 p-4'>
        <div className='flex'>
          <img src={x} alt="X" className='h-10 w-10'/>
          <img src={o} alt="O" className='h-10 w-10'/>
        </div>
        <div className='relative h-12 w-30 shadow-xl bg-white rounded-md flex justify-center items-center'>
          {currentPlayer === "X" && <img src={x} alt="X" className='absolute left-3 w-10 h-10 mx-auto' />} <span className='absolute right-4 text-orange-400 text-lg font-medium'>TURN</span>
          {currentPlayer === "O" && <img src={o} alt="O" className='absolute left-3 w-10 h-10 mx-auto' />}
        </div>
      </div>
      <div className='h-110 w-110 bg-white rounded-2xl shadow grid grid-cols-3 grid-row-3 p-5 '>
        {
          message && (
            <h1 className='text-3xl font-bold text-green-600 mb-5'>
              {message}
            </h1>
          )
        }
        {
          board.map((cell, index) => (
            <button 
            key={index}
            onClick={() => handleClick(index)}
            className={`border border-gray-400 h-33 w-33 text-5xl ${winningCells.includes(index)? "bg-green-500": "bg-white"}`}
            >
              {cell === "X" && <img src={x} alt="X" className='w-16 h-16 mx-auto' />}
              {cell === "O" && <img src={o} alt="O" className='w-16 h-16 mx-auto' />}
            </button>
          ))
        }
      </div>
      <div className='flex flex-row gap-3 pt-5'>
        <div className='h-20 w-50 bg-blue-400 rounded-2xl flex flex-col gap-4 justify-center items-center text-white'>
          <h1>{player === "X"? "X (YOU)": "X (CPU)"}</h1>
          <h1>{xScore}</h1>
        </div>
        <div className='h-20 w-50 bg-orange-400 rounded-2xl flex flex-col gap-4 justify-center items-center text-white'>
          <h1>{player === "O"? "O (YOU)": "O (CPU)"}</h1>
          <h1>{oScore}</h1>
        </div>
      </div>
      <button 
      onClick={() => 
        resetBoard() && 
        navigate('/pickplayer')
      }
      className='h-10 w-85 bg-gray-200 mt-5 rounded-xl hover:bg-gray-300 transition'>Reset game</button>
    </div>
  )
}

export default GameBoard
