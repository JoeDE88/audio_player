import { useContext, useEffect} from 'react'
import {CTX} from '../context/Store';
import QwertyHancock from 'qwerty-hancock'

export default function Keyboard() {
    const [appState, updateState] = useContext(CTX)

    useEffect(()=>{
        var keyboard = new QwertyHancock({
            id: 'keyboard',
            width: 617,
            height: 150,
            octaves: 2,
            startNote: 'C4',
            whiteNotesColour: 'white',
            blackNotesColour: 'black',
            hoverColour: '#f3e939'
        })
        keyboard.keyDown = (note,freq) => {
          updateState({type:'MAKE_OSC', payload: {note, freq}})
        }
        keyboard.keyUp = (note,freq) => {
          updateState({type:'KILL_OSC', payload: {note, freq}})
        }
        
    },[])

  return (
    <div className='keyboard'>
        <div id="keyboard"></div>
    </div>
  )
}