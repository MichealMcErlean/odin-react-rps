import './App.css'
import GameBoard from './components/GameBoard';

function App() {

  return (
    <main>
      <header>
        <div id="header-title">
          <h1>Rock, Paper, Scissors!</h1>
          <h2>An Odin Project exercise</h2>
          <h3>Powered by React</h3>
        </div>
        <div id="header-logos">
          <img src="/rock.svg" alt="Rock icon" />
          <img src="/paper.svg" alt="Paper icon" />
          <img src="/scissors.svg" alt="Scissors icon" />
        </div>
      </header>
      <article>
        <GameBoard />
      </article>
      <footer>
        <p>Icons are from <a href="https://game-icons.net">game-icons.net</a>. All other content &copy; Micheal McErlean 2025.</p>
      </footer>
    </main>
  )
}

export default App;
