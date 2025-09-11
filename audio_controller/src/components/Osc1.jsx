import { useContext } from "react"
import { CTX } from "../context/Store"

export default function Osc1() {
    const [appState, updateState] = useContext(CTX)

    let { type, frequency, detune } = appState.osc1Settings

    function changeSettings(e) {
        let { id, value } = e.target;
        updateState({ type: 'CHANGE_OSC1', payload: { id, value } })
    }

    function changeType(e) {
        let { id } = e.target;
        updateState({ type: 'CHANGE_OSC1_TYPE', payload: { id } })
    }

    return (
        <div className="control">
            <h1>Osc 1</h1>
            <div>
                <button onClick={() => updateState({type:'START_OSC'})}>Start</button>
                <button onClick={() => updateState({type:'STOP_OSC'})}>Stop</button>
            </div>
            <div className="range">
                <div className="param">
                    <h3>frequency</h3>
                    <input value={frequency} onChange={changeSettings} type="range" id="frequency" max='5000' orient='vertical' />
                </div>
                <div className="param">
                    <h3>detune</h3>
                    <input value={detune} onChange={changeSettings} type="range" id="detune" max='100' orient='vertical' />
                </div>
            </div>
            <div className="param">
                <h3>wave</h3>
                <button id="sine" onClick={changeType} className={`${type === "sine" && "active"}`}>sine</button>
                <button id="square" onClick={changeType} className={`${type === "square" && "active"}`}>square</button>
                <button id="sawtooth" onClick={changeType} className={`${type === "sawtooth" && "active"}`}>sawtooth</button>
                <button id="triangle" onClick={changeType} className={`${type === "triangle" && "active"}`}>triangle</button>
            </div>
        </div>
    )
}