import {useState, useEffect} from 'react';
import styles from './GameBoard.module.css';
import GameButton from './GameButton.jsx';
import { animatePlayerMove } from '../scripts/animations.js';
import { computerChoice, rpsRound } from '../scripts/rps.js';

export default function GameBoard() {
  const [playerScore, setPlayerScore] = useState(0);
  const [compScore, setCompScore] = useState(0);
  const [message, setMessage] = useState('Click your choice to play a round! First to 5 wins!');
  

  const handleClick = (event, name) => {
    const movingEl = document.getElementById(`${name}button`);
    const playerTarget = document.getElementById('humanplaytray');
    console.log(movingEl);
    animatePlayerMove(movingEl, movingEl, playerTarget);

    const roundResult = rpsRound(name);

    const movingCompEl = document.getElementById(`${roundResult.comp}comp`);
    const compTarget = document.getElementById('complaytray');
    animatePlayerMove(movingCompEl, movingCompEl, compTarget);

    if (roundResult.winner == 'draw') {
      setMessage(prev => 'Draw! Take another shot');
    } else if (roundResult.winner == 'computer') {
      if (compScore + 1 >= 5) {
        setMessage(prev => `CPU wins, ${compScore + 1} to ${playerScore}! Play again!`);
        setPlayerScore(prev => 0);
        setCompScore(prev => 0);
      } else {
        setMessage(prev => `CPU wins! ${roundResult.comp} beats ${roundResult.human}!`);
        setCompScore(prev => prev + 1);
      }
    } else {
      if (playerScore + 1 >= 5) {
        setMessage(prev => `You win, ${playerScore + 1} to ${compScore}! Play again!`);
        setPlayerScore(prev => 0);
        setCompScore(prev = 0);
      } else {
        setMessage(prev => `You win! ${roundResult.human} beats ${roundResult.comp}!`);
        setPlayerScore(prev => prev + 1);
      }
    }
  }

  return (
    <div id="gameframe" className={styles.gameframe}>
      <div id="scoreboard" className={styles.scoreboard}>
        <div id="scoretext" className={styles.scoretext}>
          <p id="scores"> You: {playerScore} CPU: {compScore}</p>
          <p id="messagebox">{message}</p>
        </div>
        <div id="compicons" className={styles.compicons}>
          <img
            src="/rock.svg"
            alt="Rock Computer"
            id='rockcomp'
            className={styles.compicon}
          />
          <img
            src="/paper.svg"
            alt="Paper Computer"
            id='papercomp'
            className={styles.compicon}
          />
          <img
            src="/scissors.svg"
            alt="Scissors Computer"
            id='scissorscomp'
            className={styles.compicon}
          />
        </div>
      </div>
      <div id="board" className={styles.board}>
        <div id="complaytray" className={styles.playtray}>

        </div>
        <div id="humanplaytray" className={styles.playtray}>

        </div>
      </div>
      <div id="tray" className={styles.tray}>
        <div id="rocktray" className={styles.hometray}>
          <GameButton 
            name='rockbutton'
            id='rockbutton'
            image='/rock.svg'
            onClick={(event) => handleClick(event, 'rock')}
          />
        </div>
        <div id="papertray" className={styles.papertray}>
          <GameButton 
            name='paperbutton'
            id='paperbutton'
            image='/paper.svg'
            onClick={(event) => handleClick(event, 'paper')}
          />
        </div>
        <div id="scissorstray" className={styles.hometray}>
          <GameButton 
            name='scissorsbutton'
            image='/scissors.svg'
            onClick={(event) => handleClick(event, 'scissors')}
          />
        </div>
      </div>
    </div>
  )
}