import { useContext, useEffect} from 'react'
import {CTX} from '../context/Store';
import QwertyHancock from 'qwerty-hancock'

export default function Keyboard() {
    const [appState, updateState] = useContext(CTX)

    useEffect(()=>{
        var keyboard = new QwertyHancock({
            id: 'keyboard',
            width: 600,
            height: 70,
            octaves: 2,
            startNote: 'C4',
            whiteNotesColour: 'white',
            blackNotesColour: 'black',
            hoverColour: '#f3e939'
        })
    },[])

  return (
    <div>
        <div id="keyboard"></div>
    </div>
  )
}