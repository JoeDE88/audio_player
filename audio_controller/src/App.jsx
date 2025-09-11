import './App.scss'
import Osc1 from './components/Osc1';
import Filter from './components/Filter';
import Keyboard from './components/Keyboard';

function App() {

  return (
    <>
      <h1 className='center'>Sliders</h1>
      <Osc1/>
      <Filter/>
      <Keyboard/>
    </>
  )
}

export default App
