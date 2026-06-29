import Player from './components/Player.jsx';
import TimerChallernge from './components/TimerChallenge.jsx';

function App() {
  return (
    <>
      <Player />
      <div id="challenges">
        <TimerChallernge title="Easy" targeTime={1}/>
        <TimerChallernge title="Not easy" targeTime={5}/>
          
      </div>
    </>
  );
}

export default App;
